'use client';

import { useTranslations } from 'next-intl';
import { useAppSelector, useAppDispatch } from '@/store/hooks';
import {
  startSubmission,
  submitSuccess,
  submitError,
  resetSubmission,
} from '@/store/slices/formSlice';
import { motion } from 'framer-motion';
import {
  Facebook,
  Twitter,
  Linkedin,
  CheckCircle,
  AlertCircle,
} from 'lucide-react';
import { clsx } from 'clsx';
import { Formik, Form, Field, ErrorMessage } from 'formik';
import * as Yup from 'yup';
import { subscribeToNewsletter } from '@/lib/api/subscribers';
import { useState, useRef } from 'react';
import { FormikHelpers } from 'formik';

interface SubscriptionFormValues {
  email: string;
  honeypot: string; // Bot prevention
}

// Validation schema
const newsletterValidationSchema = Yup.object({
  email: Yup.string()
    .email('Invalid email format')
    .required('Email is required')
    .test('disposable-email', 'Please use a valid email address', (value) => {
      if (!value) return true;
      const disposableDomains = [
        '10minutemail.com',
        'tempmail.org',
        'guerrillamail.com',
      ];
      const domain = value.split('@')[1]?.toLowerCase();
      return !disposableDomains.includes(domain);
    }),
  honeypot: Yup.string().max(0, 'Bot detected'), // Should remain empty
});

const Footer = () => {
  // Always call hooks at the top level
  const t = useTranslations('footer');
  const dispatch = useAppDispatch();
  const { submissions } = useAppSelector((state) => state.form);
  const [lastSubmissionTime, setLastSubmissionTime] = useState(0);
  const successTimeoutRef = useRef<NodeJS.Timeout | undefined>(undefined);

  const subscriptionId = 'newsletter-subscription';
  const subscriptionStatus = submissions[subscriptionId]?.status || 'idle';

  // Don't render footer during build time to prevent serialization issues
  if (typeof window === 'undefined') {
    return (
      <footer className='bg-gray-900 text-white py-12'>
        <div className='container mx-auto px-4 lg:px-8'>
          <div className='text-center'>
            <div className='text-2xl font-bold mb-4'>Firm Law</div>
            <div className='text-gray-400'>Professional legal services</div>
          </div>
        </div>
      </footer>
    );
  }

  const handleNewsletterSubmit = async (
    values: SubscriptionFormValues,
    {
      resetForm,
      setSubmitting,
      setFieldError,
      setStatus,
    }: FormikHelpers<SubscriptionFormValues>
  ) => {
    // Rate limiting check (5 seconds between submissions)
    const now = Date.now();
    if (now - lastSubmissionTime < 5000) {
      setStatus('Please wait before submitting again.');
      setSubmitting(false);
      return;
    }

    // Honeypot check
    if (values.honeypot) {
      setSubmitting(false);
      return; // Silent fail for bots
    }

    dispatch(
      startSubmission({
        id: subscriptionId,
        formType: 'newsletter',
        data: { email: values.email },
      })
    );

    try {
      const result = await subscribeToNewsletter(values.email);

      if (result.success) {
        dispatch(submitSuccess({ id: subscriptionId }));
        setLastSubmissionTime(now);
        resetForm();
        setStatus('');

        // Auto-reset success state after 5 seconds
        if (successTimeoutRef.current) {
          clearTimeout(successTimeoutRef.current);
        }
        successTimeoutRef.current = setTimeout(() => {
          dispatch(resetSubmission(subscriptionId));
        }, 5000);
      } else {
        const errorMessage = result.error || 'Subscription failed';

        if (result.errorType === 'duplicate') {
          setFieldError(
            'email',
            'This email is already subscribed to our newsletter'
          );
        } else if (result.errorType === 'validation') {
          setFieldError('email', errorMessage);
        } else {
          dispatch(
            submitError({
              id: subscriptionId,
              error: errorMessage,
            })
          );
        }
      }
    } catch (error) {
      dispatch(
        submitError({
          id: subscriptionId,
          error:
            error instanceof Error
              ? error.message
              : 'Network error. Please try again.',
        })
      );
    } finally {
      setSubmitting(false);
    }
  };

  const footerLinks = {
    company: [
      { name: t('links.about'), href: '/about' },
      { name: t('links.strategy'), href: '/strategy' },
      { name: t('links.advantages'), href: '/advantages' },
      { name: t('links.responsibility'), href: '/social-responsibility' },
    ],
    services: [
      { name: t('links.services'), href: '/services' },
      { name: t('links.corporate'), href: '/services/corporate' },
      { name: t('links.litigation'), href: '/services/litigation' },
      { name: t('links.personal'), href: '/services/personal' },
    ],
    legal: [
      { name: t('links.privacy'), href: '/privacy' },
      { name: t('links.terms'), href: '/terms' },
      { name: t('links.cookies'), href: '/cookies' },
    ],
  };

  const socialLinks = [
    {
      name: 'Twitter',
      icon: Twitter,
      href: '#',
      ariaLabel: 'Follow us on Twitter',
    },
    {
      name: 'Facebook',
      icon: Facebook,
      href: '#',
      ariaLabel: 'Follow us on Facebook',
    },
    {
      name: 'LinkedIn',
      icon: Linkedin,
      href: '#',
      ariaLabel: 'Follow us on LinkedIn',
    },
  ];

  return (
    <footer className='bg-brown-800 text-white'>
      <div className='container mx-auto px-4 lg:px-8 py-8'>
        {/* Main Footer Content - Centered Layout */}
        <div className='flex flex-col items-center text-center gap-6'>
          {/* Email Subscription Form */}
          <div className='w-full max-w-sm'>
            <Formik
              initialValues={{ email: '', honeypot: '' }}
              validationSchema={newsletterValidationSchema}
              onSubmit={handleNewsletterSubmit}
            >
              {({ isSubmitting, errors, touched, status }) => (
                <Form className='space-y-3'>
                  <div className='flex gap-2'>
                    <div className='flex-1'>
                      <Field
                        name='email'
                        type='email'
                        placeholder={
                          t('newsletter.emailPlaceholder') || 'Enter your email'
                        }
                        className={clsx(
                          'w-full px-3 py-2 text-sm rounded border bg-white',
                          'text-gray-800 placeholder-gray-500',
                          'focus:outline-none focus:ring-2 focus:ring-brown-500 focus:border-transparent',
                          'disabled:opacity-50 disabled:cursor-not-allowed transition-colors duration-200',
                          errors.email && touched.email
                            ? 'border-red-500'
                            : 'border-brown-600'
                        )}
                        disabled={
                          isSubmitting || subscriptionStatus === 'submitting'
                        }
                      />

                      {/* Honeypot field - hidden from users */}
                      <Field
                        name='honeypot'
                        type='text'
                        tabIndex={-1}
                        autoComplete='off'
                        className='absolute left-[-9999px] opacity-0 pointer-events-none'
                        aria-hidden='true'
                      />
                    </div>

                    <button
                      type='submit'
                      disabled={
                        isSubmitting || subscriptionStatus === 'submitting'
                      }
                      className={clsx(
                        'px-4 py-2 text-sm bg-brown-600 hover:bg-brown-500 text-white rounded',
                        'focus:outline-none focus:ring-2 focus:ring-brown-500',
                        'disabled:opacity-50 disabled:cursor-not-allowed transition-colors duration-200',
                        'flex items-center gap-2'
                      )}
                    >
                      {subscriptionStatus === 'submitting' || isSubmitting ? (
                        <>
                          <div className='animate-spin rounded-full h-4 w-4 border-b-2 border-white'></div>
                          {t('newsletter.submitting') || 'Subscribing...'}
                        </>
                      ) : subscriptionStatus === 'success' ? (
                        <>
                          <CheckCircle className='h-4 w-4' />
                          {t('newsletter.success') || 'Subscribed!'}
                        </>
                      ) : (
                        t('newsletter.subscribe') || 'Subscribe'
                      )}
                    </button>
                  </div>

                  {/* Field Error */}
                  <ErrorMessage
                    name='email'
                    component='div'
                    className='text-red-400 text-sm'
                  />

                  {/* Status messages */}
                  {status && (
                    <motion.p
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      className='text-yellow-400 text-sm'
                    >
                      {status}
                    </motion.p>
                  )}

                  {/* Success message */}
                  {subscriptionStatus === 'success' && (
                    <motion.div
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      className='flex items-center gap-2 text-green-400 text-sm'
                    >
                      <CheckCircle className='h-4 w-4' />
                      {t('newsletter.successMessage') ||
                        'Thank you for subscribing to our newsletter!'}
                    </motion.div>
                  )}

                  {/* Error message */}
                  {subscriptionStatus === 'error' && (
                    <motion.div
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      className='flex items-center gap-2 text-red-400 text-sm'
                    >
                      <AlertCircle className='h-4 w-4' />
                      {submissions[subscriptionId]?.error ||
                        t('newsletter.errorMessage') ||
                        'Subscription failed. Please try again.'}
                    </motion.div>
                  )}
                </Form>
              )}
            </Formik>
          </div>

          {/* Social Media Links */}
          <div className='flex items-center gap-6'>
            <span className='text-brown-200 text-sm'>Contacts</span>
            {socialLinks.map((social) => {
              const Icon = social.icon;
              return (
                <motion.a
                  key={social.name}
                  href={social.href}
                  aria-label={social.ariaLabel}
                  className={clsx(
                    'text-brown-200 hover:text-white',
                    'focus:outline-none focus:ring-2 focus:ring-brown-500 rounded',
                    'transition-colors duration-200'
                  )}
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.95 }}
                >
                  <Icon className='h-4 w-4' />
                </motion.a>
              );
            })}
          </div>
        </div>

        {/* Footer Links */}
        <div className='border-t border-brown-700 mt-8 pt-6'>
          <div className='flex flex-col md:flex-row justify-between items-center gap-4'>
            <div className='flex flex-wrap gap-6'>
              {footerLinks.company.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  className={clsx(
                    'text-sm text-brown-200 hover:text-white transition-colors duration-200',
                    'focus:outline-none focus:ring-2 focus:ring-brown-500 rounded'
                  )}
                >
                  {link.name}
                </a>
              ))}
            </div>

            <p className='text-sm text-brown-200'>
              © 2024. All rights reserved.
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
