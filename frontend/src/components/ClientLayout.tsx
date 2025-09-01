'use client';

import dynamic from 'next/dynamic';

// Dynamic imports to prevent build-time serialization issues
const LocaleProvider = dynamic(() => import('@/components/LocaleProvider'), {
  ssr: false,
});
const Header = dynamic(() => import('@/components/organisms/Header'), {
  ssr: false,
});
const Footer = dynamic(() => import('@/components/organisms/Footer'), {
  ssr: false,
});
const SearchOverlay = dynamic(
  () => import('@/components/organisms/SearchOverlay'),
  { ssr: false }
);

interface ClientLayoutProps {
  children: React.ReactNode;
}

export default function ClientLayout({ children }: ClientLayoutProps) {
  return (
    <LocaleProvider>
      <Header />
      <main className='pt-16 lg:pt-20'>{children}</main>
      <Footer />
      <SearchOverlay />
    </LocaleProvider>
  );
}
