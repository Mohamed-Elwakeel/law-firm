/**
 * API Integration Layer - Main Export File
 * Centralized exports for all API functions
 */

// Core Strapi client
export { strapiClient as default, strapiClient } from './strapi';
export type {
  StrapiResponse,
  StrapiSingleResponse,
  StrapiError,
} from './strapi';

// Services API
export * from './services';
export type { ServiceData, Service } from './services';

// Team Members API
export * from './team';
export type { TeamMemberData, TeamMember } from './team';

// Hero Content API
export * from './hero';
export type { HeroSlideData, CompanyInfoData, CompanyInfo } from './hero';

// Testimonials API
export * from './testimonials';
export type { Testimonial } from './testimonials';

// Forms API
export * from './forms';
export type {
  ContactFormData,
  ConsultationFormData,
  NewsletterFormData,
  FormSubmissionResponse,
} from './forms';

// API Status and Health Check
export async function checkAPIHealth(): Promise<boolean> {
  try {
    const response = await fetch(
      `${process.env.NEXT_PUBLIC_STRAPI_URL || 'http://localhost:1337'}/api/services`,
      {
        method: 'HEAD',
      }
    );
    return response.ok;
  } catch (error) {
    console.error('API health check failed:', error);
    return false;
  }
}
