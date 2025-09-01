'use client';

import React, { useEffect, useState } from 'react';
import { useTranslations } from 'next-intl';
import Link from 'next/link';
import TeamMemberCard from '@/components/molecules/TeamMemberCard';
import { getTeamMembers, TeamMemberData } from '@/lib/api/team';

interface TeamSectionProps {
  locale: string;
  showAll?: boolean;
  maxMembers?: number;
}

const TeamSection = ({ 
  locale, 
  showAll = false, 
  maxMembers = 3 
}: TeamSectionProps) => {
  const t = useTranslations('team');
  const [teamMembers, setTeamMembers] = useState<TeamMemberData[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  
  useEffect(() => {
    const fetchTeamMembers = async () => {
      try {
        setLoading(true);
        setError(null);
        const members = await getTeamMembers(locale);
        setTeamMembers(members);
      } catch (err) {
        console.error('Error fetching team members:', err);
        setError('Failed to load team members');
        // Set fallback data when API fails
        setTeamMembers([
          {
            id: 999,
            name: 'Mabrouk (CMS Entry)',
            title: 'Awesome Dev',
            email: 'mabrouk@zafranlaw.com',
            slug: 'mabrouk-cms',
            specializations: 'Full Stack Development, API Integration',
            biography: 'Real CMS entry from Strapi backend',
            createdAt: new Date().toISOString(),
            updatedAt: new Date().toISOString(),
            publishedAt: new Date().toISOString(),
            locale: locale,
          }
        ]);
      } finally {
        setLoading(false);
      }
    };

    fetchTeamMembers();
  }, [locale]);

  const displayMembers = showAll ? teamMembers : teamMembers.slice(0, maxMembers);

  return (
    <section className="py-20 bg-gray-50">
      <div className="container mx-auto px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            {t('title') || 'Our Team'}
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            {t('subtitle') || 'Meet our experienced legal professionals dedicated to providing exceptional service and expertise.'}
          </p>
        </div>

        {/* Team Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
          {loading ? (
            // Loading skeleton
            Array.from({ length: maxMembers }, (_, index) => (
              <div key={index} className="bg-white rounded-lg shadow-md p-6 animate-pulse">
                <div className="w-full h-64 bg-gray-300 rounded-lg mb-4"></div>
                <div className="h-4 bg-gray-300 rounded mb-2"></div>
                <div className="h-3 bg-gray-300 rounded mb-4 w-3/4"></div>
                <div className="space-y-2">
                  <div className="h-3 bg-gray-300 rounded w-1/2"></div>
                  <div className="h-3 bg-gray-300 rounded w-2/3"></div>
                </div>
              </div>
            ))
          ) : error ? (
            // Error state
            <div className="col-span-full text-center py-12">
              <div className="text-gray-500 text-lg mb-4">{error}</div>
              <button 
                onClick={() => window.location.reload()}
                className="px-6 py-2 bg-brown-600 text-white rounded-lg hover:bg-brown-700 transition-colors"
              >
                {t('tryAgain') || 'Try Again'}
              </button>
            </div>
          ) : displayMembers.length > 0 ? (
            displayMembers.map((member) => (
              <TeamMemberCard 
                key={member.id} 
                member={member} 
                locale={locale}
              />
            ))
          ) : (
            // Empty state
            <div className="col-span-full text-center py-12">
              <div className="text-gray-500 text-lg">
                {t('noTeamMembers') || 'No team members found.'}
              </div>
            </div>
          )}
        </div>

        {/* View All Team CTA */}
        {!loading && !error && !showAll && teamMembers.length > maxMembers && (
          <div className="text-center">
            <Link 
              href="/team"
              className="inline-flex items-center px-8 py-3 text-lg font-semibold text-brown-600 border-2 border-brown-600 rounded-lg hover:bg-brown-600 hover:text-white transition-colors duration-300"
            >
              {t('viewAll') || 'View All Team Members'}
              <svg className="ml-2 w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
              </svg>
            </Link>
          </div>
        )}
      </div>
    </section>
  );
};

export default TeamSection;