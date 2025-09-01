'use client';

import { Provider } from 'react-redux';
import { store } from '@/store';

interface StoreProviderProps {
  children: React.ReactNode;
}

export function StoreProvider({ children }: StoreProviderProps) {
  // Don't render Redux provider during build time to prevent serialization issues
  if (typeof window === 'undefined') {
    return <>{children}</>;
  }

  return <Provider store={store}>{children}</Provider>;
}
