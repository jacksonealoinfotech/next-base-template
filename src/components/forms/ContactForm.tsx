'use client';

import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { AlertCircle, CheckCircle2, Info, Mail, Send } from 'lucide-react';
import { siteConfig } from '@/config/site';
import { services } from '@/content/services';
import { submitContactInquiry } from '@/lib/contact-adapter';
import { contactFormSchema } from '@/lib/validations';
import type { ContactFormValues, ContactSubmissionResult } from '@/types';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { Select } from '@/components/ui/Select';
import { Textarea } from '@/components/ui/Textarea';

const serviceOptions = [
  ...services.map((service) => ({
    label: service.title,
    value: service.slug,
  })),
  { label: 'General / Multiple Capabilities', value: 'general' },
];

const budgetOptions = [
  { label: '$15k – $30k', value: '15k-30k' },
  { label: '$30k – $60k', value: '30k-60k' },
  { label: '$60k – $120k', value: '60k-120k' },
  { label: '$120k+', value: '120k-plus' },
];

interface ContactFormProps {
  defaultService?: string;
}

export function ContactForm({ defaultService = '' }: ContactFormProps) {
  const [submissionResult, setSubmissionResult] =
    useState<ContactSubmissionResult | null>(null);

  const {
    register,
    handleSubmit,
    reset,
    getValues,
    formState: { errors, isSubmitting },
  } = useForm<ContactFormValues>({
    resolver: zodResolver(contactFormSchema),
    defaultValues: {
      name: '',
      email: '',
      phone: '',
      company: '',
      service: defaultService,
      budget: '',
      subject: '',
      message: '',
      consent: false,
      website: '',
    },
  });

  const onSubmit = async (values: ContactFormValues) => {
    setSubmissionResult(null);
    const result = await submitContactInquiry(values);
    setSubmissionResult(result);

    if (result.ok && result.status === 'delivered') {
      reset();
    }
  };

  const buildMailtoHref = () => {
    const values = getValues();
    const subject = encodeURIComponent(values.subject || 'Project Inquiry');
    const body = encodeURIComponent(
      [
        `Name: ${values.name}`,
        values.company ? `Company: ${values.company}` : null,
        values.phone ? `Phone: ${values.phone}` : null,
        values.service ? `Service: ${values.service}` : null,
        values.budget ? `Budget: ${values.budget}` : null,
        '',
        values.message,
      ]
        .filter(Boolean)
        .join('\n'),
    );

    return `mailto:${siteConfig.contact.email}?subject=${subject}&body=${body}`;
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} noValidate className="space-y-6">
      {/* Honeypot field hidden from assistive tech and visual users */}
      <div className="sr-only" aria-hidden="true">
        <label htmlFor="website-honeypot">Website</label>
        <input
          id="website-honeypot"
          type="text"
          tabIndex={-1}
          autoComplete="off"
          {...register('website')}
        />
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <Input
          label="Full name"
          placeholder="Jordan Mercer"
          autoComplete="name"
          required
          error={errors.name?.message}
          {...register('name')}
        />

        <Input
          label="Work email"
          type="email"
          placeholder="jordan@company.com"
          autoComplete="email"
          required
          error={errors.email?.message}
          {...register('email')}
        />
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <Input
          label="Phone number"
          type="tel"
          placeholder="+1 (555) 234-5678"
          autoComplete="tel"
          hint="Optional"
          error={errors.phone?.message}
          {...register('phone')}
        />

        <Input
          label="Company or organization"
          placeholder="Meridian Systems"
          autoComplete="organization"
          hint="Optional"
          error={errors.company?.message}
          {...register('company')}
        />
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <Select
          label="How can we help?"
          placeholder="Select a service"
          options={serviceOptions}
          required
          error={errors.service?.message}
          {...register('service')}
        />

        <Select
          label="Estimated budget"
          placeholder="Select a range (optional)"
          options={budgetOptions}
          error={errors.budget?.message}
          {...register('budget')}
        />
      </div>

      <Input
        label="Subject"
        placeholder="e.g. Q2 marketing site rebuild and design system"
        required
        error={errors.subject?.message}
        {...register('subject')}
      />

      <Textarea
        label="Project details"
        placeholder="Share your timeline, goals, current stack, and any helpful links..."
        required
        rows={5}
        error={errors.message?.message}
        {...register('message')}
      />

      <div className="space-y-1.5">
        <label className="flex cursor-pointer items-start gap-3 text-sm text-muted">
          <input
            type="checkbox"
            className="mt-0.5 h-4 w-4 rounded border-border-strong text-primary accent-primary focus:ring-2 focus:ring-primary/20"
            {...register('consent')}
          />
          <span>
            I agree to have my inquiry reviewed in accordance with the{' '}
            <a
              href="/privacy-policy"
              className="font-medium text-foreground underline underline-offset-4 hover:text-primary"
            >
              Privacy Policy
            </a>
            .
          </span>
        </label>
        {errors.consent?.message ? (
          <p role="alert" className="text-xs font-medium text-error">
            {errors.consent.message}
          </p>
        ) : null}
      </div>

      {submissionResult ? (
        <div
          role={submissionResult.ok ? 'status' : 'alert'}
          className={
            submissionResult.status === 'delivered'
              ? 'rounded-xl border border-success/25 bg-success-soft p-4 text-sm text-success'
              : submissionResult.status === 'provider_not_configured'
                ? 'rounded-xl border border-info/25 bg-info-soft p-4 text-sm text-foreground'
                : 'rounded-xl border border-error/25 bg-error-soft p-4 text-sm text-error'
          }
        >
          <div className="flex items-start gap-3">
            {submissionResult.status === 'delivered' ? (
              <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0" aria-hidden="true" />
            ) : submissionResult.status === 'provider_not_configured' ? (
              <Info className="mt-0.5 h-5 w-5 shrink-0 text-info" aria-hidden="true" />
            ) : (
              <AlertCircle className="mt-0.5 h-5 w-5 shrink-0" aria-hidden="true" />
            )}
            <div className="space-y-2">
              <p className="font-medium">{submissionResult.message}</p>
              {submissionResult.status === 'provider_not_configured' ? (
                <a
                  href={buildMailtoHref()}
                  className="inline-flex items-center gap-1.5 font-medium text-primary underline underline-offset-4 hover:text-primary-hover"
                >
                  <Mail className="h-4 w-4" aria-hidden="true" />
                  <span>
                    Open inquiry in your email client ({siteConfig.contact.email})
                  </span>
                </a>
              ) : null}
            </div>
          </div>
        </div>
      ) : null}

      <div className="flex flex-col gap-3 pt-1 sm:flex-row sm:items-center sm:justify-between">
        <Button
          type="submit"
          size="lg"
          isLoading={isSubmitting}
          loadingText="Sending inquiry..."
        >
          <span>Send Inquiry</span>
          <Send className="h-4 w-4" aria-hidden="true" />
        </Button>

        <p className="text-xs text-muted">{siteConfig.contact.responseSla}</p>
      </div>
    </form>
  );
}
