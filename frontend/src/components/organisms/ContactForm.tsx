'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { Formik, Form, Field, ErrorMessage } from 'formik';
import * as Yup from 'yup';
import {
  Send,
  CheckCircle,
  AlertCircle,
  User,
  Mail,
  Phone,
  MessageCircle,
} from 'lucide-react';
import { clsx } from 'clsx';
import { FormikHelpers } from 'formik';

interface ContactFormValues {
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  serviceType: string;
  subject: string;
  message: string;
  honeypot: string;
}

interface ContactFormProps {
  serviceType?: string;
  locale: string;
  className?: string;
}

// Validation schema
const getValidationSchema = (locale: string) =>
  Yup.object({
    firstName: Yup.string()
      .min(
        2,
        locale === 'ar'
          ? 'يجب أن يكون الاسم الأول حرفين على الأقل'
          : 'First name must be at least 2 characters'
      )
      .required(
        locale === 'ar' ? 'الاسم الأول مطلوب' : 'First name is required'
      ),
    lastName: Yup.string()
      .min(
        2,
        locale === 'ar'
          ? 'يجب أن يكون الاسم الأخير حرفين على الأقل'
          : 'Last name must be at least 2 characters'
      )
      .required(
        locale === 'ar' ? 'الاسم الأخير مطلوب' : 'Last name is required'
      ),
    email: Yup.string()
      .email(
        locale === 'ar'
          ? 'يرجى إدخال بريد إلكتروني صحيح'
          : 'Please enter a valid email address'
      )
      .required(
        locale === 'ar' ? 'البريد الإلكتروني مطلوب' : 'Email is required'
      ),
    phone: Yup.string()
      .matches(
        /^[\+]?[\s\-\(\)]*([0-9][\s\-\(\)]*){10,14}$/,
        locale === 'ar'
          ? 'يرجى إدخال رقم هاتف صحيح'
          : 'Please enter a valid phone number'
      )
      .required(
        locale === 'ar' ? 'رقم الهاتف مطلوب' : 'Phone number is required'
      ),
    subject: Yup.string()
      .min(
        5,
        locale === 'ar'
          ? 'يجب أن يكون الموضوع 5 أحرف على الأقل'
          : 'Subject must be at least 5 characters'
      )
      .required(locale === 'ar' ? 'الموضوع مطلوب' : 'Subject is required'),
    message: Yup.string()
      .min(
        10,
        locale === 'ar'
          ? 'يجب أن تكون الرسالة 10 أحرف على الأقل'
          : 'Message must be at least 10 characters'
      )
      .required(locale === 'ar' ? 'الرسالة مطلوبة' : 'Message is required'),
    honeypot: Yup.string().max(0, 'Bot detected'),
  });

const ContactForm = ({ serviceType, locale, className }: ContactFormProps) => {
  const [submitStatus, setSubmitStatus] = useState<
    'idle' | 'submitting' | 'success' | 'error'
  >('idle');
  const [errorMessage, setErrorMessage] = useState('');

  const handleSubmit = async (
    values: ContactFormValues,
    { resetForm }: FormikHelpers<ContactFormValues>
  ) => {
    // Honeypot check
    if (values.honeypot) {
      return; // Silent fail for bots
    }

    setSubmitStatus('submitting');
    setErrorMessage('');

    try {
      const response = await fetch(
        `${process.env.NEXT_PUBLIC_STRAPI_URL || 'http://localhost:1337'}/api/contact-forms`,
        {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({
            data: {
              firstName: values.firstName,
              lastName: values.lastName,
              email: values.email,
              phone: values.phone,
              subject: values.subject,
              message: values.message,
              serviceType: values.serviceType,
              locale: locale,
            },
          }),
        }
      );

      if (response.ok) {
        setSubmitStatus('success');
        resetForm();
        setTimeout(() => setSubmitStatus('idle'), 5000);
      } else {
        throw new Error('Failed to submit form');
      }
    } catch (error) {
      console.error('Contact form submission error:', error);
      setSubmitStatus('error');
      setErrorMessage(
        locale === 'ar'
          ? 'فشل في إرسال الرسالة. يرجى المحاولة مرة أخرى.'
          : 'Failed to send message. Please try again.'
      );
    }
  };

  return (
    <div className={clsx('max-w-2xl mx-auto', className)}>
      <Formik
        initialValues={{
          firstName: '',
          lastName: '',
          email: '',
          phone: '',
          serviceType: serviceType || '',
          subject: '',
          message: '',
          honeypot: '',
        }}
        validationSchema={getValidationSchema(locale)}
        onSubmit={handleSubmit}
      >
        {({ isSubmitting, errors, touched }) => (
          <Form className='space-y-6'>
            {/* Name Fields */}
            <div className='grid grid-cols-1 md:grid-cols-2 gap-6'>
              <div>
                <label className='block text-sm font-medium text-gray-700 mb-2'>
                  <User className='inline h-4 w-4 mr-1' />
                  {locale === 'ar' ? 'الاسم الأول' : 'First Name'}
                </label>
                <Field
                  name='firstName'
                  type='text'
                  className={clsx(
                    'w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-brown-500 focus:border-transparent transition-colors duration-200',
                    errors.firstName && touched.firstName
                      ? 'border-red-500'
                      : 'border-gray-300'
                  )}
                  placeholder={
                    locale === 'ar'
                      ? 'أدخل اسمك الأول'
                      : 'Enter your first name'
                  }
                />
                <ErrorMessage
                  name='firstName'
                  component='div'
                  className='text-red-500 text-sm mt-1'
                />
              </div>

              <div>
                <label className='block text-sm font-medium text-gray-700 mb-2'>
                  <User className='inline h-4 w-4 mr-1' />
                  {locale === 'ar' ? 'الاسم الأخير' : 'Last Name'}
                </label>
                <Field
                  name='lastName'
                  type='text'
                  className={clsx(
                    'w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-brown-500 focus:border-transparent transition-colors duration-200',
                    errors.lastName && touched.lastName
                      ? 'border-red-500'
                      : 'border-gray-300'
                  )}
                  placeholder={
                    locale === 'ar'
                      ? 'أدخل اسمك الأخير'
                      : 'Enter your last name'
                  }
                />
                <ErrorMessage
                  name='lastName'
                  component='div'
                  className='text-red-500 text-sm mt-1'
                />
              </div>
            </div>

            {/* Contact Fields */}
            <div className='grid grid-cols-1 md:grid-cols-2 gap-6'>
              <div>
                <label className='block text-sm font-medium text-gray-700 mb-2'>
                  <Mail className='inline h-4 w-4 mr-1' />
                  {locale === 'ar' ? 'البريد الإلكتروني' : 'Email Address'}
                </label>
                <Field
                  name='email'
                  type='email'
                  className={clsx(
                    'w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-brown-500 focus:border-transparent transition-colors duration-200',
                    errors.email && touched.email
                      ? 'border-red-500'
                      : 'border-gray-300'
                  )}
                  placeholder={
                    locale === 'ar'
                      ? 'أدخل بريدك الإلكتروني'
                      : 'Enter your email'
                  }
                />
                <ErrorMessage
                  name='email'
                  component='div'
                  className='text-red-500 text-sm mt-1'
                />
              </div>

              <div>
                <label className='block text-sm font-medium text-gray-700 mb-2'>
                  <Phone className='inline h-4 w-4 mr-1' />
                  {locale === 'ar' ? 'رقم الهاتف' : 'Phone Number'}
                </label>
                <Field
                  name='phone'
                  type='tel'
                  className={clsx(
                    'w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-brown-500 focus:border-transparent transition-colors duration-200',
                    errors.phone && touched.phone
                      ? 'border-red-500'
                      : 'border-gray-300'
                  )}
                  placeholder={
                    locale === 'ar' ? '+966 50 123 4567' : '+966 50 123 4567'
                  }
                />
                <ErrorMessage
                  name='phone'
                  component='div'
                  className='text-red-500 text-sm mt-1'
                />
              </div>
            </div>

            {/* Service Type */}
            <div>
              <label className='block text-sm font-medium text-gray-700 mb-2'>
                {locale === 'ar' ? 'نوع الخدمة' : 'Service Type'}
              </label>
              <Field
                as='select'
                name='serviceType'
                className='w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-brown-500 focus:border-transparent transition-colors duration-200'
              >
                <option value=''>
                  {locale === 'ar' ? 'اختر نوع الخدمة' : 'Select service type'}
                </option>
                <option value='legal-consultation'>
                  {locale === 'ar' ? 'استشارة قانونية' : 'Legal Consultation'}
                </option>
                <option value='corporate-law'>
                  {locale === 'ar' ? 'قانون الشركات' : 'Corporate Law'}
                </option>
                <option value='litigation'>
                  {locale === 'ar' ? 'التقاضي' : 'Litigation'}
                </option>
                <option value='contracts'>
                  {locale === 'ar' ? 'العقود' : 'Contracts'}
                </option>
              </Field>
            </div>

            {/* Subject */}
            <div>
              <label className='block text-sm font-medium text-gray-700 mb-2'>
                {locale === 'ar' ? 'الموضوع' : 'Subject'}
              </label>
              <Field
                name='subject'
                type='text'
                className={clsx(
                  'w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-brown-500 focus:border-transparent transition-colors duration-200',
                  errors.subject && touched.subject
                    ? 'border-red-500'
                    : 'border-gray-300'
                )}
                placeholder={
                  locale === 'ar' ? 'أدخل موضوع رسالتك' : 'Enter your subject'
                }
              />
              <ErrorMessage
                name='subject'
                component='div'
                className='text-red-500 text-sm mt-1'
              />
            </div>

            {/* Message */}
            <div>
              <label className='block text-sm font-medium text-gray-700 mb-2'>
                <MessageCircle className='inline h-4 w-4 mr-1' />
                {locale === 'ar' ? 'الرسالة' : 'Message'}
              </label>
              <Field
                as='textarea'
                name='message'
                rows={5}
                className={clsx(
                  'w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-brown-500 focus:border-transparent transition-colors duration-200 resize-vertical',
                  errors.message && touched.message
                    ? 'border-red-500'
                    : 'border-gray-300'
                )}
                placeholder={
                  locale === 'ar'
                    ? 'اكتب رسالتك هنا...'
                    : 'Write your message here...'
                }
              />
              <ErrorMessage
                name='message'
                component='div'
                className='text-red-500 text-sm mt-1'
              />
            </div>

            {/* Honeypot field - hidden from users */}
            <Field
              name='honeypot'
              type='text'
              tabIndex={-1}
              autoComplete='off'
              className='absolute left-[-9999px] opacity-0 pointer-events-none'
              aria-hidden='true'
            />

            {/* Submit Button */}
            <div>
              <button
                type='submit'
                disabled={isSubmitting || submitStatus === 'submitting'}
                className={clsx(
                  'w-full py-4 px-6 rounded-lg font-medium transition-all duration-200 flex items-center justify-center gap-3',
                  'focus:outline-none focus:ring-2 focus:ring-brown-500 focus:ring-offset-2',
                  submitStatus === 'success'
                    ? 'bg-green-600 text-white'
                    : submitStatus === 'submitting'
                      ? 'bg-brown-400 text-white cursor-not-allowed'
                      : 'bg-brown-600 text-white hover:bg-brown-700 shadow-lg hover:shadow-xl'
                )}
              >
                {submitStatus === 'submitting' ? (
                  <>
                    <div className='animate-spin rounded-full h-5 w-5 border-b-2 border-white'></div>
                    {locale === 'ar' ? 'جاري الإرسال...' : 'Sending...'}
                  </>
                ) : submitStatus === 'success' ? (
                  <>
                    <CheckCircle className='h-5 w-5' />
                    {locale === 'ar'
                      ? 'تم الإرسال بنجاح!'
                      : 'Sent Successfully!'}
                  </>
                ) : (
                  <>
                    <Send className='h-5 w-5' />
                    {locale === 'ar' ? 'إرسال الرسالة' : 'Send Message'}
                  </>
                )}
              </button>
            </div>

            {/* Status Messages */}
            {submitStatus === 'success' && (
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className='flex items-center gap-2 text-green-600 bg-green-50 p-4 rounded-lg'
              >
                <CheckCircle className='h-5 w-5' />
                {locale === 'ar'
                  ? 'شكراً لتواصلك معنا! سنرد عليك في أقرب وقت ممكن.'
                  : "Thank you for contacting us! We'll get back to you as soon as possible."}
              </motion.div>
            )}

            {submitStatus === 'error' && (
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className='flex items-center gap-2 text-red-600 bg-red-50 p-4 rounded-lg'
              >
                <AlertCircle className='h-5 w-5' />
                {errorMessage}
              </motion.div>
            )}
          </Form>
        )}
      </Formik>
    </div>
  );
};

export default ContactForm;
