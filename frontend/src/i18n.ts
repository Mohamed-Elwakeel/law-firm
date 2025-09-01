import { getRequestConfig } from 'next-intl/server';

export default getRequestConfig(async ({ requestLocale }) => {
  // requestLocale can be undefined if the middleware doesn't run
  const locale = (await requestLocale) || 'en';
  
  return {
    locale,
    messages: (await import(`./locales/${locale}/common.json`)).default
  };
});