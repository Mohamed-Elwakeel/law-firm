'use client';

import { motion } from 'framer-motion';
import { useTranslations } from 'next-intl';
import { useAppSelector } from '@/store/hooks';
import Link from 'next/link';

interface Service {
  id: string;
  title: string;
  href: string;
}

interface ServicesOverlayProps {
  services: Service[];
  className?: string;
}

const ServicesOverlay = ({ services, className }: ServicesOverlayProps) => {
  const t = useTranslations('services');
  const { currentLocale } = useAppSelector((state) => state.language);

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.2
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0 }
  };

  return (
    <div className={`absolute top-0 left-0 w-full h-full bg-brown-800/90 z-10 ${className}`}>
      <div className="container mx-auto px-4 lg:px-8 h-full flex flex-col justify-center">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8 mb-8"
        >
          {services.map((service) => (
            <motion.div
              key={service.id}
              variants={itemVariants}
              className="text-center"
            >
              <Link
                href={service.href}
                className="block text-white hover:text-brown-200 transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-brown-400 focus:ring-offset-2 focus:ring-offset-brown-800 rounded-md p-2"
              >
                <h3 className="text-sm font-medium leading-relaxed">
                  {service.title}
                </h3>
              </Link>
            </motion.div>
          ))}
        </motion.div>

        {/* Read More Button */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.8 }}
          className={currentLocale === 'ar' ? 'text-right' : 'text-left'}
        >
          <Link
            href="/services"
            className="inline-flex items-center justify-center px-6 py-2 text-sm font-medium bg-white text-brown-800 rounded hover:bg-gray-100 transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-white/50"
          >
            {t('readMore')}
          </Link>
        </motion.div>
      </div>
    </div>
  );
};

export default ServicesOverlay;