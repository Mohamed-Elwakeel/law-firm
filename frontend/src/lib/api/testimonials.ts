/**
 * Testimonials API
 * Handle client testimonials and case studies API calls
 */

import { strapiClient } from './strapi';

export interface Testimonial {
  id: number;
  documentId: string;
  clientName: string;
  clientCompany?: string;
  clientRole?: string;
  content: string;
  rating: number;
  date: string;
  serviceType?: string;
  avatar?: string;
  featured: boolean;
  createdAt: string;
  updatedAt: string;
  publishedAt: string;
  locale: string;
}

export interface TestimonialsResponse {
  data: Testimonial[];
  meta: {
    pagination: {
      page: number;
      pageSize: number;
      pageCount: number;
      total: number;
    };
  };
}

/**
 * Get all testimonials
 */
export async function getTestimonials(options: {
  featured?: boolean;
  limit?: number;
  locale?: string;
} = {}): Promise<Testimonial[]> {
  try {
    const params: Record<string, unknown> = {
      'sort': 'featured:desc,date:desc',
      'pagination[limit]': options.limit || 25
    };

    if (options.featured !== undefined) {
      params['filters[featured][$eq]'] = options.featured;
    }

    if (options.locale) {
      params['locale'] = options.locale;
    }

    const response = await strapiClient.get<TestimonialsResponse>('/testimonials', params);
    
    if (!response?.data) {
      console.warn('No testimonials data received from API');
      return [];
    }

    return response.data;
  } catch (error) {
    console.error('Error fetching testimonials:', error);
    return [];
  }
}

/**
 * Get featured testimonials
 */
export async function getFeaturedTestimonials(limit = 6, locale?: string): Promise<Testimonial[]> {
  return getTestimonials({ featured: true, limit, locale });
}

/**
 * Get testimonials by service type
 */
export async function getTestimonialsByService(serviceType: string, limit = 10, locale?: string): Promise<Testimonial[]> {
  try {
    const response = await strapiClient.get<TestimonialsResponse>('/testimonials', {
      'filters[serviceType][$eq]': serviceType,
      'sort': 'featured:desc,date:desc',
      'pagination[limit]': limit,
      ...(locale && { locale })
    });
    
    return response?.data || [];
  } catch (error) {
    console.error(`Error fetching testimonials for service ${serviceType}:`, error);
    return [];
  }
}

