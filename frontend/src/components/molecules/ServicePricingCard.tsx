'use client';

import { motion } from 'framer-motion';
import { Star, Check, ArrowRight } from 'lucide-react';
import { clsx } from 'clsx';

interface ServicePricing {
  id: number;
  name: string;
  price: number;
  currency: string;
  features: string[];
  popular?: boolean;
  description?: string;
}

interface ServicePricingCardProps {
  pricing: ServicePricing;
  locale: string;
  onSelect: () => void;
  className?: string;
}

const ServicePricingCard = ({ pricing, locale, onSelect, className }: ServicePricingCardProps) => {
  const formatPrice = (price: number, currency: string) => {
    if (currency === 'SAR') {
      return locale === 'ar' ? `${price} ر.س` : `${price} SAR`;
    }
    return `${price} ${currency}`;
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5 }}
      className={clsx(
        'relative p-6 rounded-lg border-2 transition-all duration-300 hover:shadow-lg',
        pricing.popular
          ? 'border-brown-600 bg-brown-50 shadow-md'
          : 'border-gray-200 bg-white hover:border-brown-300',
        className
      )}
    >
      {/* Popular Badge */}
      {pricing.popular && (
        <div className="absolute -top-3 left-1/2 transform -translate-x-1/2">
          <div className="flex items-center gap-1 px-3 py-1 bg-brown-600 text-white text-sm font-medium rounded-full">
            <Star className="h-3 w-3 fill-current" />
            {locale === 'ar' ? 'الأكثر شيوعاً' : 'Most Popular'}
          </div>
        </div>
      )}

      {/* Header */}
      <div className="text-center mb-6">
        <h4 className="text-lg font-bold text-gray-900 mb-2">
          {pricing.name}
        </h4>
        
        {pricing.description && (
          <p className="text-sm text-gray-600 mb-4">
            {pricing.description}
          </p>
        )}
        
        <div className="text-3xl font-bold text-brown-600 mb-1">
          {formatPrice(pricing.price, pricing.currency)}
        </div>
        
        <div className="text-sm text-gray-500">
          {locale === 'ar' ? 'لكل خدمة' : 'per service'}
        </div>
      </div>

      {/* Features */}
      <div className="space-y-3 mb-6">
        {pricing.features.map((feature, index) => (
          <div key={index} className="flex items-start gap-3">
            <Check className="h-4 w-4 text-green-600 mt-0.5 flex-shrink-0" />
            <span className="text-sm text-gray-700">{feature}</span>
          </div>
        ))}
      </div>

      {/* CTA Button */}
      <button
        onClick={onSelect}
        className={clsx(
          'w-full py-3 px-4 rounded-lg font-medium transition-all duration-200 flex items-center justify-center gap-2',
          pricing.popular
            ? 'bg-brown-600 text-white hover:bg-brown-700 shadow-md hover:shadow-lg'
            : 'bg-gray-100 text-gray-700 hover:bg-brown-600 hover:text-white'
        )}
      >
        {locale === 'ar' ? 'اختر هذه الخطة' : 'Choose This Plan'}
        <ArrowRight className="h-4 w-4" />
      </button>
    </motion.div>
  );
};

export default ServicePricingCard;