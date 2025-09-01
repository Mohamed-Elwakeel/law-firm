'use client';

import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Autoplay, Navigation, Pagination } from 'swiper/modules';
import { ChevronLeft, ChevronRight, MessageCircle } from 'lucide-react';
import { clsx } from 'clsx';
import { useTranslations } from 'next-intl';
import { useAppSelector } from '@/store/hooks';

import {
  getTestimonials,
  getFeaturedTestimonials,
  type Testimonial,
} from '@/lib/api/testimonials';
import TestimonialCard from '@/components/molecules/TestimonialCard';

import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/pagination';
import Link from 'next/link';

interface ClientsSectionProps {
  className?: string;
  showFeaturedOnly?: boolean;
  limit?: number;
}

const ClientsSection = ({
  className,
  showFeaturedOnly = false,
  limit = 6,
}: ClientsSectionProps) => {
  const t = useTranslations('clients');
  const { currentLocale } = useAppSelector((state) => state.language);

  const [testimonials, setTestimonials] = useState<Testimonial[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchTestimonials = async () => {
      try {
        setLoading(true);
        setError(null);

        const data = showFeaturedOnly
          ? await getFeaturedTestimonials(limit, currentLocale)
          : await getTestimonials({ limit, locale: currentLocale });

        setTestimonials(data);
      } catch (err) {
        console.error('Error fetching testimonials:', err);
        setError('Failed to load testimonials');
      } finally {
        setLoading(false);
      }
    };

    fetchTestimonials();
  }, [currentLocale, showFeaturedOnly, limit]);

  // Animation variants
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.2,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6 },
    },
  };

  if (loading) {
    return (
      <section className={clsx('py-16 bg-gray-50', className)}>
        <div className='container mx-auto px-4 lg:px-8'>
          {/* Loading Header */}
          <div className='text-center mb-12'>
            <div className='h-8 bg-gray-200 rounded w-64 mx-auto mb-4 animate-pulse'></div>
            <div className='h-4 bg-gray-200 rounded w-96 mx-auto animate-pulse'></div>
          </div>

          {/* Loading Cards */}
          <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6'>
            {Array.from({ length: 6 }).map((_, index) => (
              <div key={index} className='bg-white rounded-lg p-6 shadow-lg'>
                <div className='flex justify-between items-center mb-4'>
                  <div className='h-6 bg-gray-200 rounded w-20 animate-pulse'></div>
                  <div className='flex gap-1'>
                    {Array.from({ length: 5 }).map((_, i) => (
                      <div
                        key={i}
                        className='h-4 w-4 bg-gray-200 rounded animate-pulse'
                      ></div>
                    ))}
                  </div>
                </div>
                <div className='space-y-2 mb-6'>
                  <div className='h-4 bg-gray-200 rounded animate-pulse'></div>
                  <div className='h-4 bg-gray-200 rounded w-4/5 animate-pulse'></div>
                  <div className='h-4 bg-gray-200 rounded w-3/5 animate-pulse'></div>
                </div>
                <div className='flex gap-4'>
                  <div className='h-12 w-12 bg-gray-200 rounded-full animate-pulse'></div>
                  <div className='flex-1'>
                    <div className='h-4 bg-gray-200 rounded w-32 mb-2 animate-pulse'></div>
                    <div className='h-3 bg-gray-200 rounded w-24 animate-pulse'></div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    );
  }

  if (error) {
    return (
      <section className={clsx('py-16 bg-gray-50', className)}>
        <div className='container mx-auto px-4 lg:px-8 text-center'>
          <MessageCircle className='h-16 w-16 text-gray-400 mx-auto mb-4' />
          <h2
            className='text-2xl font-bold text-gray-900 mb-4'
            style={{ color: '#1f2937' }}
          >
            {t('error.title') || 'Unable to Load Testimonials'}
          </h2>
          <p className='text-gray-600 mb-6'>
            {t('error.message') ||
              "We're having trouble loading client testimonials right now. Please try again later."}
          </p>
          <button
            onClick={() => window.location.reload()}
            className='px-6 py-2 bg-brown-600 text-white rounded-lg hover:bg-brown-700 transition-colors duration-200'
          >
            {t('error.retry') || 'Try Again'}
          </button>
        </div>
      </section>
    );
  }

  if (testimonials.length === 0) {
    return (
      <section className={clsx('py-16 bg-gray-50', className)}>
        <div className='container mx-auto px-4 lg:px-8 text-center'>
          <MessageCircle className='h-16 w-16 text-gray-400 mx-auto mb-4' />
          <h2
            className='text-2xl font-bold text-gray-900 mb-4'
            style={{ color: '#1f2937' }}
          >
            {t('empty.title') || 'No Testimonials Yet'}
          </h2>
          <p className='text-gray-600'>
            {t('empty.message') ||
              "Client testimonials will appear here once they're available."}
          </p>
        </div>
      </section>
    );
  }

  return (
    <section className={clsx('py-16 bg-gray-50', className)}>
      <div className='container mx-auto px-4 lg:px-8'>
        {/* Section Header */}
        <motion.div
          initial='hidden'
          whileInView='visible'
          viewport={{ once: true, margin: '-100px' }}
          variants={containerVariants}
          className='text-center mb-12'
        >
          <motion.h2
            variants={itemVariants}
            className='text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 mb-6'
            style={{ color: '#1f2937' }}
          >
            {t('title') || 'What Our Clients Say'}
          </motion.h2>

          <motion.p
            variants={itemVariants}
            className='text-lg text-gray-600 max-w-2xl mx-auto leading-relaxed'
          >
            {t('subtitle') ||
              'Discover why clients trust us with their most important legal matters. Read their experiences and success stories.'}
          </motion.p>
        </motion.div>

        {/* Testimonials Content */}
        {testimonials.length <= 3 ? (
          // Static Grid Layout for few testimonials
          <motion.div
            initial='hidden'
            whileInView='visible'
            viewport={{ once: true, margin: '-100px' }}
            variants={containerVariants}
            className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6'
          >
            {testimonials.map((testimonial) => (
              <motion.div key={testimonial.id} variants={itemVariants}>
                <TestimonialCard
                  testimonial={testimonial}
                  variant={testimonial.featured ? 'featured' : 'default'}
                />
              </motion.div>
            ))}
          </motion.div>
        ) : (
          // Swiper Carousel for many testimonials
          <div className='relative'>
            <Swiper
              modules={[Autoplay, Navigation, Pagination]}
              spaceBetween={24}
              slidesPerView={1}
              breakpoints={{
                640: { slidesPerView: 1 },
                768: { slidesPerView: 2 },
                1024: { slidesPerView: 3 },
              }}
              autoplay={{
                delay: 4000,
                disableOnInteraction: false,
                pauseOnMouseEnter: true,
              }}
              navigation={{
                prevEl: '.testimonials-prev',
                nextEl: '.testimonials-next',
              }}
              pagination={{
                el: '.testimonials-pagination',
                clickable: true,
              }}
              dir={currentLocale === 'ar' ? 'rtl' : 'ltr'}
              className='pb-12'
            >
              {testimonials.map((testimonial) => (
                <SwiperSlide key={testimonial.id}>
                  <TestimonialCard
                    testimonial={testimonial}
                    variant={testimonial.featured ? 'featured' : 'default'}
                  />
                </SwiperSlide>
              ))}
            </Swiper>

            {/* Custom Navigation */}
            <div className='flex items-center justify-center gap-4 mt-8'>
              <button
                className={clsx(
                  'testimonials-prev w-10 h-10 rounded-full border border-brown-600 text-brown-600',
                  'hover:bg-brown-600 hover:text-white transition-all duration-200',
                  'focus:outline-none focus:ring-2 focus:ring-brown-500',
                  'flex items-center justify-center'
                )}
                aria-label={t('navigation.previous') || 'Previous testimonial'}
              >
                {currentLocale === 'ar' ? (
                  <ChevronRight className='h-5 w-5' />
                ) : (
                  <ChevronLeft className='h-5 w-5' />
                )}
              </button>

              <div className='testimonials-pagination flex gap-2' />

              <button
                className={clsx(
                  'testimonials-next w-10 h-10 rounded-full border border-brown-600 text-brown-600',
                  'hover:bg-brown-600 hover:text-white transition-all duration-200',
                  'focus:outline-none focus:ring-2 focus:ring-brown-500',
                  'flex items-center justify-center'
                )}
                aria-label={t('navigation.next') || 'Next testimonial'}
              >
                {currentLocale === 'ar' ? (
                  <ChevronLeft className='h-5 w-5' />
                ) : (
                  <ChevronRight className='h-5 w-5' />
                )}
              </button>
            </div>
          </div>
        )}

        {/* CTA Section */}
        {!showFeaturedOnly && (
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className='text-center mt-12 pt-8 border-t border-gray-200'
          >
            <h3
              className='text-xl font-semibold text-gray-900 mb-4'
              style={{ color: '#1f2937' }}
            >
              {t('cta.title') || 'Ready to Join Our Satisfied Clients?'}
            </h3>
            <p className='text-gray-600 mb-6'>
              {t('cta.subtitle') ||
                'Get expert legal advice tailored to your needs.'}
            </p>
            <Link
              href='/contact'
              className='inline-flex items-center px-6 py-3 bg-brown-600 text-white font-medium rounded-lg hover:bg-brown-700 transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-brown-500 focus:ring-offset-2'
            >
              {t('cta.button') || 'Get Started Today'}
            </Link>
          </motion.div>
        )}
      </div>
    </section>
  );
};

export default ClientsSection;
