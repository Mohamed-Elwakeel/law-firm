'use client';

import { useState, useRef } from 'react';
import { ServiceData } from '@/lib/api/services';
import { Mail, Phone, MessageCircle, CheckCircle } from 'lucide-react';
import Image from 'next/image';
import ServicePricingCard from '@/components/molecules/ServicePricingCard';
import ProcessStep from '@/components/molecules/ProcessStep';
import { clsx } from 'clsx';
import ContactForm from '@/components/organisms/ContactForm';

interface ServiceDetailContentProps {
  service: ServiceData;
  locale: string;
}

const ServiceDetailContent = ({
  service,
  locale,
}: ServiceDetailContentProps) => {
  const [activeSection, setActiveSection] = useState('overview');
  const sectionRefs = useRef<{ [key: string]: HTMLElement | null }>({});

  // Scroll to section
  const scrollToSection = (sectionId: string) => {
    const element = sectionRefs.current[sectionId];
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' });
      setActiveSection(sectionId);
    }
  };

  // Navigation items
  const navigationItems = [
    { id: 'overview', label: locale === 'ar' ? 'نظرة عامة' : 'Overview' },
    { id: 'process', label: locale === 'ar' ? 'العملية' : 'Process' },
    { id: 'pricing', label: locale === 'ar' ? 'التسعير' : 'Pricing' },
    { id: 'contact', label: locale === 'ar' ? 'اتصل بنا' : 'Contact' },
  ];

  return (
    <div className='min-h-screen'>
      {/* Hero Section */}
      <section className='relative h-96 bg-gradient-to-br from-brown-900 via-brown-800 to-brown-700 overflow-hidden'>
        {/* Background Image */}
        {service.image && (
          <div className='absolute inset-0'>
            <Image
              src={service.image.url}
              alt={service.image.alternativeText || service.title}
              fill
              className='object-cover opacity-30'
              priority
            />
          </div>
        )}

        {/* Overlay */}
        <div className='absolute inset-0 bg-gradient-to-r from-brown-900/80 to-brown-800/60' />

        {/* Content */}
        <div className='relative z-10 h-full flex items-center'>
          <div className='container mx-auto px-4'>
            <div className='max-w-3xl'>
              <div className='flex items-center gap-3 mb-6'>
                {service.category && (
                  <span className='inline-flex items-center px-4 py-2 bg-brown-600/30 text-brown-100 rounded-full text-sm font-medium border border-brown-500/20'>
                    {service.category}
                  </span>
                )}
              </div>

              <h1 className='text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-6'>
                {service.title}
              </h1>

              <p className='text-xl text-brown-100 leading-relaxed max-w-2xl'>
                {service.shortDescription || service.description}
              </p>

              <div className='flex flex-wrap gap-4 mt-8'>
                <button
                  onClick={() => scrollToSection('contact')}
                  className='px-6 py-3 bg-brown-600 hover:bg-brown-700 text-white font-medium rounded-lg transition-colors duration-200 flex items-center gap-2'
                >
                  <MessageCircle className='h-4 w-4' />
                  {locale === 'ar' ? 'احصل على استشارة' : 'Get Consultation'}
                </button>

                <button
                  onClick={() => scrollToSection('pricing')}
                  className='px-6 py-3 border border-brown-300 text-brown-100 hover:bg-brown-800/50 font-medium rounded-lg transition-colors duration-200'
                >
                  {locale === 'ar' ? 'عرض الأسعار' : 'View Pricing'}
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Sticky Navigation */}
      <div className='sticky top-0 z-40 bg-white border-b border-gray-200 shadow-sm'>
        <div className='container mx-auto px-4'>
          <nav className='flex space-x-8 overflow-x-auto py-4'>
            {navigationItems.map((item) => (
              <button
                key={item.id}
                onClick={() => scrollToSection(item.id)}
                className={clsx(
                  'whitespace-nowrap pb-2 px-1 border-b-2 font-medium text-sm transition-colors duration-200',
                  activeSection === item.id
                    ? 'border-brown-600 text-brown-600'
                    : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                )}
              >
                {item.label}
              </button>
            ))}
          </nav>
        </div>
      </div>

      {/* Main Content */}
      <div className='container mx-auto px-4 py-16'>
        <div className='grid grid-cols-1 lg:grid-cols-3 gap-12'>
          {/* Main Content Column */}
          <div className='lg:col-span-2 space-y-16'>
            {/* Overview Section */}
            <section
              ref={(el) => {
                sectionRefs.current['overview'] = el;
              }}
              id='overview'
              className='scroll-mt-32'
            >
              <div className='bg-white rounded-lg p-8 shadow-lg'>
                <h2 className='text-3xl font-bold text-gray-900 mb-6'>
                  {locale === 'ar' ? 'نظرة عامة' : 'Service Overview'}
                </h2>

                <div
                  className='prose prose-lg max-w-none text-gray-700'
                  dangerouslySetInnerHTML={{
                    __html:
                      service.details ||
                      service.description.replace(/\n/g, '<br>'),
                  }}
                />

                {/* Key Features */}
                <div className='mt-8'>
                  <h3 className='text-xl font-semibold text-gray-900 mb-4'>
                    {locale === 'ar' ? 'المميزات الرئيسية' : 'Key Features'}
                  </h3>
                  <div className='grid grid-cols-1 md:grid-cols-2 gap-4'>
                    {[
                      locale === 'ar'
                        ? 'استشارة قانونية متخصصة'
                        : 'Expert Legal Consultation',
                      locale === 'ar'
                        ? 'خدمة عملاء متميزة'
                        : 'Premium Client Service',
                      locale === 'ar'
                        ? 'حلول قانونية مبتكرة'
                        : 'Innovative Legal Solutions',
                      locale === 'ar'
                        ? 'سرية وأمان تام'
                        : 'Complete Confidentiality',
                    ].map((feature, index) => (
                      <div key={index} className='flex items-center gap-3'>
                        <CheckCircle className='h-5 w-5 text-green-600 flex-shrink-0' />
                        <span className='text-gray-700'>{feature}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </section>

            {/* Process Section */}
            <section
              ref={(el) => {
                sectionRefs.current['process'] = el;
              }}
              id='process'
              className='scroll-mt-32'
            >
              <div className='bg-white rounded-lg p-8 shadow-lg'>
                <h2 className='text-3xl font-bold text-gray-900 mb-8'>
                  {locale === 'ar' ? 'عمليتنا' : 'Our Process'}
                </h2>

                <div className='space-y-6'>
                  {[
                    {
                      title:
                        locale === 'ar'
                          ? 'التشاور الأولي'
                          : 'Initial Consultation',
                      description:
                        locale === 'ar'
                          ? 'نقوم بتقييم احتياجاتك القانونية وفهم متطلباتك'
                          : 'We assess your legal needs and understand your requirements',
                    },
                    {
                      title:
                        locale === 'ar'
                          ? 'التحليل والبحث'
                          : 'Analysis & Research',
                      description:
                        locale === 'ar'
                          ? 'نجري بحثاً شاملاً ونحلل جميع الجوانب القانونية'
                          : 'We conduct comprehensive research and analyze all legal aspects',
                    },
                    {
                      title:
                        locale === 'ar'
                          ? 'وضع الاستراتيجية'
                          : 'Strategy Development',
                      description:
                        locale === 'ar'
                          ? 'نضع خطة استراتيجية مخصصة لقضيتك'
                          : 'We develop a customized strategic plan for your case',
                    },
                    {
                      title:
                        locale === 'ar'
                          ? 'التنفيذ والمتابعة'
                          : 'Implementation & Follow-up',
                      description:
                        locale === 'ar'
                          ? 'ننفذ الخطة ونتابع التقدم حتى الوصول للنتيجة المطلوبة'
                          : 'We implement the plan and monitor progress until achieving the desired outcome',
                    },
                  ].map((step, index) => (
                    <ProcessStep
                      key={index}
                      step={step}
                      index={index}
                      isLast={index === 3}
                      locale={locale}
                    />
                  ))}
                </div>
              </div>
            </section>
          </div>

          {/* Sidebar */}
          <div className='space-y-8'>
            {/* Pricing Section */}
            <section
              ref={(el) => {
                sectionRefs.current['pricing'] = el;
              }}
              id='pricing'
              className='scroll-mt-32'
            >
              <div className='bg-white rounded-lg p-6 shadow-lg'>
                <h3 className='text-2xl font-bold text-gray-900 mb-6'>
                  {locale === 'ar' ? 'التسعير' : 'Pricing'}
                </h3>

                <div className='space-y-4'>
                  {service.pricing && service.pricing.length > 0
                    ? service.pricing.map((pricing) => (
                        <ServicePricingCard
                          key={pricing.id}
                          pricing={pricing}
                          locale={locale}
                          onSelect={() => scrollToSection('contact')}
                        />
                      ))
                    : // Default pricing tiers
                      [
                        {
                          id: 1,
                          name:
                            locale === 'ar'
                              ? 'استشارة أساسية'
                              : 'Basic Consultation',
                          price: 500,
                          currency: 'SAR',
                          features: [
                            locale === 'ar'
                              ? 'استشارة لمدة ساعة'
                              : '1-hour consultation',
                            locale === 'ar'
                              ? 'تقييم قانوني أولي'
                              : 'Initial legal assessment',
                            locale === 'ar'
                              ? 'توصيات قانونية'
                              : 'Legal recommendations',
                          ],
                          description:
                            locale === 'ar'
                              ? 'مثالية للاستشارات البسيطة'
                              : 'Perfect for simple consultations',
                        },
                        {
                          id: 2,
                          name:
                            locale === 'ar'
                              ? 'خدمة شاملة'
                              : 'Comprehensive Service',
                          price: 2000,
                          currency: 'SAR',
                          features: [
                            locale === 'ar'
                              ? 'متابعة كاملة للقضية'
                              : 'Full case management',
                            locale === 'ar'
                              ? 'إعداد المستندات'
                              : 'Document preparation',
                            locale === 'ar'
                              ? 'التمثيل القانوني'
                              : 'Legal representation',
                            locale === 'ar'
                              ? 'متابعة دورية'
                              : 'Regular follow-ups',
                          ],
                          popular: true,
                          description:
                            locale === 'ar'
                              ? 'الأكثر شمولية'
                              : 'Most comprehensive',
                        },
                      ].map((pricing) => (
                        <ServicePricingCard
                          key={pricing.id}
                          pricing={pricing}
                          locale={locale}
                          onSelect={() => scrollToSection('contact')}
                        />
                      ))}
                </div>
              </div>
            </section>

            {/* Quick Contact */}
            <div className='bg-brown-50 rounded-lg p-6'>
              <h3 className='text-lg font-semibold text-brown-900 mb-4'>
                {locale === 'ar' ? 'تواصل سريع' : 'Quick Contact'}
              </h3>

              <div className='space-y-3'>
                <a
                  href='tel:+966501234567'
                  className='flex items-center gap-3 p-3 bg-white rounded-lg hover:shadow-md transition-shadow duration-200'
                >
                  <Phone className='h-5 w-5 text-brown-600' />
                  <div>
                    <div className='font-medium text-gray-900'>
                      +966 50 123 4567
                    </div>
                    <div className='text-sm text-gray-500'>
                      {locale === 'ar' ? 'اتصال مباشر' : 'Direct Call'}
                    </div>
                  </div>
                </a>

                <a
                  href='mailto:info@zafranlaw.com'
                  className='flex items-center gap-3 p-3 bg-white rounded-lg hover:shadow-md transition-shadow duration-200'
                >
                  <Mail className='h-5 w-5 text-brown-600' />
                  <div>
                    <div className='font-medium text-gray-900'>
                      info@zafranlaw.com
                    </div>
                    <div className='text-sm text-gray-500'>
                      {locale === 'ar' ? 'البريد الإلكتروني' : 'Email Us'}
                    </div>
                  </div>
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Contact Form Section */}
        <section
          ref={(el) => {
            sectionRefs.current['contact'] = el;
          }}
          id='contact'
          className='scroll-mt-32 mt-16'
        >
          <div className='bg-white rounded-lg p-8 shadow-lg'>
            <h2 className='text-3xl font-bold text-gray-900 mb-8 text-center'>
              {locale === 'ar' ? 'احصل على استشارة' : 'Get a Consultation'}
            </h2>

            <ContactForm serviceType={service.title} locale={locale} />
          </div>
        </section>
      </div>
    </div>
  );
};

export default ServiceDetailContent;
