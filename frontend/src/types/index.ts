export interface Service {
  id: string;
  title: string;
  description: string;
  icon: string;
  details: string;
  category: 'corporate' | 'litigation' | 'personal' | 'international';
  featured: boolean;
}

export interface TeamMember {
  id: string;
  name: string;
  role: string;
  specialization: string[];
  contact: {
    email: string;
    phone?: string;
    linkedin?: string;
  };
  image: string;
  bio: string;
  experience: number;
  education: string[];
  languages: string[];
}

export interface BlogPost {
  id: string;
  slug: string;
  title: string;
  excerpt: string;
  content: string;
  author: {
    name: string;
    id: string;
    avatar: string;
  };
  publishedAt: string;
  updatedAt: string;
  category: string;
  tags: string[];
  image: string;
  readingTime: number;
  featured: boolean;
}

export interface Testimonial {
  id: string;
  clientName: string;
  clientCompany?: string;
  clientRole?: string;
  content: string;
  rating: number;
  date: string;
  serviceType: string;
  avatar?: string;
  featured: boolean;
}

export interface CompanyInfo {
  name: string;
  description: string;
  mission: string;
  vision: string;
  founded: number;
  employees: string;
  offices: {
    id: string;
    city: string;
    country: string;
    address: string;
    phone: string;
    email: string;
    isPrimary: boolean;
  }[];
  socialMedia: {
    linkedin?: string;
    twitter?: string;
    facebook?: string;
    instagram?: string;
  };
  awards: {
    id: string;
    title: string;
    year: number;
    organization: string;
  }[];
  certifications: {
    id: string;
    name: string;
    organization: string;
    validUntil?: string;
  }[];
}

export interface LocalizedContent<T> {
  en: T;
  ar: T;
}

// API Response types
export interface ApiResponse<T> {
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

// Mock API delay options
export interface MockApiOptions {
  delay?: number;
  shouldFail?: boolean;
  failureRate?: number;
}