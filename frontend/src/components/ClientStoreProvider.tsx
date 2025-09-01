'use client';

import dynamic from 'next/dynamic';

// Dynamic import to prevent build-time serialization issues
const StoreProvider = dynamic(
  () =>
    import('@/components/StoreProvider').then((mod) => ({
      default: mod.StoreProvider,
    })),
  { ssr: false }
);

interface ClientStoreProviderProps {
  children: React.ReactNode;
}

export default function ClientStoreProvider({
  children,
}: ClientStoreProviderProps) {
  return <StoreProvider>{children}</StoreProvider>;
}
