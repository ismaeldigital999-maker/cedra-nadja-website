export type Language = 'en' | 'fr' | 'ar';

export type ServiceId = 'store' | 'presentation' | 'wedding' | 'registration' | 'custom';

export type CurrencyCode = 'DZD' | 'EUR' | 'USD';

export type PageKind = 'home' | 'services' | 'service-detail' | 'portfolio' | 'project-detail' | 'order' | 'contact';

export interface RouteState {
  lang: Language;
  page: PageKind;
  slug?: string;
}

export interface LocalizedText {
  en: string;
  fr: string;
  ar: string;
}

export interface ServiceItem {
  id: ServiceId;
  slug: string;
  image: string;
  title: LocalizedText;
  shortLine: LocalizedText;
  description: LocalizedText;
  included: {
    en: string[];
    fr: string[];
    ar: string[];
  };
  imageAlt: LocalizedText;
}

export interface PortfolioProject {
  id: string;
  slug: string;
  serviceId: ServiceId;
  image: string;
  title: LocalizedText;
  shortDesc: LocalizedText;
  overview: LocalizedText;
  creativeDirection: LocalizedText;
  highlights: {
    en: string[];
    fr: string[];
    ar: string[];
  };
  paletteUsed: string[];
  imageAlt: LocalizedText;
}

export interface ColorSwatchOption {
  id: string;
  hex: string;
  label: LocalizedText;
}

export interface DesignStyleOption {
  id: string;
  label: LocalizedText;
}

export interface OrderFormData {
  serviceId: ServiceId | '';
  // Store details
  storeName: string;
  storeProducts: string;
  storeFeatures: string;
  // Presentation details
  presentationTopic: string;
  presentationSubject: string;
  presentationLevel: string;
  presentationSlides: string;
  presentationLanguage: string;
  presentationDeadline: string;
  // Wedding details
  weddingCoupleNames: string;
  weddingDate: string;
  weddingTime: string;
  weddingVenue: string;
  weddingLanguage: string;
  weddingMedia: string;
  // Registration details
  registrationOrg: string;
  registrationAudience: string;
  registrationFields: string;
  registrationExpectedCount: string;
  // Custom details
  customDescription: string;
  // Step 3: Aesthetic & Budget
  selectedColors: string[];
  otherColor: string;
  selectedStyles: string[];
  otherStyle: string;
  budget: string;
  currency: CurrencyCode;
  deliveryDate: string;
  notes: string;
  // Step 4: Client info
  fullName: string;
  country: string;
  whatsappNumber: string;
}

export type ValidationErrors = Partial<Record<keyof OrderFormData | 'form', string>>;
