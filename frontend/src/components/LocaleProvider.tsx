'use client';

import { useLocale } from 'next-intl';
import { useEffect } from 'react';

export default function LocaleProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  // Always call hooks at the top level
  const locale = useLocale();

  useEffect(() => {
    // Only run effects in browser environment
    if (typeof window !== 'undefined') {
      const html = document.documentElement;
      html.lang = locale;
      html.dir = locale === 'ar' ? 'rtl' : 'ltr';
    }
  }, [locale]);

  // Don't render locale provider during build time to prevent serialization issues
  if (typeof window === 'undefined') {
    return <>{children}</>;
  }

  return <>{children}</>;
}
