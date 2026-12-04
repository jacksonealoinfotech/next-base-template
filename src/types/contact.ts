export interface ContactFormValues {
  name: string;
  email: string;
  phone?: string;
  company?: string;
  service: string;
  budget?: string;
  subject: string;
  message: string;
  consent: boolean;
  /** Honeypot spam-protection field; must remain empty. */
  website?: string;
}

export type ContactSubmissionStatus =
  'delivered' | 'provider_not_configured' | 'validation_error' | 'rate_limited' | 'error';

export interface ContactSubmissionResult {
  ok: boolean;
  status: ContactSubmissionStatus;
  message: string;
  fieldErrors?: Partial<Record<keyof ContactFormValues, string>>;
}

export interface ContactAdapter {
  submit: (payload: ContactFormValues) => Promise<ContactSubmissionResult>;
}
