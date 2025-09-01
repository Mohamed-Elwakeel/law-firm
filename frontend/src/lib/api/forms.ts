/**
 * Forms API
 * Handle form submissions to Strapi
 */

import { strapiClient } from './strapi';

export interface ContactFormData {
  name: string;
  email: string;
  phone?: string;
  subject?: string;
  message: string;
  preferredContactMethod?: 'email' | 'phone';
  urgency?: 'low' | 'medium' | 'high';
  [key: string]: unknown;
}

export interface ConsultationFormData {
  name: string;
  email: string;
  phone?: string;
  caseType?: string;
  urgency?: 'low' | 'medium' | 'high';
  preferredContactMethod?: 'email' | 'phone';
  preferredTime?: string;
  description: string;
  budget?: string;
  [key: string]: unknown;
}

export interface NewsletterFormData {
  email: string;
  firstName?: string;
  lastName?: string;
  preferences?: string[];
  [key: string]: unknown;
}

export interface FormSubmissionResponse {
  success: boolean;
  message: string;
  id?: number;
}

interface StrapiResponse {
  data: {
    id?: number;
    [key: string]: unknown;
  };
}

/**
 * Submit contact form
 */
export async function submitContactForm(
  data: ContactFormData
): Promise<FormSubmissionResponse> {
  try {
    const response = (await strapiClient.post(
      '/contact-forms',
      data
    )) as StrapiResponse;

    return {
      success: true,
      message:
        'Your message has been sent successfully. We will get back to you soon.',
      id: response.data?.id,
    };
  } catch (error) {
    console.error('Error submitting contact form:', error);
    return {
      success: false,
      message:
        'Failed to send your message. Please try again or contact us directly.',
    };
  }
}

/**
 * Submit consultation request form
 */
export async function submitConsultationForm(
  data: ConsultationFormData
): Promise<FormSubmissionResponse> {
  try {
    const response = (await strapiClient.post('/contact-forms', {
      ...data,
      formType: 'consultation',
    })) as StrapiResponse;

    return {
      success: true,
      message:
        'Your consultation request has been submitted successfully. We will contact you soon to schedule a meeting.',
      id: response.data?.id,
    };
  } catch (error) {
    console.error('Error submitting consultation form:', error);
    return {
      success: false,
      message:
        'Failed to submit your consultation request. Please try again or call us directly.',
    };
  }
}

/**
 * Submit newsletter subscription
 */
export async function submitNewsletterSubscription(
  data: NewsletterFormData
): Promise<FormSubmissionResponse> {
  try {
    // Check if email already exists
    const existingResponse = (await strapiClient.get('/subscribers', {
      'filters[email][$eq]': data.email,
    })) as StrapiResponse;

    if (
      existingResponse.data &&
      Array.isArray(existingResponse.data) &&
      existingResponse.data.length > 0
    ) {
      return {
        success: false,
        message: 'This email address is already subscribed to our newsletter.',
      };
    }

    const response = (await strapiClient.post(
      '/subscribers',
      data
    )) as StrapiResponse;

    return {
      success: true,
      message: 'Thank you for subscribing to our newsletter!',
      id: response.data?.id,
    };
  } catch (error) {
    console.error('Error submitting newsletter subscription:', error);
    return {
      success: false,
      message: 'Failed to subscribe to newsletter. Please try again.',
    };
  }
}

/**
 * Honeypot validation (client-side spam prevention)
 */
export function validateHoneypot(honeypotValue: string): boolean {
  // Honeypot should be empty for legitimate users
  return honeypotValue === '';
}

/**
 * Rate limiting check (simple client-side implementation)
 */
export function checkRateLimit(formType: string): boolean {
  const key = `form_${formType}_last_submission`;
  const lastSubmission = localStorage.getItem(key);

  if (lastSubmission) {
    const timeDiff = Date.now() - parseInt(lastSubmission);
    const minInterval = 60000; // 1 minute minimum between submissions

    if (timeDiff < minInterval) {
      return false; // Rate limit exceeded
    }
  }

  // Update last submission time
  localStorage.setItem(key, Date.now().toString());
  return true;
}

/**
 * Validate email format
 */
export function isValidEmail(email: string): boolean {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email);
}

/**
 * Validate phone number (supports international formats)
 */
export function isValidPhone(phone: string): boolean {
  // Support various international phone formats
  const phoneRegex = /^[\+]?[1-9][\d]{0,15}$/;
  const cleanPhone = phone.replace(/[-\s\(\)]/g, '');
  return phoneRegex.test(cleanPhone) && cleanPhone.length >= 7;
}

/**
 * Sanitize form input
 */
export function sanitizeInput(input: string): string {
  return input
    .replace(/<script\b[^<]*(?:(?!<\/script>)<[^<]*)*<\/script>/gi, '') // Remove script tags
    .replace(/[<>]/g, '') // Remove < and > characters
    .trim();
}
