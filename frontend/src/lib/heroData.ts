import { getHeroSlides as getHeroSlidesFromAPI, HeroSlideData } from '@/lib/api/hero';

export interface HeroSlide {
  id: number;
  backgroundImage: string;
  personImage: string;
  title: string;
  description: string;
  ctaText: string;
  ctaHref: string;
}

// Fallback hero slides when API is not available
const heroSlidesEn: HeroSlide[] = [
  {
    id: 1,
    backgroundImage: 'https://images.unsplash.com/photo-1589829545856-d10d557cf95f?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80',
    personImage: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80',
    title: 'Lorem Ipsum',
    description: 'Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry\'s standard dummy text ever since the 1500s',
    ctaText: 'Read More',
    ctaHref: '/services'
  },
  {
    id: 2,
    backgroundImage: 'https://images.unsplash.com/photo-1556761175-b413da4baf72?ixlib=rb-4.0.3&auto=format&fit=crop&w=2074&q=80',
    personImage: 'https://images.unsplash.com/photo-1560250097-0b93528c311a?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80',
    title: 'Corporate Excellence',
    description: 'Providing strategic legal guidance to help your business thrive in today\'s competitive landscape with comprehensive solutions.',
    ctaText: 'Read More',
    ctaHref: '/services/corporate'
  },
  {
    id: 3,
    backgroundImage: 'https://images.unsplash.com/photo-1521791136064-7986c2920216?ixlib=rb-4.0.3&auto=format&fit=crop&w=2069&q=80',
    personImage: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80',
    title: 'Legal Protection',
    description: 'Trust our litigation experts to protect your interests with skilled advocacy and strategic legal representation.',
    ctaText: 'Read More',
    ctaHref: '/services/litigation'
  },
  {
    id: 4,
    backgroundImage: 'https://images.unsplash.com/photo-1497366216548-37526070297c?ixlib=rb-4.0.3&auto=format&fit=crop&w=2069&q=80',
    personImage: 'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80',
    title: 'International Services',
    description: 'Cross-border transactions, international disputes, and global compliance solutions for complex legal matters.',
    ctaText: 'Read More',
    ctaHref: '/services/international'
  }
];

const heroSlidesAr: HeroSlide[] = [
  {
    id: 1,
    backgroundImage: 'https://images.unsplash.com/photo-1589829545856-d10d557cf95f?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80',
    personImage: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80',
    title: 'لوريم إيبسوم',
    description: 'لوريم إيبسوم هو ببساطة نص وهمي من صناعة الطباعة والتنضيد. لقد كان لوريم إيبسوم هو النص الوهمي القياسي في الصناعة منذ القرن الخامس عشر',
    ctaText: 'اقرأ المزيد',
    ctaHref: '/services'
  },
  {
    id: 2,
    backgroundImage: 'https://images.unsplash.com/photo-1556761175-b413da4baf72?ixlib=rb-4.0.3&auto=format&fit=crop&w=2074&q=80',
    personImage: 'https://images.unsplash.com/photo-1560250097-0b93528c311a?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80',
    title: 'التميز المؤسسي',
    description: 'تقديم إرشادات قانونية استراتيجية لمساعدة عملك على الازدهار في المشهد التنافسي اليوم مع حلول شاملة.',
    ctaText: 'اقرأ المزيد',
    ctaHref: '/services/corporate'
  },
  {
    id: 3,
    backgroundImage: 'https://images.unsplash.com/photo-1521791136064-7986c2920216?ixlib=rb-4.0.3&auto=format&fit=crop&w=2069&q=80',
    personImage: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80',
    title: 'الحماية القانونية',
    description: 'ثق في خبراء التقاضي لدينا لحماية مصالحك بمهارة في الدفاع والتمثيل القانوني الاستراتيجي.',
    ctaText: 'اقرأ المزيد',
    ctaHref: '/services/litigation'
  },
  {
    id: 4,
    backgroundImage: 'https://images.unsplash.com/photo-1497366216548-37526070297c?ixlib=rb-4.0.3&auto=format&fit=crop&w=2069&q=80',
    personImage: 'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80',
    title: 'الخدمات الدولية',
    description: 'المعاملات عبر الحدود والنزاعات الدولية وحلول الامتثال العالمي للمسائل القانونية المعقدة.',
    ctaText: 'اقرأ المزيد',
    ctaHref: '/services/international'
  }
];

// Convert HeroSlideData to HeroSlide format for component compatibility
const convertHeroSlideData = (slideData: HeroSlideData): HeroSlide => ({
  id: slideData.id,
  title: slideData.title,
  description: slideData.description,
  backgroundImage: slideData.backgroundImage?.url || '',
  personImage: slideData.personImage?.url || '',
  ctaText: slideData.buttonText || 'Read More',
  ctaHref: slideData.buttonUrl || '/services'
});

export const getHeroSlides = async (locale: string): Promise<HeroSlide[]> => {
  try {
    const slidesData = await getHeroSlidesFromAPI(locale);
    return slidesData.map(convertHeroSlideData);
  } catch (error) {
    console.error('Error fetching hero slides, using fallback data:', error);
    return locale === 'ar' ? heroSlidesAr : heroSlidesEn;
  }
};

// Synchronous fallback for components that need immediate data
export const getHeroSlidesFallback = (locale: string): HeroSlide[] => {
  return locale === 'ar' ? heroSlidesAr : heroSlidesEn;
};