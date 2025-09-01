'use client';

import { motion } from 'framer-motion';
import { Star, Quote, User } from 'lucide-react';
import { clsx } from 'clsx';
import { Testimonial } from '@/lib/api/testimonials';
import Image from 'next/image';

interface TestimonialCardProps {
  testimonial: Testimonial;
  className?: string;
  variant?: 'default' | 'featured';
}

const TestimonialCard = ({
  testimonial,
  className,
  variant = 'default',
}: TestimonialCardProps) => {
  const renderStars = (rating: number) => {
    return Array.from({ length: 5 }, (_, index) => (
      <Star
        key={index}
        className={clsx(
          'h-4 w-4',
          index < rating
            ? 'fill-yellow-400 text-yellow-400'
            : 'fill-gray-200 text-gray-200'
        )}
      />
    ));
  };

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
    });
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-100px' }}
      transition={{ duration: 0.6 }}
      className={clsx(
        'relative bg-white rounded-lg shadow-lg hover:shadow-xl transition-all duration-300',
        'border border-gray-100 overflow-hidden',
        variant === 'featured' && 'border-brown-200 shadow-xl',
        className
      )}
    >
      {/* Featured Badge */}
      {testimonial.featured && variant === 'featured' && (
        <div className='absolute top-0 right-0 bg-brown-600 text-white px-3 py-1 text-xs font-medium rounded-bl-lg'>
          Featured
        </div>
      )}

      <div className='p-6'>
        {/* Quote Icon */}
        <div className='flex items-center justify-between mb-4'>
          <Quote className='h-8 w-8 text-brown-600/20' />
          <div className='flex items-center gap-1'>
            {renderStars(testimonial.rating)}
          </div>
        </div>

        {/* Testimonial Content */}
        <blockquote className='text-gray-700 leading-relaxed mb-6 text-sm md:text-base'>
          &ldquo;{testimonial.content}&rdquo;
        </blockquote>

        {/* Client Info */}
        <div className='flex items-start gap-4'>
          {/* Avatar */}
          <div className='flex-shrink-0'>
            {testimonial.avatar ? (
              <Image
                src={`${process.env.NEXT_PUBLIC_STRAPI_URL || 'http://localhost:1337'}${testimonial.avatar}`}
                alt={testimonial.clientName}
                width={48}
                height={48}
                className='w-12 h-12 rounded-full object-cover border-2 border-gray-200'
              />
            ) : (
              <div className='w-12 h-12 rounded-full bg-brown-100 flex items-center justify-center'>
                <User className='h-6 w-6 text-brown-600' />
              </div>
            )}
          </div>

          {/* Client Details */}
          <div className='flex-1'>
            <h4 className='font-semibold text-gray-900 mb-1'>
              {testimonial.clientName}
            </h4>

            {testimonial.clientRole && (
              <p className='text-sm text-gray-600 mb-1'>
                {testimonial.clientRole}
              </p>
            )}

            {testimonial.clientCompany && (
              <p className='text-sm font-medium text-brown-600 mb-2'>
                {testimonial.clientCompany}
              </p>
            )}

            {testimonial.serviceType && (
              <span className='inline-block px-2 py-1 text-xs bg-brown-50 text-brown-700 rounded-full'>
                {testimonial.serviceType}
              </span>
            )}
          </div>
        </div>

        {/* Date */}
        <div className='mt-4 pt-4 border-t border-gray-100'>
          <p className='text-xs text-gray-500'>
            {formatDate(testimonial.date)}
          </p>
        </div>
      </div>

      {/* Hover Effect */}
      <motion.div
        className='absolute inset-0 bg-gradient-to-br from-brown-600/5 to-transparent opacity-0 transition-opacity duration-300'
        whileHover={{ opacity: 1 }}
      />
    </motion.div>
  );
};

export default TestimonialCard;
