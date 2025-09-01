/**
 * Build-time utilities for handling API availability and fallbacks
 */

/**
 * Check if we're in a build-time environment (SSG/SSR)
 */
export const isBuildTime = (): boolean => {
  return typeof window === 'undefined';
};

/**
 * Check if the Strapi API is available
 */
export const isStrapiAvailable = (): boolean => {
  return !!process.env.NEXT_PUBLIC_STRAPI_URL;
};

/**
 * Check if we should use fallback data (build time or no API)
 */
export const shouldUseFallbacks = (): boolean => {
  return isBuildTime() && !isStrapiAvailable();
};

/**
 * Safe date serialization for build time
 */
export const safeDate = (
  date: string | undefined,
  fallback?: string
): string => {
  if (!date) {
    return fallback || new Date().toISOString();
  }

  try {
    // Ensure the date is serializable
    const parsed = new Date(date);
    if (isNaN(parsed.getTime())) {
      return fallback || new Date().toISOString();
    }
    return parsed.toISOString();
  } catch {
    return fallback || new Date().toISOString();
  }
};

/**
 * Safe string fallback for build time
 */
export const safeString = (
  value: string | undefined,
  fallback: string = ''
): string => {
  return value || fallback;
};
