/**
 * Strapi API Client
 * Centralized API client for communicating with Strapi CMS
 */

const STRAPI_BASE_URL = process.env.NEXT_PUBLIC_STRAPI_URL || 'http://localhost:1337';
const API_BASE_URL = `${STRAPI_BASE_URL}/api`;

export interface StrapiResponse<T> {
  data: T;
  meta: {
    pagination: {
      page: number;
      pageSize: number;
      pageCount: number;
      total: number;
    };
  };
}

export interface StrapiSingleResponse<T> {
  data: T;
  meta: Record<string, never>;
}

export interface StrapiError {
  error: {
    status: number;
    name: string;
    message: string;
    details?: Record<string, unknown>;
  };
}

class StrapiClient {
  private baseURL: string;

  constructor() {
    this.baseURL = API_BASE_URL;
  }

  /**
   * Generic GET request to Strapi API
   */
  async get<T>(
    endpoint: string, 
    params: Record<string, unknown> = {}
  ): Promise<T> {
    try {
      const url = new URL(`${this.baseURL}${endpoint}`);
      
      // Add query parameters
      Object.entries(params).forEach(([key, value]) => {
        if (value !== undefined && value !== null) {
          url.searchParams.append(key, String(value));
        }
      });

      const response = await fetch(url.toString(), {
        method: 'GET',
        headers: {
          'Accept': 'application/json',
          'Content-Type': 'application/json',
        },
        next: { revalidate: 300 }, // Revalidate every 5 minutes
      });

      if (!response.ok) {
        const errorData: StrapiError = await response.json();
        throw new Error(
          `Strapi API Error: ${errorData.error?.message || 'Unknown error'}`
        );
      }

      return response.json();
    } catch (error) {
      console.error(`Error fetching ${endpoint}:`, error);
      throw error;
    }
  }

  /**
   * Generic POST request to Strapi API
   */
  async post<T>(
    endpoint: string,
    data: Record<string, unknown>
  ): Promise<T> {
    try {
      const response = await fetch(`${this.baseURL}${endpoint}`, {
        method: 'POST',
        headers: {
          'Accept': 'application/json',
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ data }),
      });

      if (!response.ok) {
        const errorData: StrapiError = await response.json();
        throw new Error(
          `Strapi API Error: ${errorData.error?.message || 'Unknown error'}`
        );
      }

      return response.json();
    } catch (error) {
      console.error(`Error posting to ${endpoint}:`, error);
      throw error;
    }
  }

  /**
   * Get media URL for Strapi uploads
   */
  getMediaURL(url: string | undefined | null): string | null {
    if (!url) return null;
    
    // If it's already a full URL, return as is
    if (url.startsWith('http')) return url;
    
    // Otherwise, prepend Strapi base URL
    return `${STRAPI_BASE_URL}${url}`;
  }

  /**
   * Build populate parameter for nested relations
   */
  buildPopulateParam(fields: string[]): string {
    return fields.join(',');
  }
}

// Export singleton instance
export const strapiClient = new StrapiClient();
export default strapiClient;