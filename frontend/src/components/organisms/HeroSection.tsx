'use client';

import { useRef, useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { clsx } from 'clsx';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Autoplay, Navigation, Pagination, EffectFade } from 'swiper/modules';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { useTranslations } from 'next-intl';
import { useAppSelector } from '@/store/hooks';
import {
  getHeroSlides,
  type HeroSlide as ApiHeroSlide,
} from '@/lib/api/heroSlides';
import type { SwiperRef } from 'swiper/react';

import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/pagination';
import 'swiper/css/effect-fade';

interface HeroSectionProps {
  autoplayDelay?: number;
  className?: string;
}

const HeroSection = ({ autoplayDelay = 5000, className }: HeroSectionProps) => {
  const t = useTranslations('hero');
  const { currentLocale } = useAppSelector((state) => state.language);
  const swiperRef = useRef<SwiperRef | null>(null);
  const [currentSlide, setCurrentSlide] = useState(0);
  const [slides, setSlides] = useState<ApiHeroSlide[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchSlides = async () => {
      try {
        const heroSlides = await getHeroSlides();
        setSlides(heroSlides);
      } catch (error) {
        console.error('Error loading hero slides:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchSlides();
  }, []);

  const handlePrev = () => {
    swiperRef.current?.swiper?.slidePrev();
  };

  const handleNext = () => {
    swiperRef.current?.swiper?.slideNext();
  };

  const textVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0 },
  };

  if (loading) {
    return (
      <section
        className={clsx(
          'relative h-screen overflow-hidden bg-gray-900',
          className
        )}
      >
        <div className='absolute inset-0 flex items-center justify-center'>
          <div className='animate-spin rounded-full h-32 w-32 border-b-2 border-white'></div>
        </div>
      </section>
    );
  }

  if (slides.length === 0) {
    return (
      <section
        className={clsx(
          'relative h-screen overflow-hidden bg-gray-900',
          className
        )}
      >
        <div className='absolute inset-0 flex items-center justify-center'>
          <div className='text-center text-white'>
            <h1 className='text-4xl font-bold mb-4'>Welcome to Our Law Firm</h1>
            <p className='text-lg opacity-80'>Professional Legal Services</p>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className={clsx('relative h-screen overflow-hidden', className)}>
      <Swiper
        ref={swiperRef}
        modules={[Autoplay, Navigation, Pagination, EffectFade]}
        effect='fade'
        spaceBetween={0}
        slidesPerView={1}
        loop={slides.length > 1}
        autoplay={
          slides.length > 1
            ? {
                delay: autoplayDelay,
                disableOnInteraction: false,
                pauseOnMouseEnter: true,
              }
            : false
        }
        pagination={false}
        onSlideChange={(swiper) => setCurrentSlide(swiper.realIndex)}
        onSwiper={(swiper) => {
          swiperRef.current = { swiper };
        }}
        dir={currentLocale === 'ar' ? 'rtl' : 'ltr'}
        className='h-full'
      >
        {slides.map((slide, index) => (
          <SwiperSlide key={slide.id} className='relative'>
            {/* Background Image - Use default if no backgroundImage */}
            <div className='absolute inset-0 overflow-hidden'>
              <motion.div
                className='w-full h-full bg-gradient-to-r from-gray-900 to-gray-800'
                style={{
                  backgroundImage: slide.backgroundImage?.url
                    ? `url(${process.env.NEXT_PUBLIC_STRAPI_URL || 'http://localhost:1337'}${slide.backgroundImage.url})`
                    : 'linear-gradient(135deg, #1f2937 0%, #111827 100%)',
                  backgroundSize: 'cover',
                  backgroundPosition: 'center',
                  animation: slide.backgroundImage?.url
                    ? 'kenBurns 20s ease-in-out infinite alternate'
                    : 'none',
                }}
              />
            </div>

            {/* Dark Overlay */}
            <div className='absolute inset-0 bg-black/60' />

            {/* Content Container */}
            <div className='relative z-10 h-full flex items-center'>
              <div className='container mx-auto px-4 lg:px-8'>
                <div className='grid grid-cols-1 lg:grid-cols-2 gap-8 items-center h-full'>
                  {/* Left Content */}
                  <motion.div
                    initial='hidden'
                    animate={currentSlide === index ? 'visible' : 'hidden'}
                    variants={{
                      hidden: { opacity: 0 },
                      visible: {
                        opacity: 1,
                        transition: {
                          staggerChildren: 0.2,
                          delayChildren: 0.3,
                        },
                      },
                    }}
                    className={clsx(
                      'max-w-xl',
                      currentLocale === 'ar'
                        ? 'text-right lg:order-2'
                        : 'text-left lg:order-1'
                    )}
                  >
                    {/* Title */}
                    <motion.h1
                      variants={textVariants}
                      transition={{ duration: 0.8 }}
                      className='text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-6 leading-tight'
                    >
                      {slide.title}
                    </motion.h1>

                    {/* Description */}
                    <motion.p
                      variants={textVariants}
                      transition={{ duration: 0.8, delay: 0.2 }}
                      className='text-lg text-white/80 mb-8 leading-relaxed'
                    >
                      {slide.description}
                    </motion.p>

                    {/* CTA Button */}
                    <motion.div
                      variants={textVariants}
                      transition={{ duration: 0.8, delay: 0.4 }}
                    >
                      <a
                        href={slide.buttonUrl}
                        className='inline-flex items-center justify-center px-6 py-2 text-sm font-medium bg-white text-brown-800 rounded hover:bg-gray-100 transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-white/50'
                      >
                        {slide.buttonText}
                      </a>
                    </motion.div>
                  </motion.div>

                  {/* Right Content - Person Image */}
                  {slide.personImage?.url && (
                    <motion.div
                      initial={{ opacity: 0, scale: 0.8 }}
                      animate={
                        currentSlide === index
                          ? { opacity: 1, scale: 1 }
                          : { opacity: 0, scale: 0.8 }
                      }
                      transition={{ duration: 0.8, delay: 0.5 }}
                      className={clsx(
                        'relative',
                        currentLocale === 'ar' ? 'lg:order-1' : 'lg:order-2'
                      )}
                    >
                      <div className='relative w-80 h-96 mx-auto'>
                        <motion.img
                          src={`${process.env.NEXT_PUBLIC_STRAPI_URL || 'http://localhost:1337'}${slide.personImage.url}`}
                          alt={
                            slide.personImage.alternativeText || 'Team member'
                          }
                          className='w-full h-full object-cover rounded-lg shadow-2xl'
                          whileHover={{ scale: 1.05 }}
                          transition={{ duration: 0.3 }}
                        />
                      </div>
                    </motion.div>
                  )}
                </div>
              </div>
            </div>
          </SwiperSlide>
        ))}
      </Swiper>

      {/* Custom Navigation Controls */}
      <div className='absolute inset-0 z-20 pointer-events-none'>
        {/* Navigation Arrows */}
        <button
          onClick={handlePrev}
          className={clsx(
            'absolute top-1/2 -translate-y-1/2 z-30 pointer-events-auto',
            'w-8 h-8 text-white hover:text-white/80 transition-all duration-200',
            'focus:outline-none',
            currentLocale === 'ar' ? 'right-4 lg:right-6' : 'left-4 lg:left-6'
          )}
          aria-label={t('navigation.previous')}
        >
          {currentLocale === 'ar' ? (
            <ChevronRight className='h-5 w-5' />
          ) : (
            <ChevronLeft className='h-5 w-5' />
          )}
        </button>

        <button
          onClick={handleNext}
          className={clsx(
            'absolute top-1/2 -translate-y-1/2 z-30 pointer-events-auto',
            'w-8 h-8 text-white hover:text-white/80 transition-all duration-200',
            'focus:outline-none',
            currentLocale === 'ar' ? 'left-4 lg:left-6' : 'right-4 lg:right-6'
          )}
          aria-label={t('navigation.next')}
        >
          {currentLocale === 'ar' ? (
            <ChevronLeft className='h-5 w-5' />
          ) : (
            <ChevronRight className='h-5 w-5' />
          )}
        </button>

        {/* Vertical Pagination Dots */}
        <div
          className={clsx(
            'absolute bottom-1/3 z-30 pointer-events-auto',
            'flex flex-col space-y-3',
            currentLocale === 'ar' ? 'right-8 lg:right-12' : 'left-8 lg:left-12'
          )}
        >
          {slides.map((_, index) => (
            <button
              key={index}
              onClick={() => swiperRef.current?.swiper?.slideTo(index)}
              className={clsx(
                'w-2 h-2 rounded-full transition-all duration-200',
                currentSlide === index
                  ? 'bg-white'
                  : 'bg-white/40 hover:bg-white/60'
              )}
              aria-label={`Go to slide ${index + 1}`}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
