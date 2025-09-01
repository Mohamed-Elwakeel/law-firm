import { strapiClient } from './strapi';

export interface Subscriber {
  id: number;
  documentId: string;
  email: string;
  firstName?: string;
  lastName?: string;
  subscribedAt: string;
  isActive: boolean;
  createdAt: string;
  updatedAt: string;
  publishedAt: string;
}

export interface SubscriberCreateData {
  email: string;
  firstName?: string;
  lastName?: string;
  subscribedAt?: string;
  isActive?: boolean;
  [key: string]: unknown;
}

export interface SubscriberResponse {
  data: Subscriber;
  meta: Record<string, never>;
}

export interface SubscriberError {
  status: number;
  name: string;
  message: string;
  details?: {
    errors: Array<{
      path: string[];
      message: string;
      name: string;
    }>;
  };
}

export interface SubscribeResult {
  success: boolean;
  data?: Subscriber;
  error?: string;
  errorType?: 'validation' | 'duplicate' | 'network' | 'server' | 'rate-limit';
}

/**
 * Subscribe an email to the newsletter
 */
export async function subscribeToNewsletter(
  email: string,
  firstName?: string,
  lastName?: string
): Promise<SubscribeResult> {
  try {
    // Normalize email
    const normalizedEmail = email.toLowerCase().trim();

    // Validate email format
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(normalizedEmail)) {
      return {
        success: false,
        error: 'Invalid email format',
        errorType: 'validation',
      };
    }

    // Check if email already exists
    const existingSubscribers = await strapiClient.get<{ data: Subscriber[] }>(
      '/subscribers',
      {
        'filters[email][$eq]': normalizedEmail,
        'pagination[limit]': 1,
      }
    );

    if (existingSubscribers.data && existingSubscribers.data.length > 0) {
      return {
        success: false,
        error: 'Email already subscribed to our newsletter',
        errorType: 'duplicate',
      };
    }

    // Create subscriber
    const subscriberData: SubscriberCreateData = {
      email: normalizedEmail,
      subscribedAt: new Date().toISOString(),
      isActive: true,
    };

    if (firstName) subscriberData.firstName = firstName.trim();
    if (lastName) subscriberData.lastName = lastName.trim();

    const response = await strapiClient.post<SubscriberResponse>(
      '/subscribers',
      subscriberData
    );

    return {
      success: true,
      data: response.data,
    };
  } catch (error) {
    console.error('Newsletter subscription error:', error);

    // Handle Strapi validation errors
    if (error instanceof Error) {
      const errorMessage = error.message.toLowerCase();

      if (
        errorMessage.includes('duplicate') ||
        errorMessage.includes('unique')
      ) {
        return {
          success: false,
          error: 'Email already subscribed to our newsletter',
          errorType: 'duplicate',
        };
      }

      if (
        errorMessage.includes('validation') ||
        errorMessage.includes('required')
      ) {
        return {
          success: false,
          error: 'Invalid email address',
          errorType: 'validation',
        };
      }

      if (errorMessage.includes('network') || errorMessage.includes('fetch')) {
        return {
          success: false,
          error: 'Network error. Please check your connection and try again.',
          errorType: 'network',
        };
      }

      if (errorMessage.includes('429') || errorMessage.includes('rate')) {
        return {
          success: false,
          error: 'Too many requests. Please wait a moment and try again.',
          errorType: 'rate-limit',
        };
      }
    }

    return {
      success: false,
      error: 'Subscription failed. Please try again later.',
      errorType: 'server',
    };
  }
}

/**
 * Check if email is already subscribed
 */
export async function checkEmailExists(email: string): Promise<boolean> {
  try {
    const normalizedEmail = email.toLowerCase().trim();
    const response = await strapiClient.get<{ data: Subscriber[] }>(
      '/subscribers',
      {
        'filters[email][$eq]': normalizedEmail,
        'pagination[limit]': 1,
      }
    );

    return response.data && response.data.length > 0;
  } catch (error) {
    console.error('Error checking email existence:', error);
    return false;
  }
}

/**
 * Get all active subscribers (admin use)
 */
export async function getSubscribers(): Promise<Subscriber[]> {
  try {
    const response = await strapiClient.get<{ data: Subscriber[] }>(
      '/subscribers',
      {
        'filters[isActive][$eq]': true,
        sort: 'subscribedAt:desc',
      }
    );

    return response.data || [];
  } catch (error) {
    console.error('Error fetching subscribers:', error);
    return [];
  }
}
