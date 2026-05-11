export interface ServiceInfo {
  name: string;
  phone: string;
  secondaryPhone?: string;
  slug: string;
  description: string;
  longDescription: string;
  features: string[];
  icon: string;
  videoUrl: string;
}

export const SERVICES: Record<string, ServiceInfo> = {
  electrical: {
    name: 'Electrical',
    phone: '+19783077866',
    slug: 'electrical',
    description: 'Expert electrical repairs, installations, and 24/7 emergency services.',
    longDescription: 'Our certified electricians provide top-tier residential and commercial electrical solutions. From panel upgrades to emergency wiring, we ensure your safety and comfort.',
    features: ['24/7 Emergency Service', 'Licensed & Insured', 'Upfront Pricing', 'Panel Upgrades'],
    icon: 'Zap',
    videoUrl: 'https://assets.mixkit.co/videos/preview/mixkit-electrician-checking-a-box-of-fuses-9168-large.mp4'
  },
  hvac: {
    name: 'HVAC',
    phone: '+16624993784',
    slug: 'hvac',
    description: 'Heating, ventilation, and air conditioning maintenance and repair.',
    longDescription: 'Stay comfortable year-round with our expert HVAC services. We specialize in AC repair, furnace maintenance, and full system installations.',
    features: ['AC Installation', 'Furnace Repair', 'Duct Cleaning', 'Energy Audits'],
    icon: 'Wind',
    videoUrl: 'https://assets.mixkit.co/videos/preview/mixkit-man-working-on-an-air-conditioning-unit-4456-large.mp4'
  },
  locksmith: {
    name: 'Locksmith',
    phone: '+16414068976',
    secondaryPhone: '+16185911817',
    slug: 'locksmith',
    description: 'Professional lockout assistance and security system installations.',
    longDescription: 'Fast and reliable locksmith services for your home, office, or vehicle. We prioritize urgent lockouts and high-security upgrades.',
    features: ['Emergency Lockout', 'Rekeying Service', 'Smart Lock Install', 'Car Key Replacement'],
    icon: 'Key',
    videoUrl: 'https://assets.mixkit.co/videos/preview/mixkit-hands-repairing-a-door-lock-4404-large.mp4'
  },
  plumbing: {
    name: 'Plumbing',
    phone: '+16626415061',
    slug: 'plumbing',
    description: 'Full-service plumbing including leak repairs and drain cleaning.',
    longDescription: 'Reliable plumbing solutions for every household. We handle everything from leaky faucets to complex sewer line replacements.',
    features: ['Leak Detection', 'Drain Cleaning', 'Water Heater Repair', 'Toilet Installation'],
    icon: 'Droplets',
    videoUrl: 'https://assets.mixkit.co/videos/preview/mixkit-plumber-working-on-a-sink-4458-large.mp4'
  }
};
