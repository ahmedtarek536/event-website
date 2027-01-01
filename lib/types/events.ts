export interface EventCategory {
  id: string;
  slug: string;
  name: string;
  shortDescription: string;
  coverImage: string;
  iconName: string;
  featured?: boolean;
}

export interface City {
  id: string;
  slug: string;
  name: string;
  region: string;
  description: string;
  coverImage: string;
}

export interface EventPackage {
  id: string;
  slug: string;
  title: string;
  shortDescription: string;
  description: string;
  coverImage: string;
  gallery: string[];
  categorySlug: string;
  citySlug: string;
  location: string;
  eventType: string;
  guestCapacity: string;
  services: string[];
  customizationOptions: string[];
  features: string[];
  startingPrice?: number;
  priceCurrency?: "EGP" | "USD";
  priceNote?: string;
  featured: boolean;
  availability: "Available" | "Seasonal" | "Limited Dates";
  createdAt: string;
}

export interface Testimonial {
  id: string;
  customerName: string;
  roleOrContext: string;
  review: string;
  eventCategory: string;
  city: string;
  rating: number;
  avatarInitials: string;
}

export interface WeddingService {
  id: string;
  title: string;
  description: string;
  iconName: string;
  coverImage: string;
}

export type InquiryType = "general" | "package" | "wedding" | "custom";

export interface InquiryPayload {
  inquiryType: InquiryType;
  fullName: string;
  email: string;
  phone: string;
  companyOrOrganization?: string;
  eventCategory?: string;
  preferredCity?: string;
  eventDate?: string;
  estimatedGuests?: string;
  budgetRange?: string;
  packageSlug?: string;
  packageTitle?: string;
  requiredServices?: string[];
  message: string;
}
