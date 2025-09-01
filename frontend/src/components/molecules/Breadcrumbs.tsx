'use client';

import { ChevronRight, Home } from 'lucide-react';
import Link from 'next/link';
import { clsx } from 'clsx';
import { useAppSelector } from '@/store/hooks';

interface BreadcrumbItem {
  label: string;
  href: string;
  current?: boolean;
}

interface BreadcrumbsProps {
  items: BreadcrumbItem[];
  className?: string;
}

const Breadcrumbs = ({ items, className }: BreadcrumbsProps) => {
  const { currentLocale } = useAppSelector((state) => state.language);
  const isRTL = currentLocale === 'ar';

  return (
    <nav aria-label="Breadcrumb" className={clsx('flex items-center space-x-2', className)}>
      <ol className="flex items-center space-x-2 text-sm">
        {items.map((item, index) => (
          <li key={item.href} className="flex items-center">
            {/* Separator (not for first item) */}
            {index > 0 && (
              <ChevronRight 
                className={clsx(
                  'h-4 w-4 text-gray-400 mx-2',
                  isRTL && 'rotate-180'
                )} 
              />
            )}
            
            {/* Home icon for first item */}
            {index === 0 && (
              <Home className="h-4 w-4 text-gray-500 mr-2" />
            )}
            
            {/* Link or current page */}
            {item.current ? (
              <span 
                className="text-brown-600 font-medium" 
                aria-current="page"
              >
                {item.label}
              </span>
            ) : (
              <Link
                href={item.href}
                className="text-gray-500 hover:text-brown-600 transition-colors duration-200"
              >
                {item.label}
              </Link>
            )}
          </li>
        ))}
      </ol>
    </nav>
  );
};

export default Breadcrumbs;