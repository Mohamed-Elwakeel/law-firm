'use client';

import React, { useEffect, useCallback, useMemo } from 'react';
import { createPortal } from 'react-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { useTranslations } from 'next-intl';
import { Search, X, Clock, TrendingUp, ArrowRight } from 'lucide-react';
import Fuse from 'fuse.js';
import { useAppSelector, useAppDispatch } from '@/store/hooks';
import {
  closeSearch,
  setQuery,
  searchStart,
  searchSuccess,
  searchFailure,
  addRecentSearch,
  clearRecentSearches,
  navigateUp,
  navigateDown,
  SearchResult,
} from '@/store/slices/searchSlice';
import { getServicesFallback } from '@/lib/servicesData';
import Link from 'next/link';

// Mock data for demonstration - in a real app, this would come from your CMS
const getMockSearchData = (locale: string): SearchResult[] => {
  const services = getServicesFallback(locale);

  return [
    // Services
    ...services.map((service) => ({
      id: service.id,
      title: service.title,
      description: `Comprehensive ${service.title.toLowerCase()} services for your legal needs`,
      url: service.href,
      category: 'services' as const,
    })),
    // Team (mock data)
    {
      id: 'team-1',
      title: 'Ahmed Al-Rashid',
      description: 'Senior Partner specializing in Corporate Law',
      url: '/team/ahmed-al-rashid',
      category: 'team',
    },
    {
      id: 'team-2',
      title: 'Sarah Mohammed',
      description: 'Associate Partner in Litigation and Dispute Resolution',
      url: '/team/sarah-mohammed',
      category: 'team',
    },
    // Blog (mock data)
    {
      id: 'blog-1',
      title: 'New Corporate Governance Regulations in Saudi Arabia',
      description:
        'Understanding the latest changes in corporate governance requirements',
      url: '/blog/corporate-governance-regulations',
      category: 'blog',
    },
    {
      id: 'blog-2',
      title: 'Guide to Commercial Litigation Process',
      description: 'A comprehensive guide to navigating commercial disputes',
      url: '/blog/commercial-litigation-guide',
      category: 'blog',
    },
    // Pages (mock data)
    {
      id: 'page-1',
      title: "About Za'fran Law",
      description:
        'Learn about our history, mission, and commitment to excellence',
      url: '/about',
      category: 'pages',
    },
    {
      id: 'page-2',
      title: 'Contact Us',
      description: 'Get in touch with our legal experts for consultation',
      url: '/contact',
      category: 'pages',
    },
  ];
};

// Search configuration for Fuse.js
const fuseOptions = {
  keys: [
    { name: 'title', weight: 0.7 },
    { name: 'description', weight: 0.3 },
  ],
  threshold: 0.3,
  includeMatches: true,
  includeScore: true,
};

const SearchOverlay: React.FC = () => {
  // Always call hooks at the top level - BEFORE any conditional returns
  const t = useTranslations('header');
  const dispatch = useAppDispatch();
  const { currentLocale } = useAppSelector((state) => state.language);
  const {
    isOpen,
    query,
    results,
    loading,
    recentSearches,
    popularSearches,
    selectedIndex,
  } = useAppSelector((state) => state.search);

  // Memoized search data and Fuse instance
  const searchData = useMemo(
    () => getMockSearchData(currentLocale),
    [currentLocale]
  );
  const fuse = useMemo(() => new Fuse(searchData, fuseOptions), [searchData]);

  // Group results by category
  const groupedResults = useMemo(() => {
    const groups = {
      services: results.filter((r) => r.category === 'services'),
      team: results.filter((r) => r.category === 'team'),
      blog: results.filter((r) => r.category === 'blog'),
      pages: results.filter((r) => r.category === 'pages'),
    };
    return groups;
  }, [results]);

  // Perform search
  const performSearch = useCallback(
    async (searchQuery: string) => {
      if (!searchQuery.trim()) {
        dispatch(searchSuccess([]));
        return;
      }

      dispatch(searchStart());

      try {
        // Simulate API delay
        await new Promise((resolve) => setTimeout(resolve, 100));

        const fuseResults = fuse.search(searchQuery);
        const results: SearchResult[] = fuseResults.map(
          (result) => result.item
        );

        dispatch(searchSuccess(results));
      } catch {
        dispatch(searchFailure('Search failed. Please try again.'));
      }
    },
    [fuse, dispatch]
  );

  // Effect for debounced search
  useEffect(() => {
    if (query) {
      performSearch(query);
    } else {
      dispatch(searchSuccess([]));
    }
  }, [query, performSearch, dispatch]);

  // Handle keyboard navigation
  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      switch (e.key) {
        case 'Escape':
          e.preventDefault();
          dispatch(closeSearch());
          break;
        case 'ArrowUp':
          e.preventDefault();
          dispatch(navigateUp());
          break;
        case 'ArrowDown':
          e.preventDefault();
          dispatch(navigateDown());
          break;
        case 'Enter':
          e.preventDefault();
          if (selectedIndex >= 0 && results[selectedIndex]) {
            const selectedResult = results[selectedIndex];
            dispatch(addRecentSearch(query));
            dispatch(closeSearch());
            // Navigate to result
            window.location.href = selectedResult.url;
          } else if (query.trim()) {
            dispatch(addRecentSearch(query));
          }
          break;
      }
    };

    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, selectedIndex, results, query, dispatch]);

  // Don't render search overlay during build time to prevent serialization issues
  if (typeof window === 'undefined') {
    return null;
  }

  // Handle input change
  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    dispatch(setQuery(e.target.value));
  };

  // Handle backdrop click
  const handleBackdropClick = (e: React.MouseEvent) => {
    if (e.target === e.currentTarget) {
      dispatch(closeSearch());
    }
  };

  // Handle recent/popular search click
  const handleSuggestionClick = (suggestion: string) => {
    dispatch(setQuery(suggestion));
    dispatch(addRecentSearch(suggestion));
  };

  // Handle result click
  const handleResultClick = (result: SearchResult) => {
    dispatch(addRecentSearch(query || result.title));
    dispatch(closeSearch());
  };

  // Highlight matching text
  const highlightMatch = (text: string, query: string) => {
    if (!query.trim()) return text;

    const regex = new RegExp(
      `(${query.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')})`,
      'gi'
    );
    const parts = text.split(regex);

    return parts.map((part, index) =>
      regex.test(part) ? (
        <mark key={index} className='bg-yellow-200 text-gray-900'>
          {part}
        </mark>
      ) : (
        part
      )
    );
  };

  // Render category section
  const renderCategorySection = (
    category: keyof typeof groupedResults,
    title: string,
    items: SearchResult[]
  ) => {
    if (items.length === 0) return null;

    return (
      <div className='mb-6'>
        <h3 className='text-sm font-semibold text-gray-500 uppercase tracking-wider mb-3 px-6'>
          {title}
        </h3>
        <div className='space-y-1'>
          {items.map((item) => {
            const globalIndex = results.indexOf(item);
            const isSelected = selectedIndex === globalIndex;

            return (
              <Link
                key={item.id}
                href={item.url}
                onClick={() => handleResultClick(item)}
                className={`block px-6 py-3 hover:bg-gray-50 transition-colors ${
                  isSelected ? 'bg-brown-50 border-r-2 border-brown-600' : ''
                }`}
              >
                <div className='flex items-center justify-between'>
                  <div className='flex-1'>
                    <h4 className='font-medium text-gray-900 text-sm'>
                      {highlightMatch(item.title, query)}
                    </h4>
                    <p className='text-xs text-gray-600 mt-1 line-clamp-1'>
                      {highlightMatch(item.description, query)}
                    </p>
                  </div>
                  <ArrowRight className='h-4 w-4 text-gray-400 ml-3 flex-shrink-0' />
                </div>
              </Link>
            );
          })}
        </div>
      </div>
    );
  };

  if (!isOpen) return null;

  return createPortal(
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.2 }}
        className='fixed inset-0 bg-black/50 backdrop-blur-sm z-50'
        onClick={handleBackdropClick}
      >
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -20 }}
          transition={{ duration: 0.3, ease: 'easeOut' }}
          className='bg-white rounded-lg shadow-2xl max-w-2xl w-full mx-auto mt-20'
          onClick={(e) => e.stopPropagation()}
        >
          {/* Search Header */}
          <div className='flex items-center px-6 py-4 border-b border-gray-100'>
            <Search className='h-5 w-5 text-gray-400 mr-3' />
            <input
              type='text'
              value={query}
              onChange={handleInputChange}
              placeholder={t('search.placeholder') || 'Search...'}
              className='flex-1 text-lg text-gray-900 placeholder-gray-400 focus:outline-none'
              autoFocus
            />
            <button
              onClick={() => dispatch(closeSearch())}
              className='ml-3 p-2 text-gray-400 hover:text-gray-600 rounded-lg hover:bg-gray-100'
            >
              <X className='h-5 w-5' />
            </button>
          </div>

          {/* Search Results */}
          <div className='max-h-96 overflow-y-auto'>
            {loading ? (
              <div className='flex items-center justify-center py-12'>
                <div className='animate-spin rounded-full h-8 w-8 border-b-2 border-brown-600'></div>
              </div>
            ) : query && results.length > 0 ? (
              <div className='py-4'>
                {renderCategorySection(
                  'services',
                  'Services',
                  groupedResults.services
                )}
                {renderCategorySection('team', 'Team', groupedResults.team)}
                {renderCategorySection('blog', 'Blog', groupedResults.blog)}
                {renderCategorySection('pages', 'Pages', groupedResults.pages)}
              </div>
            ) : query && results.length === 0 ? (
              <div className='text-center py-12'>
                <Search className='h-12 w-12 text-gray-300 mx-auto mb-4' />
                <p className='text-gray-500 text-lg'>No results found</p>
                <p className='text-gray-400 text-sm'>
                  Try adjusting your search terms
                </p>
              </div>
            ) : (
              // Show recent and popular searches when no query
              <div className='py-4'>
                {recentSearches.length > 0 && (
                  <div className='mb-6'>
                    <div className='flex items-center justify-between px-6 mb-3'>
                      <h3 className='text-sm font-semibold text-gray-500 uppercase tracking-wider'>
                        Recent Searches
                      </h3>
                      <button
                        onClick={() => dispatch(clearRecentSearches())}
                        className='text-xs text-gray-400 hover:text-gray-600'
                      >
                        Clear
                      </button>
                    </div>
                    <div className='space-y-1'>
                      {recentSearches.map((search, index) => (
                        <button
                          key={index}
                          onClick={() => handleSuggestionClick(search)}
                          className='flex items-center w-full px-6 py-2 hover:bg-gray-50 text-left'
                        >
                          <Clock className='h-4 w-4 text-gray-400 mr-3' />
                          <span className='text-gray-700'>{search}</span>
                        </button>
                      ))}
                    </div>
                  </div>
                )}

                {popularSearches.length > 0 && (
                  <div>
                    <h3 className='text-sm font-semibold text-gray-500 uppercase tracking-wider mb-3 px-6'>
                      Popular Searches
                    </h3>
                    <div className='space-y-1'>
                      {popularSearches.map((search, index) => (
                        <button
                          key={index}
                          onClick={() => handleSuggestionClick(search)}
                          className='flex items-center w-full px-6 py-2 hover:bg-gray-50 text-left'
                        >
                          <TrendingUp className='h-4 w-4 text-gray-400 mr-3' />
                          <span className='text-gray-700'>{search}</span>
                        </button>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            )}
          </div>

          {/* Search Footer */}
          <div className='px-6 py-3 border-t border-gray-100 bg-gray-50 text-xs text-gray-500 rounded-b-lg'>
            <div className='flex items-center justify-between'>
              <span>Press ESC to close</span>
              <span>↑↓ to navigate, ↵ to select</span>
            </div>
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>,
    document.body
  );
};

export default SearchOverlay;
