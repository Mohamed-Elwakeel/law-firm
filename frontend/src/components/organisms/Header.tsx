'use client';

import { getServices, getServicesFallback, Service } from '@/lib/servicesData';
import { useAppDispatch, useAppSelector } from '@/store/hooks';
import { toggleLocale } from '@/store/slices/languageSlice';
import { openSearch } from '@/store/slices/searchSlice';
import { toggleMobileMenu } from '@/store/slices/uiSlice';
import { clsx } from 'clsx';
import { AnimatePresence, motion } from 'framer-motion';
import { ChevronDown, Menu, Search, X } from 'lucide-react';
import { useTranslations } from 'next-intl';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { useEffect, useState } from 'react';

const Header = () => {
  // Always call hooks at the top level
  const t = useTranslations('header');
  const dispatch = useAppDispatch();
  const { currentLocale } = useAppSelector((state) => state.language);
  const { mobileMenuOpen } = useAppSelector((state) => state.ui);
  const router = useRouter();
  const pathname = usePathname();

  const [isScrolled, setIsScrolled] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState<string | null>(null);
  const [allServices, setAllServices] = useState<Service[]>(
    getServicesFallback(currentLocale)
  );

  useEffect(() => {
    // Only run effects in browser environment
    if (typeof window !== 'undefined') {
      const handleScroll = () => {
        setIsScrolled(window.scrollY > 10);
      };

      window.addEventListener('scroll', handleScroll);
      return () => window.removeEventListener('scroll', handleScroll);
    }
  }, []);

  useEffect(() => {
    // Only run effects in browser environment
    if (typeof window !== 'undefined') {
      const fetchServices = async () => {
        try {
          const services = await getServices(currentLocale);
          setAllServices(services);
        } catch (error) {
          console.error('Error fetching services in Header:', error);
          // Keep using fallback data already set in useState
        }
      };

      fetchServices();
    }
  }, [currentLocale]);

  // Don't render header during build time to prevent serialization issues
  if (typeof window === 'undefined') {
    return (
      <header className='fixed top-0 left-0 right-0 z-50 bg-white/95 backdrop-blur-md shadow-lg'>
        <div className='container mx-auto px-4 lg:px-8'>
          <div className='flex items-center justify-between h-16 lg:h-20'>
            <div className='text-2xl font-bold text-amber-950'>Firm Law</div>
            <div className='flex space-x-4'>
              <div className='px-4 py-2 text-sm font-medium text-gray-700'>
                Services
              </div>
              <div className='px-4 py-2 text-sm font-medium text-gray-700'>
                About
              </div>
              <div className='px-4 py-2 text-sm font-medium text-gray-700'>
                Contact
              </div>
            </div>
          </div>
        </div>
      </header>
    );
  }

  const handleLanguageToggle = () => {
    const newLocale = currentLocale === 'en' ? 'ar' : 'en';
    dispatch(toggleLocale());

    // Navigate to the same page with new locale
    const currentPath = pathname.replace(/^\/[a-z]{2}/, '');
    router.push(`/${newLocale}${currentPath}`);
  };

  const handleMobileMenuToggle = () => {
    dispatch(toggleMobileMenu());
  };

  const navigationServices = (allServices || []).map((service) => ({
    name: service.title,
    href: service.href,
  }));

  const navigationItems = [
    { name: t('nav.home'), href: '/' },
    {
      name: t('nav.services'),
      href: '/services',
      hasDropdown: true,
      dropdownItems: navigationServices,
    },
    { name: t('nav.about'), href: '/about' },
    { name: t('nav.team'), href: '/team' },
    { name: t('nav.blog'), href: '/blog' },
    { name: t('nav.contact'), href: '/contact' },
  ];

  return (
    <>
      <motion.header
        className={clsx(
          'fixed top-0 left-0 right-0 z-50 transition-all duration-300',
          isScrolled
            ? 'bg-white/95 backdrop-blur-md shadow-lg'
            : 'bg-transparent'
        )}
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.5 }}
      >
        <div className='container mx-auto px-4 lg:px-8'>
          <div className='flex items-center justify-between h-16 lg:h-20'>
            {/* Logo */}
            <motion.div
              className='flex items-center'
              whileHover={{ scale: 1.05 }}
              transition={{ type: 'spring', stiffness: 300 }}
            >
              <Link
                href='/'
                className={clsx(
                  'text-2xl font-bold transition-colors duration-200',
                  isScrolled ? 'text-amber-950' : 'text-white'
                )}
              >
                {t('logo')}
              </Link>
            </motion.div>

            {/* Desktop Navigation */}
            <nav className='hidden lg:flex items-center space-x-8 relative'>
              {navigationItems.map((item) => (
                <div
                  key={item.name}
                  className='relative group'
                  onMouseEnter={() =>
                    item.hasDropdown && setActiveDropdown(item.name)
                  }
                  onMouseLeave={() => setActiveDropdown(null)}
                >
                  {item.hasDropdown ? (
                    <button
                      className={clsx(
                        'flex items-center px-3 py-2 text-sm font-medium transition-colors duration-200',
                        isScrolled
                          ? 'text-gray-800 hover:text-brown-600'
                          : 'text-white hover:text-brown-200',
                        'focus:outline-none focus:ring-2 focus:ring-brown-500 focus:ring-offset-2'
                      )}
                    >
                      {item.name}
                      <ChevronDown
                        className={clsx(
                          'ml-1 h-4 w-4 transition-transform duration-200',
                          activeDropdown === item.name && 'rotate-180'
                        )}
                      />
                    </button>
                  ) : (
                    <Link
                      href={item.href}
                      className={clsx(
                        'flex items-center px-3 py-2 text-sm font-medium transition-colors duration-200',
                        isScrolled
                          ? 'text-gray-800 hover:text-brown-600'
                          : 'text-white hover:text-brown-200',
                        'focus:outline-none focus:ring-2 focus:ring-brown-500 focus:ring-offset-2'
                      )}
                    >
                      {item.name}
                    </Link>
                  )}

                  {/* Services Dropdown */}
                  <AnimatePresence>
                    {item.hasDropdown && activeDropdown === item.name && (
                      <motion.div
                        initial={{ opacity: 0, y: -10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -10 }}
                        transition={{ duration: 0.2 }}
                        className='absolute top-full left-0 mt-2 w-64 bg-white rounded-lg shadow-xl z-50'
                      >
                        <div className='py-2'>
                          {(allServices || []).map((service) => (
                            <Link
                              key={service.id}
                              href={service.href}
                              className='block px-4 py-2 text-sm text-gray-700 hover:bg-brown-50 hover:text-brown-600 transition-colors duration-150'
                            >
                              {service.title}
                            </Link>
                          ))}
                          <div className='border-t border-gray-100 mt-2 pt-2'>
                            <Link
                              href='/services'
                              className='block px-4 py-2 text-sm font-medium text-brown-600 hover:bg-brown-50 transition-colors duration-150'
                            >
                              {t('services.readMore')}
                            </Link>
                          </div>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              ))}
            </nav>

            {/* Actions */}
            <div className='flex items-center space-x-4'>
              {/* Search Button */}
              <motion.button
                onClick={() => dispatch(openSearch())}
                className={clsx(
                  'p-2 rounded-lg focus:outline-none focus:ring-2 focus:ring-brown-500 focus:ring-offset-2',
                  isScrolled
                    ? 'text-gray-600 hover:text-brown-600'
                    : 'text-white hover:text-brown-200'
                )}
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.95 }}
                aria-label={t('search.trigger')}
              >
                <Search className='h-5 w-5' />
              </motion.button>

              {/* Book Appointment Button */}
              <motion.a
                href='/book-appointment'
                className={clsx(
                  'inline-flex items-center justify-center px-4 py-2 text-sm font-medium rounded-lg transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-brown-500 focus:ring-offset-2',
                  'border transition-all duration-200',
                  isScrolled
                    ? 'border-gray-300 text-gray-700 hover:border-brown-300 hover:text-red-600 bg-white shadow-sm'
                    : 'border-white text-white hover:bg-white hover:text-green-800 bg-transparent'
                )}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                {t('cta.bookAppointment')}
              </motion.a>

              {/* Language Toggle */}
              <motion.button
                onClick={handleLanguageToggle}
                className={clsx(
                  'inline-flex items-center justify-center px-3 py-1.5 text-sm font-medium rounded-md transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-brown-500 focus:ring-offset-2',
                  'border rounded-md',
                  isScrolled
                    ? 'border-gray-300 text-gray-700 bg-white shadow-sm hover:border-brown-600 hover:text-brown-600'
                    : 'border-white/30 text-white bg-transparent hover:border-white/50'
                )}
                aria-label={t('language.toggle')}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                {currentLocale === 'en' ? 'العربية' : 'English'}
              </motion.button>

              {/* Mobile Menu Button */}
              <motion.button
                onClick={handleMobileMenuToggle}
                className='lg:hidden p-2 text-gray-600 hover:text-brown-600 focus:outline-none focus:ring-2 focus:ring-brown-500 focus:ring-offset-2 rounded-lg'
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.95 }}
                aria-label={t('menu.toggle')}
              >
                {mobileMenuOpen ? (
                  <X className='h-6 w-6' />
                ) : (
                  <Menu className='h-6 w-6' />
                )}
              </motion.button>
            </div>
          </div>
        </div>
      </motion.header>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <>
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className='fixed inset-0 bg-black/50 z-40 lg:hidden'
              onClick={handleMobileMenuToggle}
            />

            {/* Mobile Menu Panel */}
            <motion.div
              initial={{ x: currentLocale === 'ar' ? '-100%' : '100%' }}
              animate={{ x: 0 }}
              exit={{ x: currentLocale === 'ar' ? '-100%' : '100%' }}
              transition={{ type: 'spring', damping: 20 }}
              className={clsx(
                'fixed top-0 z-50 h-full w-80 bg-white shadow-xl lg:hidden',
                currentLocale === 'ar' ? 'left-0' : 'right-0'
              )}
            >
              <div className='flex flex-col h-full'>
                {/* Mobile Header */}
                <div className='flex items-center justify-between p-6 border-b border-gray-100'>
                  <h2 className='text-xl font-bold text-brown-800'>
                    {t('logo')}
                  </h2>
                  <button
                    onClick={handleMobileMenuToggle}
                    className='p-2 text-gray-600 hover:text-brown-600 rounded-lg'
                  >
                    <X className='h-6 w-6' />
                  </button>
                </div>

                {/* Mobile Navigation */}
                <nav className='flex-1 overflow-y-auto py-6'>
                  {navigationItems.map((item) => (
                    <div key={item.name} className='px-6 py-2'>
                      <Link
                        href={item.href}
                        className='block py-3 text-lg font-medium text-gray-800 hover:text-brown-600 transition-colors duration-200'
                        onClick={handleMobileMenuToggle}
                      >
                        {item.name}
                      </Link>

                      {/* Mobile Services Submenu */}
                      {item.hasDropdown && item.dropdownItems && (
                        <div className='ml-4 mt-2 space-y-2'>
                          {item.dropdownItems.map((dropdownItem) => (
                            <Link
                              key={dropdownItem.name}
                              href={dropdownItem.href}
                              className='block py-2 text-base text-gray-600 hover:text-brown-600 transition-colors duration-200'
                              onClick={handleMobileMenuToggle}
                            >
                              {dropdownItem.name}
                            </Link>
                          ))}
                        </div>
                      )}
                    </div>
                  ))}
                </nav>

                {/* Mobile Actions */}
                <div className='p-6 border-t border-gray-100 space-y-4'>
                  <button
                    onClick={() => {
                      dispatch(openSearch());
                      handleMobileMenuToggle();
                    }}
                    className='w-full flex items-center justify-center px-4 py-3 bg-brown-600 text-white rounded-lg hover:bg-brown-700 transition-colors duration-200'
                  >
                    <Search className='h-5 w-5 mr-2' />
                    {t('search.button')}
                  </button>

                  <button
                    onClick={handleLanguageToggle}
                    className='w-full px-4 py-3 text-brown-600 border border-brown-300 rounded-lg hover:bg-brown-50 transition-colors duration-200'
                  >
                    {currentLocale === 'en' ? 'العربية' : 'English'}
                  </button>
                </div>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
};

export default Header;
