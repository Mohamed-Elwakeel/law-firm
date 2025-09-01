/**
 * Hero Content API
 * Handle hero section and company info API calls
 */

import { strapiClient, StrapiSingleResponse } from './strapi';

export interface HeroSlideData {
  id: number;
  title: string;
  description: string;
  buttonText?: string;
  buttonUrl?: string;
  backgroundImage?: {
    id: number;
    url: string;
    alternativeText?: string;
    caption?: string;
  };
  personImage?: {
    id: number;
    url: string;
    alternativeText?: string;
    caption?: string;
  };
  order?: number;
  locale: string;
}

export interface CompanyInfoData {
  id: number;
  companyName: string;
  heroSlides?: HeroSlideData[];
  createdAt: string;
  updatedAt: string;
  publishedAt: string;
  locale: string;
}

export interface CompanyInfo {
  id: number;
  attributes: CompanyInfoData;
}

/**
 * Get company info and hero slides
 */
export async function getCompanyInfo(locale: string = 'en'): Promise<CompanyInfoData | null> {
  try {
    const response = await strapiClient.get<StrapiSingleResponse<CompanyInfo>>('/company-info', {
      locale,
    });

    const companyInfo = response.data;
    return {
      ...companyInfo.attributes,
      id: companyInfo.id,
      heroSlides: companyInfo.attributes.heroSlides?.map(slide => ({
        ...slide,
        backgroundImage: slide.backgroundImage ? {
          ...slide.backgroundImage,
          url: strapiClient.getMediaURL(slide.backgroundImage.url) || '',
        } : undefined,
        personImage: slide.personImage ? {
          ...slide.personImage,
          url: strapiClient.getMediaURL(slide.personImage.url) || '',
        } : undefined,
      })) || [],
    };
  } catch (error) {
    console.error('Error fetching company info:', error);
    // Return fallback data if API fails
    return getFallbackCompanyInfo(locale);
  }
}

/**
 * Get hero slides only
 */
export async function getHeroSlides(locale: string = 'en'): Promise<HeroSlideData[]> {
  try {
    const companyInfo = await getCompanyInfo(locale);
    return companyInfo?.heroSlides || getFallbackHeroSlides(locale);
  } catch (error) {
    console.error('Error fetching hero slides:', error);
    return getFallbackHeroSlides(locale);
  }
}

/**
 * Fallback company info when API is not available
 */
function getFallbackCompanyInfo(locale: string): CompanyInfoData {
  return {
    id: 1,
    companyName: locale === 'ar' ? 'فيرم للقانون' : "Firm Law",
    heroSlides: getFallbackHeroSlides(locale),
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
    publishedAt: new Date().toISOString(),
    locale,
  };
}

/**
 * Fallback hero slides when API is not available
 */
function getFallbackHeroSlides(locale: string): HeroSlideData[] {
  const slides = [
    {
      id: 1,
      title: locale === 'ar' ? 'لوريم إيبسوم' : 'Lorem Ipsum',
      description: locale === 'ar'
        ? 'لوريم إيبسوم هو ببساطة نص شكلي يستخدم في صناعة الطباعة والتنضيد. لقد كان لوريم إيبسوم النص الشكلي القياسي في الصناعة منذ القرن الخامس عشر'
        : "Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s",
      buttonText: locale === 'ar' ? 'اقرأ المزيد' : 'Read More',
      buttonUrl: '/services',
      backgroundImage: {
        id: 1,
        url: 'https://images.unsplash.com/photo-1589829545856-d10d557cf95f?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80',
        alternativeText: locale === 'ar' ? 'لوريم إيبسوم' : 'Lorem Ipsum',
      },
      personImage: {
        id: 1,
        url: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80',
        alternativeText: locale === 'ar' ? 'عضو الفريق' : 'Team member',
      },
      order: 1,
      locale,
    },
    {
      id: 2,
      title: locale === 'ar' ? 'التميز المؤسسي' : 'Corporate Excellence',
      description: locale === 'ar'
        ? 'تقديم الإرشاد القانوني الاستراتيجي لمساعدة عملك على الازدهار في المشهد التنافسي اليوم مع حلول شاملة.'
        : "Providing strategic legal guidance to help your business thrive in today's competitive landscape with comprehensive solutions.",
      buttonText: locale === 'ar' ? 'اقرأ المزيد' : 'Read More',
      buttonUrl: '/services/corporate',
      backgroundImage: {
        id: 2,
        url: 'https://images.unsplash.com/photo-1556761175-b413da4baf72?ixlib=rb-4.0.3&auto=format&fit=crop&w=2074&q=80',
        alternativeText: locale === 'ar' ? 'التميز المؤسسي' : 'Corporate Excellence',
      },
      personImage: {
        id: 2,
        url: 'https://images.unsplash.com/photo-1560250097-0b93528c311a?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80',
        alternativeText: locale === 'ar' ? 'عضو الفريق' : 'Team member',
      },
      order: 2,
      locale,
    },
    {
      id: 3,
      title: locale === 'ar' ? 'الحماية القانونية' : 'Legal Protection',
      description: locale === 'ar'
        ? 'ثق بخبراء التقاضي لدينا لحماية مصالحك بدعوى ماهرة وتمثيل قانوني استراتيجي.'
        : 'Trust our litigation experts to protect your interests with skilled advocacy and strategic legal representation.',
      buttonText: locale === 'ar' ? 'اقرأ المزيد' : 'Read More',
      buttonUrl: '/services/litigation',
      backgroundImage: {
        id: 3,
        url: 'https://images.unsplash.com/photo-1521791136064-7986c2920216?ixlib=rb-4.0.3&auto=format&fit=crop&w=2069&q=80',
        alternativeText: locale === 'ar' ? 'الحماية القانونية' : 'Legal Protection',
      },
      personImage: {
        id: 3,
        url: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80',
        alternativeText: locale === 'ar' ? 'عضو الفريق' : 'Team member',
      },
      order: 3,
      locale,
    },
    {
      id: 4,
      title: locale === 'ar' ? 'الخدمات الدولية' : 'International Services',
      description: locale === 'ar'
        ? 'المعاملات العابرة للحدود والنزاعات الدولية وحلول الامتثال العالمية للمسائل القانونية المعقدة.'
        : 'Cross-border transactions, international disputes, and global compliance solutions for complex legal matters.',
      buttonText: locale === 'ar' ? 'اقرأ المزيد' : 'Read More',
      buttonUrl: '/services/international',
      backgroundImage: {
        id: 4,
        url: 'https://images.unsplash.com/photo-1497366216548-37526070297c?ixlib=rb-4.0.3&auto=format&fit=crop&w=2069&q=80',
        alternativeText: locale === 'ar' ? 'الخدمات الدولية' : 'International Services',
      },
      personImage: {
        id: 4,
        url: 'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80',
        alternativeText: locale === 'ar' ? 'عضو الفريق' : 'Team member',
      },
      order: 4,
      locale,
    },
  ];

  return slides;
}