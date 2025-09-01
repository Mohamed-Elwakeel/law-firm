/**
 * Services API
 * Handle all service-related API calls
 */

import { strapiClient, StrapiResponse } from './strapi';
import { shouldUseFallbacks, safeDate, safeString } from '../utils/buildUtils';

export interface ServiceData {
  id: number;
  title: string;
  description: string;
  slug: string;
  shortDescription?: string;
  icon?: string;
  image?: {
    id: number;
    url: string;
    alternativeText?: string;
    caption?: string;
  };
  featured?: boolean;
  order?: number;
  details?: string;
  category?: string;
  pricing?: ServicePricing[];
  processSteps?: ProcessStep[];
  relatedServices?: number[];
  createdAt: string;
  updatedAt: string;
  publishedAt: string;
  locale: string;
}

export interface ServicePricing {
  id: number;
  name: string;
  price: number;
  currency: string;
  features: string[];
  popular?: boolean;
  description?: string;
}

export interface ProcessStep {
  id: number;
  title: string;
  description: string;
  order: number;
  icon?: string;
}

export interface Service {
  id: number;
  attributes: ServiceData;
}

/**
 * Get all services
 */
// Service placeholder images
const SERVICE_PLACEHOLDER_IMAGES = [
  'https://images.unsplash.com/photo-1521791136064-7986c2920216?w=800&h=600&fit=crop&crop=center', // Legal consultation
  'https://images.unsplash.com/photo-1590012314607-cda9d9b699ae?w=800&h=600&fit=crop&crop=center', // Corporate law
  'https://images.unsplash.com/photo-1554224155-6726b3ff858f?w=800&h=600&fit=crop&crop=center', // Contract law
  'https://images.unsplash.com/photo-1586953208448-b95a79798f07?w=800&h=600&fit=crop&crop=center', // Real estate law
  'https://images.unsplash.com/photo-1535957998253-26ae1ef29506?w=800&h=600&fit=crop&crop=center', // Family law
];

export async function getServices(
  locale: string = 'en'
): Promise<ServiceData[]> {
  try {
    // Check if we should use fallbacks (build time or no API)
    if (shouldUseFallbacks()) {
      console.log('Build mode detected, using fallback services data');
      return getFallbackServices(locale);
    }

    const response = await strapiClient.get<{ data: ServiceData[] }>(
      '/services',
      {
        locale,
        populate: '*',
        'pagination[pageSize]': 100,
      }
    );

    return response.data.map((service, index) => ({
      id: service.id,
      title: service.title,
      description: service.description,
      slug:
        service.slug ||
        service.title
          .toLowerCase()
          .replace(/\s+/g, '-')
          .replace(/[^\w\-]/g, '')
          .replace(/--+/g, '-')
          .trim(),
      shortDescription: service.shortDescription,
      icon: service.icon,
      featured: service.featured,
      order: service.order,
      details: service.details,
      category: service.category,
      createdAt: safeDate(service.createdAt),
      updatedAt: safeDate(service.updatedAt),
      publishedAt: safeDate(service.publishedAt),
      locale: safeString(service.locale, locale),
      image: service.image
        ? {
            id: service.image.id,
            url: strapiClient.getMediaURL(service.image.url) || '',
            alternativeText: safeString(service.image.alternativeText),
            caption: safeString(service.image.caption),
          }
        : {
            id: 3000 + index,
            url: SERVICE_PLACEHOLDER_IMAGES[
              index % SERVICE_PLACEHOLDER_IMAGES.length
            ],
            name: `service-${index + 1}.jpg`,
            alternativeText: `Image for ${service.title}`,
          },
    }));
  } catch (error) {
    console.error('Error fetching services:', error);
    return getFallbackServices(locale);
  }
}

/**
 * Custom error for service not found
 */
export class ServiceNotFoundError extends Error {
  constructor(slug: string) {
    super(`Service with slug "${slug}" not found`);
    this.name = 'ServiceNotFoundError';
  }
}

/**
 * Get single service by slug with full details
 */
export async function getServiceBySlug(
  slug: string,
  locale: string = 'en'
): Promise<ServiceData | null> {
  try {
    // Check if we should use fallbacks (build time or no API)
    if (shouldUseFallbacks()) {
      console.log(
        'Build mode detected, using fallback service data for slug:',
        slug
      );
      const fallbackServices = getFallbackServices(locale);
      return fallbackServices.find((s) => s.slug === slug) || null;
    }

    // Get all services since Strapi v5 uses flat structure (no attributes)
    const response = await strapiClient.get<{ data: ServiceData[] }>(
      '/services',
      {
        locale,
        populate: '*',
        'pagination[pageSize]': 100,
      }
    );

    // Find service by matching slug with generated slug from title
    const service = response.data.find((s) => {
      const generatedSlug =
        s.slug ||
        s.title
          ?.toLowerCase()
          .replace(/\s+/g, '-')
          .replace(/[^\w\-]/g, '')
          .replace(/--+/g, '-')
          .trim();
      return generatedSlug === slug;
    });

    if (!service) {
      // Fall back to fallback services if not found
      const fallbackServices = getFallbackServices(locale);
      return fallbackServices.find((s) => s.slug === slug) || null;
    }

    return {
      ...service,
      slug:
        service.slug ||
        service.title
          .toLowerCase()
          .replace(/\s+/g, '-')
          .replace(/[^\w\-]/g, '')
          .replace(/--+/g, '-')
          .trim(),
      image: service.image
        ? {
            ...service.image,
            url: strapiClient.getMediaURL(service.image.url) || '',
          }
        : undefined,
    };
  } catch (error) {
    console.error(`Error fetching service ${slug}:`, error);
    // Fall back to fallback services when API fails
    const fallbackServices = getFallbackServices(locale);
    return fallbackServices.find((s) => s.slug === slug) || null;
  }
}

/**
 * Get service by ID with full details
 */
export async function getServiceById(
  id: number,
  locale: string = 'en'
): Promise<ServiceData | null> {
  try {
    const response = await strapiClient.get<StrapiResponse<ServiceData>>(
      `/services/${id}`,
      {
        locale,
        populate: '*',
      }
    );

    return {
      ...response.data,
      image: response.data.image
        ? {
            ...response.data.image,
            url: strapiClient.getMediaURL(response.data.image.url) || '',
          }
        : undefined,
    };
  } catch (error) {
    console.error(`Error fetching service ${id}:`, error);
    return null;
  }
}

/**
 * Get all service slugs for static generation
 */
export async function getServiceSlugs(): Promise<string[]> {
  try {
    // Check if we should use fallbacks (build time or no API)
    if (shouldUseFallbacks()) {
      console.log('Build mode detected, using fallback service slugs');
      return [
        'legal-consultation',
        'corporate-law',
        'litigation-defense',
        'commercial-contracts',
      ];
    }

    const response = await strapiClient.get<{ data: ServiceData[] }>(
      '/services',
      {
        'pagination[pageSize]': 100,
        fields: ['title'],
        locale: 'all',
      }
    );

    return response.data
      .map((service) => {
        const title = service.title;
        return (
          service.slug ||
          title
            ?.toLowerCase()
            .replace(/\s+/g, '-')
            .replace(/[^\w\-]/g, '')
            .replace(/--+/g, '-')
            .trim()
        );
      })
      .filter(Boolean) as string[];
  } catch (error) {
    console.error('Error fetching service slugs:', error);
    return [
      'legal-consultation',
      'corporate-law',
      'litigation-defense',
      'commercial-contracts',
    ];
  }
}

/**
 * Get featured services
 */
export async function getFeaturedServices(
  locale: string = 'en'
): Promise<ServiceData[]> {
  try {
    const response = await strapiClient.get<StrapiResponse<Service[]>>(
      '/services',
      {
        locale,
        populate: 'image',
        'filters[featured][$eq]': true,
        sort: 'order:asc,createdAt:desc',
        'pagination[pageSize]': 10,
      }
    );

    return response.data.map((service) => ({
      ...service.attributes,
      id: service.id,
      image: service.attributes.image
        ? {
            ...service.attributes.image,
            url: strapiClient.getMediaURL(service.attributes.image.url) || '',
          }
        : undefined,
    }));
  } catch (error) {
    console.error('Error fetching featured services:', error);
    return getFallbackServices(locale).slice(0, 4);
  }
}

/**
 * Fallback data when API is not available
 */
function getFallbackServices(locale: string): ServiceData[] {
  const services = [
    {
      id: 1,
      title: locale === 'ar' ? 'الاستشارات القانونية' : 'Legal Consultation',
      description:
        locale === 'ar'
          ? 'استشارات قانونية شاملة في جميع فروع القانون مع إرشادات خبيرة. نقدم خدمات استشارية قانونية متكاملة تشمل التحليل القانوني والمشورة المهنية في مختلف المجالات القانونية.'
          : 'Comprehensive legal consultation in all areas of law with expert guidance. We provide integrated legal advisory services including legal analysis and professional counsel across various legal fields.',
      shortDescription:
        locale === 'ar'
          ? 'استشارات قانونية متخصصة'
          : 'Professional legal advice',
      slug: 'legal-consultation',
      category: locale === 'ar' ? 'قانوني' : 'Legal',
      details:
        locale === 'ar'
          ? 'خدماتنا الاستشارية تشمل التحليل القانوني الدقيق، وضع الاستراتيجيات القانونية، وتقديم المشورة المهنية في مختلف المجالات. نحن نقدم حلولاً قانونية مبتكرة ومخصصة لكل عميل بناءً على احتياجاته الفريدة.'
          : 'Our advisory services include precise legal analysis, legal strategy development, and professional counsel across various fields. We provide innovative and customized legal solutions for each client based on their unique needs.',
      featured: true,
      order: 1,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
      publishedAt: new Date().toISOString(),
      locale,
      image: {
        id: 3001,
        url: SERVICE_PLACEHOLDER_IMAGES[0],
        alternativeText: 'Legal consultation service',
        caption: 'Professional legal consultation services',
      },
    },
    {
      id: 2,
      title: locale === 'ar' ? 'قانون الشركات' : 'Corporate Law',
      description:
        locale === 'ar'
          ? 'خدمات قانونية متكاملة للشركات والمؤسسات التجارية تشمل التأسيس والحوكمة والامتثال القانوني.'
          : 'Comprehensive legal services for corporations and business entities including incorporation, governance, and legal compliance.',
      shortDescription:
        locale === 'ar'
          ? 'قوانين الشركات والأعمال'
          : 'Business and corporate legal services',
      slug: 'corporate-law',
      category: locale === 'ar' ? 'شركات' : 'Corporate',
      details:
        locale === 'ar'
          ? 'نقدم خدمات قانونية شاملة للشركات تشمل تأسيس الشركات، صياغة العقود التجارية، المراجعة القانونية، والامتثال للأنظمة واللوائح. فريقنا المتخصص يساعد الشركات في تحقيق أهدافها التجارية بطريقة قانونية سليمة.'
          : 'We provide comprehensive legal services for corporations including company incorporation, commercial contract drafting, legal review, and regulatory compliance. Our specialized team helps companies achieve their business objectives through legally sound practices.',
      featured: true,
      order: 2,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
      publishedAt: new Date().toISOString(),
      locale,
    },
    {
      id: 3,
      title: locale === 'ar' ? 'التقاضي والدفاع' : 'Litigation & Defense',
      description:
        locale === 'ar'
          ? 'تمثيل قانوني متميز في جميع أنواع القضايا والمحاكم مع خبرة واسعة في الترافع والدفاع.'
          : 'Expert legal representation in all types of cases and courts with extensive experience in litigation and defense.',
      shortDescription:
        locale === 'ar'
          ? 'التمثيل القانوني والدفاع'
          : 'Legal representation and defense',
      slug: 'litigation-defense',
      category: locale === 'ar' ? 'تقاضي' : 'Litigation',
      details:
        locale === 'ar'
          ? 'نقدم خدمات التمثيل القانوني والدفاع في جميع أنواع القضايا أمام المحاكم المختلفة. فريقنا من المحامين ذوي الخبرة الواسعة في الترافع يضمن الدفاع الأمثل عن حقوق عملائنا وتحقيق أفضل النتائج الممكنة.'
          : "We provide legal representation and defense services in all types of cases before various courts. Our team of experienced litigation lawyers ensures optimal defense of our clients' rights and achieving the best possible outcomes.",
      featured: true,
      order: 3,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
      publishedAt: new Date().toISOString(),
      locale,
    },
    {
      id: 4,
      title: locale === 'ar' ? 'العقود التجارية' : 'Commercial Contracts',
      description:
        locale === 'ar'
          ? 'صياغة ومراجعة العقود التجارية والاتفاقيات القانونية بدقة واحترافية عالية.'
          : 'Drafting and reviewing commercial contracts and legal agreements with precision and high professionalism.',
      shortDescription:
        locale === 'ar'
          ? 'صياغة ومراجعة العقود'
          : 'Contract drafting and review',
      slug: 'commercial-contracts',
      category: locale === 'ar' ? 'عقود' : 'Contracts',
      details:
        locale === 'ar'
          ? 'نتخصص في صياغة ومراجعة العقود التجارية والاتفاقيات القانونية المختلفة. نحرص على حماية مصالح عملائنا من خلال صياغة عقود دقيقة وشاملة تتماشى مع الأنظمة واللوائح المعمول بها.'
          : "We specialize in drafting and reviewing various commercial contracts and legal agreements. We ensure the protection of our clients' interests through precise and comprehensive contract drafting that complies with applicable laws and regulations.",
      featured: true,
      order: 4,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
      publishedAt: new Date().toISOString(),
      locale,
    },
  ];

  return services;
}
