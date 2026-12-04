import type { ContactAdapter, ContactFormValues, ContactSubmissionResult } from '@/types';

/**
 * Default client-side adapter that dispatches validated contact form payloads
 * to the Next.js Route Handler at `/api/contact`.
 *
 * To integrate directly with an external provider (e.g. Formspree, Resend,
 * HubSpot, or a custom backend), implement `ContactAdapter` and pass it to
 * `submitContactInquiry(payload, customAdapter)`.
 */
export const apiContactAdapter: ContactAdapter = {
  async submit(payload: ContactFormValues): Promise<ContactSubmissionResult> {
    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(payload),
      });

      const data = (await response.json()) as ContactSubmissionResult;

      if (!response.ok && !data.status) {
        return {
          ok: false,
          status: 'error',
          message: 'Unable to submit your inquiry right now. Please try again later.',
        };
      }

      return data;
    } catch {
      return {
        ok: false,
        status: 'error',
        message:
          'A network error interrupted submission. Please check your connection or email us directly.',
      };
    }
  },
};

export async function submitContactInquiry(
  payload: ContactFormValues,
  adapter: ContactAdapter = apiContactAdapter,
): Promise<ContactSubmissionResult> {
  return adapter.submit(payload);
}
