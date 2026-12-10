import agencyData from '../data/agency.json';
import type {
  AboutPillar,
  AgencyStat,
  ServiceOption,
  TestimonialItem,
} from '../types/rental.types';

export interface HeroContent {
  badge: string;
  title: string;
  subtitle: string;
  stats: AgencyStat[];
}

export interface AboutContent {
  eyebrow: string;
  title: string;
  paragraphs: string[];
  pillars: AboutPillar[];
}

/**
 * Servicio dedicado a la información institucional y catálogo de servicios de la agencia.
 */
export const agencyService = {
  getHeroContent(): HeroContent {
    return agencyData.hero as HeroContent;
  },

  getAboutContent(): AboutContent {
    return agencyData.about as AboutContent;
  },

  getServices(): ServiceOption[] {
    return agencyData.services as ServiceOption[];
  },

  getServiceById(id: string): ServiceOption {
    const services = this.getServices();
    return services.find((service) => service.id === id) ?? services[0];
  },

  getTestimonials(): TestimonialItem[] {
    return agencyData.testimonials as TestimonialItem[];
  },
};
