/**
 * Team Members API
 * Handle all team member-related API calls
 */

import { strapiClient, StrapiResponse } from './strapi';

export interface TeamMemberData {
  id: number;
  name: string;
  title: string;
  biography?: string;
  email: string;
  phone?: string;
  linkedinUrl?: string;
  slug: string;
  specializations?: string;
  image?: {
    id: number;
    url: string;
    alternativeText?: string;
    caption?: string;
  };
  featured?: boolean;
  order?: number;
  createdAt: string;
  updatedAt: string;
  publishedAt: string;
  locale: string;
}

export interface TeamMember {
  id: number;
  name: string;
  role?: string;
  title?: string;
  specialization?: string;
  specializations?: string;
  bio?: string;
  biography?: string;
  email?: string;
  phone?: string;
  linkedinUrl?: string;
  contact?: string | null;
  image?: {
    id: number;
    url: string;
    alternativeText?: string;
    caption?: string;
  } | null;
  experience?: string;
  education?: string;
  languages?: string;
  featured?: boolean;
  order?: number;
  createdAt: string;
  updatedAt: string;
  publishedAt: string;
  locale: string;
}

/**
 * Get all team members
 */
// Placeholder team member photos
const TEAM_PLACEHOLDER_IMAGES = [
  'https://images.unsplash.com/photo-1560250097-0b93528c311a?w=400&h=500&fit=crop&crop=face',
  'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=400&h=500&fit=crop&crop=face',
  'https://images.unsplash.com/photo-1582750433449-648ed127bb54?w=400&h=500&fit=crop&crop=face',
  'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=500&fit=crop&crop=face',
  'https://images.unsplash.com/photo-1494790108755-2616b612b830?w=400&h=500&fit=crop&crop=face',
];

export async function getTeamMembers(
  locale: string = 'en'
): Promise<TeamMemberData[]> {
  try {
    // Check if we're in build mode or if API is available
    if (typeof window === 'undefined' && !process.env.NEXT_PUBLIC_STRAPI_URL) {
      console.log('Build mode detected, using fallback team data');
      return getFallbackTeamMembers(locale);
    }

    console.log('Fetching team members for locale:', locale);
    const response = await strapiClient.get<{ data: TeamMember[] }>(
      '/team-members',
      {
        locale,
        'pagination[pageSize]': 100,
        populate: '*',
      }
    );

    console.log('Raw Strapi team response:', response);
    const mappedData = response.data.map((member, index) => ({
      id: member.id,
      name: member.name || 'Unknown',
      title: member.role || member.title || 'Team Member',
      biography: member.bio || member.biography || '',
      specializations: member.specialization || member.specializations || '',
      linkedinUrl: member.linkedinUrl || '',
      email:
        member.email ||
        `${member.name?.toLowerCase().replace(/\s+/g, '.')}@zafranlaw.com`,
      phone: member.phone || '',
      slug:
        member.name?.toLowerCase().replace(/\s+/g, '-') ||
        `member-${member.id}`,
      featured: member.featured || false,
      order: member.order || 1,
      createdAt: member.createdAt || new Date().toISOString(),
      updatedAt: member.updatedAt || new Date().toISOString(),
      publishedAt: member.publishedAt || new Date().toISOString(),
      locale: member.locale || locale,
      image: member.image
        ? {
            id: member.image.id || 1,
            url: strapiClient.getMediaURL(member.image.url) || '',
            alternativeText: member.image.alternativeText || '',
            caption: member.image.caption || '',
          }
        : {
            id: 2000 + index,
            url: TEAM_PLACEHOLDER_IMAGES[
              index % TEAM_PLACEHOLDER_IMAGES.length
            ],
            alternativeText: `Photo of ${member.name || 'Team Member'}`,
            caption: `Professional photo of ${member.name || 'Team Member'}`,
          },
    }));

    console.log('Mapped team data:', mappedData);
    return mappedData;
  } catch (error) {
    console.error('Error fetching team members:', error);
    return getFallbackTeamMembers(locale);
  }
}

/**
 * Get single team member by slug
 */
export async function getTeamMemberBySlug(
  slug: string,
  locale: string = 'en'
): Promise<TeamMemberData | null> {
  try {
    const response = await strapiClient.get<StrapiResponse<TeamMember[]>>(
      '/team-members',
      {
        locale,
        populate: 'image',
        'filters[slug][$eq]': slug,
      }
    );

    if (response.data.length === 0) {
      return null;
    }

    const member = response.data[0];
    return {
      id: member.id,
      name: member.name || 'Unknown',
      title: member.role || member.title || 'Team Member',
      biography: member.bio || member.biography || '',
      specializations: member.specialization || member.specializations || '',
      linkedinUrl: member.linkedinUrl || '',
      email:
        member.email ||
        `${member.name?.toLowerCase().replace(/\s+/g, '.')}@zafranlaw.com`,
      phone: member.phone || '',
      slug:
        member.name?.toLowerCase().replace(/\s+/g, '-') ||
        `member-${member.id}`,
      featured: member.featured || false,
      order: member.order || 1,
      createdAt: member.createdAt,
      updatedAt: member.updatedAt,
      publishedAt: member.publishedAt,
      locale: member.locale,
      image: member.image
        ? {
            id: member.image.id || 1,
            url: strapiClient.getMediaURL(member.image.url) || '',
            alternativeText: member.image.alternativeText,
            caption: member.image.caption,
          }
        : undefined,
    };
  } catch (error) {
    console.error(`Error fetching team member ${slug}:`, error);
    return null;
  }
}

/**
 * Get featured team members
 */
export async function getFeaturedTeamMembers(
  locale: string = 'en'
): Promise<TeamMemberData[]> {
  try {
    const response = await strapiClient.get<StrapiResponse<TeamMember[]>>(
      '/team-members',
      {
        locale,
        populate: 'image',
        'filters[featured][$eq]': true,
        sort: 'order:asc,createdAt:desc',
        'pagination[pageSize]': 10,
      }
    );

    return response.data.map((member) => ({
      id: member.id,
      name: member.name || 'Unknown',
      title: member.role || member.title || 'Team Member',
      biography: member.bio || member.biography || '',
      specializations: member.specialization || member.specializations || '',
      linkedinUrl: member.linkedinUrl || '',
      email:
        member.email ||
        `${member.name?.toLowerCase().replace(/\s+/g, '.')}@zafranlaw.com`,
      phone: member.phone || '',
      slug:
        member.name?.toLowerCase().replace(/\s+/g, '-') ||
        `member-${member.id}`,
      featured: member.featured || false,
      order: member.order || 1,
      createdAt: member.createdAt,
      updatedAt: member.updatedAt,
      publishedAt: member.publishedAt,
      locale: member.locale,
      image: member.image
        ? {
            id: member.image.id || 1,
            url: strapiClient.getMediaURL(member.image.url) || '',
            alternativeText: member.image.alternativeText,
            caption: member.image.caption,
          }
        : undefined,
    }));
  } catch (error) {
    console.error('Error fetching featured team members:', error);
    return getFallbackTeamMembers(locale).slice(0, 3);
  }
}

/**
 * Fallback data when API is not available
 */
function getFallbackTeamMembers(locale: string): TeamMemberData[] {
  const members = [
    {
      id: 1,
      name: locale === 'ar' ? 'أحمد الراشد' : 'Ahmed Al-Rashid',
      title: locale === 'ar' ? 'شريك أول' : 'Senior Partner',
      biography:
        locale === 'ar'
          ? 'أحمد لديه أكثر من 15 عامًا من الخبرة في القانون التجاري وعمليات الاندماج والاستحواذ. حاصل على درجة الماجستير في القانون التجاري من جامعة هارفارد.'
          : 'Ahmed has over 15 years of experience in corporate law and mergers & acquisitions. He holds an LLM in Corporate Law from Harvard Law School and has advised numerous multinational corporations on complex transactions.',
      email: 'ahmed@lawfirm.com',
      phone: '+971-50-123-4567',
      linkedinUrl: 'https://linkedin.com/in/ahmed-al-rashid',
      slug: 'ahmed-al-rashid',
      specializations:
        locale === 'ar'
          ? 'القانون التجاري,عمليات الاندماج والاستحواذ'
          : 'Corporate Law,M&A',
      featured: true,
      order: 1,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
      publishedAt: new Date().toISOString(),
      locale,
    },
    {
      id: 2,
      name: locale === 'ar' ? 'سارة محمد' : 'Sarah Mohammed',
      title: locale === 'ar' ? 'مستشارة قانونية أولى' : 'Senior Legal Counsel',
      biography:
        locale === 'ar'
          ? 'سارة متخصصة في قانون العمل والتقاضي مع سجل حافل من القضايا الناجحة. حاصلة على درجة الماجستير في قانون العمل وخبرة تزيد عن 12 عامًا.'
          : 'Sarah specializes in employment law and litigation with a strong track record of successful cases. She holds an LLM in Employment Law and has over 12 years of experience representing both employers and employees.',
      email: 'sarah@lawfirm.com',
      phone: '+971-50-234-5678',
      linkedinUrl: 'https://linkedin.com/in/sarah-mohammed',
      slug: 'sarah-mohammed',
      specializations:
        locale === 'ar' ? 'قانون العمل,التقاضي' : 'Employment Law,Litigation',
      featured: true,
      order: 2,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
      publishedAt: new Date().toISOString(),
      locale,
    },
    {
      id: 3,
      name: locale === 'ar' ? 'محمد عبدالله' : 'Mohammed Abdullah',
      title: locale === 'ar' ? 'مستشار قانوني' : 'Legal Counsel',
      biography:
        locale === 'ar'
          ? 'محمد خبير في القانون العقاري والعقود التجارية مع خبرة واسعة في السوق المحلي. يتميز بفهمه العميق للقوانين المحلية والدولية.'
          : 'Mohammed is an expert in real estate law and commercial contracts with extensive local market experience. He brings deep understanding of both local and international legal frameworks.',
      email: 'mohammed@lawfirm.com',
      phone: '+971-50-345-6789',
      linkedinUrl: 'https://linkedin.com/in/mohammed-abdullah',
      slug: 'mohammed-abdullah',
      specializations:
        locale === 'ar'
          ? 'القانون العقاري,العقود التجارية'
          : 'Real Estate Law,Commercial Contracts',
      featured: true,
      order: 3,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
      publishedAt: new Date().toISOString(),
      locale,
    },
  ];

  return members;
}
