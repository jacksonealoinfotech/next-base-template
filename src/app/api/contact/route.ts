import { NextResponse } from 'next/server';
import { contactFormSchema } from '@/lib/validations';
import type { ContactSubmissionResult } from '@/types';

/**
 * Simple in-memory per-IP sliding window rate limiter for single-instance protection.
 * For distributed/serverless deployments, replace with Redis or Upstash rate limiting.
 */
const submissionWindows = new Map<string, number[]>();
const RATE_LIMIT_WINDOW_MS = 60_000;
const RATE_LIMIT_MAX_REQUESTS = 5;

function isRateLimited(clientKey: string): boolean {
  const now = Date.now();
  const timestamps = (submissionWindows.get(clientKey) ?? []).filter(
    (timestamp) => now - timestamp < RATE_LIMIT_WINDOW_MS,
  );

  if (timestamps.length >= RATE_LIMIT_MAX_REQUESTS) {
    submissionWindows.set(clientKey, timestamps);
    return true;
  }

  timestamps.push(now);
  submissionWindows.set(clientKey, timestamps);
  return false;
}

export async function POST(request: Request) {
  const forwardedFor = request.headers.get('x-forwarded-for');
  const clientIp = forwardedFor?.split(',')[0]?.trim() || 'local';

  if (isRateLimited(clientIp)) {
    const response: ContactSubmissionResult = {
      ok: false,
      status: 'rate_limited',
      message: 'Too many requests. Please wait a minute before submitting again.',
    };
    return NextResponse.json(response, { status: 429 });
  }

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    const response: ContactSubmissionResult = {
      ok: false,
      status: 'validation_error',
      message: 'Invalid JSON request payload.',
    };
    return NextResponse.json(response, { status: 400 });
  }

  const parsed = contactFormSchema.safeParse(body);

  if (!parsed.success) {
    const fieldErrors: Partial<Record<string, string>> = {};
    for (const issue of parsed.error.issues) {
      const key = issue.path[0];
      if (typeof key === 'string' && !fieldErrors[key]) {
        fieldErrors[key] = issue.message;
      }
    }

    const response: ContactSubmissionResult = {
      ok: false,
      status: 'validation_error',
      message: 'Please review the highlighted fields and try again.',
      fieldErrors,
    };
    return NextResponse.json(response, { status: 400 });
  }

  // Reject honeypot spam quietly with 400 validation error
  if (parsed.data.website && parsed.data.website.length > 0) {
    const response: ContactSubmissionResult = {
      ok: false,
      status: 'validation_error',
      message: 'Submission could not be verified.',
    };
    return NextResponse.json(response, { status: 400 });
  }

  const webhookUrl = process.env.CONTACT_WEBHOOK_URL?.trim();

  if (!webhookUrl) {
    const response: ContactSubmissionResult = {
      ok: false,
      status: 'provider_not_configured',
      message:
        'Your inquiry passed validation, but no email or webhook delivery provider (CONTACT_WEBHOOK_URL) is configured on this environment yet.',
    };
    return NextResponse.json(response, { status: 501 });
  }

  try {
    const headers: Record<string, string> = {
      'Content-Type': 'application/json',
    };

    const webhookToken = process.env.CONTACT_WEBHOOK_TOKEN?.trim();
    if (webhookToken) {
      headers.Authorization = `Bearer ${webhookToken}`;
    }

    const upstream = await fetch(webhookUrl, {
      method: 'POST',
      headers,
      body: JSON.stringify({
        submittedAt: new Date().toISOString(),
        name: parsed.data.name,
        email: parsed.data.email,
        phone: parsed.data.phone || undefined,
        company: parsed.data.company || undefined,
        service: parsed.data.service,
        budget: parsed.data.budget || undefined,
        subject: parsed.data.subject,
        message: parsed.data.message,
      }),
    });

    if (!upstream.ok) {
      const response: ContactSubmissionResult = {
        ok: false,
        status: 'error',
        message:
          'We could not deliver your message to the configured provider. Please try again or email us directly.',
      };
      return NextResponse.json(response, { status: 502 });
    }

    const response: ContactSubmissionResult = {
      ok: true,
      status: 'delivered',
      message:
        'Thank you — your inquiry has been received. We will reply within 1 business day.',
    };
    return NextResponse.json(response, { status: 200 });
  } catch {
    const response: ContactSubmissionResult = {
      ok: false,
      status: 'error',
      message:
        'Delivery failed due to a network error reaching the configured webhook provider.',
    };
    return NextResponse.json(response, { status: 502 });
  }
}
