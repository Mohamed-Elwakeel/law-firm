import { 
  Service, 
  TeamMember, 
  BlogPost, 
  Testimonial
} from '@/types';

const API_URL = process.env.NEXT_PUBLIC_STRAPI_API_URL || 'http://localhost:1337/api';

interface StrapiResponse<T> {
  data: T;
  meta?: {
    pagination?: {
      page: number;
      pageSize: number;
      pageCount: number;
      total: number;
    };
  };
}

interface StrapiEntity {
  id: number;
  attributes: Record<string, unknown>;
  createdAt: string;
  updatedAt: string;
  publishedAt?: string;
  locale?: string;
}

// Generic API call function
async function fetchAPI<T>(
  endpoint: string,
  options: RequestInit = {},
  locale: 'en' | 'ar' = 'en'
): Promise<StrapiResponse<T>> {
  const url = new URL(endpoint, API_URL);
  
  // Add locale parameter
  url.searchParams.append('locale', locale);
  
  const defaultOptions: RequestInit = {
    headers: {
      'Content-Type': 'application/json',
    },
  };

  const response = await fetch(url.toString(), {
    ...defaultOptions,
    ...options,
  });

  if (!response.ok) {
    throw new Error(`API call failed: ${response.status} ${response.statusText}`);
  }

  return response.json();
}

// Transform Strapi entity to clean format
function transformStrapiEntity<T>(entity: StrapiEntity): T & { id: string } {
  return {
    id: entity.id.toString(),
    ...entity.attributes,
  } as T & { id: string };
}

// Services API
export const servicesAPI = {
  getAll: async (locale: 'en' | 'ar' = 'en'): Promise<Service[]> => {
    const response = await fetchAPI<StrapiEntity[]>(
      '/services?populate=*',
      {},
      locale
    );
    return response.data.map(transformStrapiEntity<Service>);
  },

  getById: async (id: string, locale: 'en' | 'ar' = 'en'): Promise<Service | null> => {
    try {
      const response = await fetchAPI<StrapiEntity>(
        `/services/${id}?populate=*`,
        {},
        locale
      );
      return transformStrapiEntity<Service>(response.data);
    } catch {
      return null;
    }
  },

  getFeatured: async (locale: 'en' | 'ar' = 'en'): Promise<Service[]> => {
    const response = await fetchAPI<StrapiEntity[]>(
      '/services?filters[featured][$eq]=true&populate=*',
      {},
      locale
    );
    return response.data.map(transformStrapiEntity<Service>);
  },

  getByCategory: async (category: string, locale: 'en' | 'ar' = 'en'): Promise<Service[]> => {
    const response = await fetchAPI<StrapiEntity[]>(
      `/services?filters[category][$eq]=${category}&populate=*`,
      {},
      locale
    );
    return response.data.map(transformStrapiEntity<Service>);
  },
};

// Team Members API
export const teamAPI = {
  getAll: async (locale: 'en' | 'ar' = 'en'): Promise<TeamMember[]> => {
    const response = await fetchAPI<StrapiEntity[]>(
      '/team-members?populate=*',
      {},
      locale
    );
    return response.data.map(transformStrapiEntity<TeamMember>);
  },

  getById: async (id: string, locale: 'en' | 'ar' = 'en'): Promise<TeamMember | null> => {
    try {
      const response = await fetchAPI<StrapiEntity>(
        `/team-members/${id}?populate=*`,
        {},
        locale
      );
      return transformStrapiEntity<TeamMember>(response.data);
    } catch {
      return null;
    }
  },
};

// Blog Posts API
export const blogAPI = {
  getAll: async (locale: 'en' | 'ar' = 'en'): Promise<BlogPost[]> => {
    const response = await fetchAPI<StrapiEntity[]>(
      '/blog-posts?populate=*&sort=publishedAt:desc',
      {},
      locale
    );
    return response.data.map(transformStrapiEntity<BlogPost>);
  },

  getById: async (id: string, locale: 'en' | 'ar' = 'en'): Promise<BlogPost | null> => {
    try {
      const response = await fetchAPI<StrapiEntity>(
        `/blog-posts/${id}?populate=*`,
        {},
        locale
      );
      return transformStrapiEntity<BlogPost>(response.data);
    } catch {
      return null;
    }
  },

  getBySlug: async (slug: string, locale: 'en' | 'ar' = 'en'): Promise<BlogPost | null> => {
    try {
      const response = await fetchAPI<StrapiEntity[]>(
        `/blog-posts?filters[slug][$eq]=${slug}&populate=*`,
        {},
        locale
      );
      return response.data.length > 0 ? transformStrapiEntity<BlogPost>(response.data[0]) : null;
    } catch {
      return null;
    }
  },

  getFeatured: async (locale: 'en' | 'ar' = 'en'): Promise<BlogPost[]> => {
    const response = await fetchAPI<StrapiEntity[]>(
      '/blog-posts?filters[featured][$eq]=true&populate=*&sort=publishedAt:desc',
      {},
      locale
    );
    return response.data.map(transformStrapiEntity<BlogPost>);
  },
};

// Testimonials API
export const testimonialsAPI = {
  getAll: async (locale: 'en' | 'ar' = 'en'): Promise<Testimonial[]> => {
    const response = await fetchAPI<StrapiEntity[]>(
      '/testimonials?populate=*',
      {},
      locale
    );
    return response.data.map(transformStrapiEntity<Testimonial>);
  },

  getFeatured: async (locale: 'en' | 'ar' = 'en'): Promise<Testimonial[]> => {
    const response = await fetchAPI<StrapiEntity[]>(
      '/testimonials?filters[featured][$eq]=true&populate=*',
      {},
      locale
    );
    return response.data.map(transformStrapiEntity<Testimonial>);
  },
};

// Contact Form API
export const contactAPI = {
  submit: async (formData: {
    firstName: string;
    lastName: string;
    email: string;
    phone?: string;
    company?: string;
    subject: string;
    message: string;
    serviceInterest?: string;
  }): Promise<void> => {
    await fetchAPI('/contact-forms', {
      method: 'POST',
      body: JSON.stringify({
        data: {
          ...formData,
          submittedAt: new Date().toISOString(),
        },
      }),
    });
  },
};

// Newsletter Subscription API
export const subscriptionAPI = {
  subscribe: async (email: string, firstName?: string, lastName?: string): Promise<void> => {
    await fetchAPI('/subscribers', {
      method: 'POST',
      body: JSON.stringify({
        data: {
          email,
          firstName,
          lastName,
          subscribedAt: new Date().toISOString(),
          isActive: true,
        },
      }),
    });
  },
};