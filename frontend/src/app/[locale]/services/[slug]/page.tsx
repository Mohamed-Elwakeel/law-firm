import { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { getServiceBySlug, getServiceSlugs } from '@/lib/api/services';
import ServiceDetailTemplate from '@/components/templates/ServiceDetailTemplate';

interface ServicePageProps {
  params: Promise<{
    locale: string;
    slug: string;
  }>;
}

// Generate static params for all services
export async function generateStaticParams() {
  try {
    const slugs = await getServiceSlugs();
    const locales = ['en', 'ar'];

    const params = [];
    for (const locale of locales) {
      for (const slug of slugs) {
        params.push({ locale, slug });
      }
    }

    return params;
  } catch (error) {
    console.error('Error generating static params for services:', error);
    return [
      { locale: 'en', slug: 'legal-consultation' },
      { locale: 'ar', slug: 'legal-consultation' },
      { locale: 'en', slug: 'corporate-law' },
      { locale: 'ar', slug: 'corporate-law' },
    ];
  }
}

// Generate metadata for SEO
export async function generateMetadata({
  params,
}: ServicePageProps): Promise<Metadata> {
  const { locale, slug } = await params;

  try {
    const service = await getServiceBySlug(slug, locale);

    if (!service) {
      return {
        title: 'Service Not Found',
        description: 'The requested service could not be found.',
      };
    }

    const title = `${service.title} | Firm Law`;
    const description = service.shortDescription || service.description;

    return {
      title,
      description,
      keywords: [
        service.title,
        'legal services',
        'law firm',
        'legal consultation',
        locale === 'ar' ? 'خدمات قانونية' : 'legal services',
        locale === 'ar' ? 'مكتب محاماة' : 'law office',
      ],
      openGraph: {
        title,
        description,
        type: 'website',
        locale: locale === 'ar' ? 'ar_SA' : 'en_US',
        images: service.image
          ? [
              {
                url: service.image.url,
                width: 1200,
                height: 630,
                alt: service.image.alternativeText || service.title,
              },
            ]
          : [],
      },
      twitter: {
        card: 'summary_large_image',
        title,
        description,
        images: service.image ? [service.image.url] : [],
      },
      alternates: {
        languages: {
          en: `/en/services/${slug}`,
          ar: `/ar/services/${slug}`,
        },
      },
    };
  } catch (error) {
    console.error('Error generating metadata for service:', error);
    return {
      title: 'Service | Firm Law',
      description: 'Professional legal services',
    };
  }
}

// Main page component
export default async function ServicePage({ params }: ServicePageProps) {
  const { locale, slug } = await params;

  try {
    const service = await getServiceBySlug(slug, locale);

    if (!service) {
      notFound();
    }

    return <ServiceDetailTemplate service={service} locale={locale} />;
  } catch (error) {
    console.error('Error loading service page:', error);
    notFound();
  }
}

// Enable ISR with hourly revalidation
export const revalidate = 3600;
