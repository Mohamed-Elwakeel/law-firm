import { getServices as getServicesFromAPI, ServiceData } from '@/lib/api/services';

export interface Service {
  id: string;
  title: string;
  href: string;
}

// Fallback services data when API is not available
const servicesEn: Service[] = [
  { id: '1', title: 'Legal Consultation', href: '/services/consultation' },
  { id: '2', title: 'Corporate Law', href: '/services/corporate' },
  { id: '3', title: 'Litigation & Defense', href: '/services/litigation' },
  { id: '4', title: 'Commercial Contracts', href: '/services/contracts' }
];

const servicesAr: Service[] = [
  { id: '1', title: 'الاستشارات القانونية', href: '/services/consultation' },
  { id: '2', title: 'قانون الشركات', href: '/services/corporate' },
  { id: '3', title: 'التقاضي والدفاع', href: '/services/litigation' },
  { id: '4', title: 'العقود التجارية', href: '/services/contracts' }
];

// Convert ServiceData to Service format for Header component compatibility
const convertServiceData = (serviceData: ServiceData): Service => ({
  id: serviceData.id.toString(),
  title: serviceData.title,
  href: `/services/${serviceData.slug}`
});

export const getServices = async (locale: string): Promise<Service[]> => {
  try {
    const servicesData = await getServicesFromAPI(locale);
    return servicesData.map(convertServiceData);
  } catch (error) {
    console.error('Error fetching services, using fallback data:', error);
    return locale === 'ar' ? servicesAr : servicesEn;
  }
};

// Synchronous fallback for components that need immediate data
export const getServicesFallback = (locale: string): Service[] => {
  return locale === 'ar' ? servicesAr : servicesEn;
};