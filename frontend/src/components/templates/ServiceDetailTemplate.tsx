'use client';

import { ServiceData } from '@/lib/api/services';
import ServiceDetailContent from '@/components/organisms/ServiceDetailContent';
import Breadcrumbs from '@/components/molecules/Breadcrumbs';

interface ServiceDetailTemplateProps {
  service: ServiceData;
  locale: string;
}

const ServiceDetailTemplate = ({ service, locale }: ServiceDetailTemplateProps) => {
  const breadcrumbItems = [
    { label: locale === 'ar' ? 'الرئيسية' : 'Home', href: '/' },
    { label: locale === 'ar' ? 'الخدمات' : 'Services', href: '/services' },
    { label: service.title, href: `/services/${service.slug}`, current: true }
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Breadcrumbs */}
      <div className="bg-white border-b border-gray-200">
        <div className="container mx-auto px-4 py-4">
          <Breadcrumbs items={breadcrumbItems} />
        </div>
      </div>

      {/* Service Content */}
      <ServiceDetailContent service={service} locale={locale} />
    </div>
  );
};

export default ServiceDetailTemplate;