import { strapiClient } from './strapi';

export interface HeroSlide {
  id: number;
  documentId: string;
  title: string;
  description: string;
  backgroundImage?: {
    id: number;
    url: string;
    name: string;
    alternativeText: string;
  };
  personImage?: {
    id: number;
    url: string;
    name: string;
    alternativeText: string;
  };
  buttonText: string;
  buttonUrl: string;
  order: number;
  isActive: boolean;
  createdAt: string;
  updatedAt: string;
  publishedAt: string;
  locale: string;
}

export interface HeroSlidesResponse {
  data: HeroSlide[];
  meta: {
    pagination: {
      page: number;
      pageSize: number;
      pageCount: number;
      total: number;
    };
  };
}

// Placeholder images for when CMS images are null
const PLACEHOLDER_IMAGES = {
  backgrounds: [
    'https://images.unsplash.com/photo-1589829545856-d10d557cf95f?w=1920&h=1080&fit=crop&crop=center',
    'https://images.unsplash.com/photo-1560472354-b33ff0c44a43?w=1920&h=1080&fit=crop&crop=center',
    'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=1920&h=1080&fit=crop&crop=center'
  ],
  persons: [
    'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=500&fit=crop&crop=face',
    'https://images.unsplash.com/photo-1494790108755-2616b612b830?w=400&h=500&fit=crop&crop=face',
    'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=400&h=500&fit=crop&crop=face'
  ]
};

export async function getHeroSlides(): Promise<HeroSlide[]> {
  try {
    const response = await strapiClient.get<HeroSlidesResponse>('/hero-slides', {
      'sort': 'order:asc',
      'filters[isActive][$eq]': true,
      'populate': '*'
    });
    
    if (!response?.data) {
      console.warn('No hero slides data received from API');
      return [];
    }

    // Enhance slides with placeholder images if CMS images are null
    const enhancedSlides = response.data.map((slide, index) => ({
      ...slide,
      backgroundImage: slide.backgroundImage || {
        id: 999 + index,
        url: PLACEHOLDER_IMAGES.backgrounds[index % PLACEHOLDER_IMAGES.backgrounds.length],
        name: `hero-bg-${index + 1}.jpg`,
        alternativeText: `Background image for ${slide.title}`
      },
      personImage: slide.personImage || {
        id: 1999 + index,
        url: PLACEHOLDER_IMAGES.persons[index % PLACEHOLDER_IMAGES.persons.length],
        name: `hero-person-${index + 1}.jpg`,
        alternativeText: `Person image for ${slide.title}`
      }
    }));

    return enhancedSlides;
  } catch (error) {
    console.error('Error fetching hero slides:', error);
    return [];
  }
}