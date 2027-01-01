export const SITE_CONFIG = {
  name: "NCC Global Events",
  shortName: "NCC",
  tagline: "Premier Event Planning & Management in Egypt",
  description:
    "NCC Global Events is a full-service event planning, coordination, and management company in Egypt—delivering corporate summits, weddings, festivals, sports tournaments, and bespoke celebrations.",
  url: "https://nccglobalevents.example.com",
  contact: {
    phone: "+20 100 000 0000",
    phoneDisplay: "+20 100 000 0000 (Placeholder)",
    email: "hello@nccglobalevents.example.com",
    whatsappNumber: "201000000000",
    address: "New Cairo & Zamalek Offices, Cairo, Egypt (Placeholder)",
    workingHours: "Sunday – Thursday: 9:30 AM – 6:30 PM EET",
  },
  social: {
    instagram: "https://instagram.com",
    facebook: "https://facebook.com",
    linkedin: "https://linkedin.com",
    youtube: "https://youtube.com",
  },
} as const;

export function buildWhatsAppUrl(customMessage?: string): string {
  const defaultMessage =
    "Hello NCC Global Events, I would like to inquire about planning an event.";
  const text = encodeURIComponent(customMessage || defaultMessage);
  return `https://wa.me/${SITE_CONFIG.contact.whatsappNumber}?text=${text}`;
}

export const NAV_LINKS = [
  { label: "Home", href: "/" },
  { label: "Events / Services", href: "/events" },
  { label: "Wedding Planning", href: "/wedding-planning" },
  { label: "About Us", href: "/about" },
  { label: "Contact Us", href: "/contact" },
] as const;

export const HOW_WE_WORK_STEPS = [
  {
    step: "01",
    title: "Tell Us Your Idea",
    description:
      "Share your event concept, preferred Egyptian city, guest count, and key objectives through our inquiry builder.",
  },
  {
    step: "02",
    title: "Planning & Consultation",
    description:
      "Our event specialists review your requirements, recommend venues and concepts, and prepare a tailored proposal.",
  },
  {
    step: "03",
    title: "Design & Organization",
    description:
      "We coordinate production, staging, vendors, branding, hospitality, and timelines down to the finest detail.",
  },
  {
    step: "04",
    title: "Event Execution",
    description:
      "Our on-site operations team manages logistics, technical cues, and guest flow so everything runs seamlessly.",
  },
  {
    step: "05",
    title: "Memorable Experience",
    description:
      "You and your guests enjoy an unforgettable occasion while NCC handles every behind-the-scenes responsibility.",
  },
] as const;

export const WHY_CHOOSE_ITEMS = [
  {
    title: "Professional Event Management",
    description:
      "Structured project governance, clear run-of-show timelines, and experienced on-site directors for every scale of event.",
    iconName: "ShieldCheck",
  },
  {
    title: "Customized Event Solutions",
    description:
      "Every package is tailored to your audience, brand identity, venue constraints, and budget—never a rigid template.",
    iconName: "Sliders",
  },
  {
    title: "Attention to Detail",
    description:
      "From VIP protocol and stage acoustics to table styling and guest registration, nothing is left to chance.",
    iconName: "Sparkles",
  },
  {
    title: "Creative Event Concepts",
    description:
      "Distinctive visual direction, thematic staging, and immersive guest journeys crafted to leave a lasting impression.",
    iconName: "Compass",
  },
  {
    title: "Reliable Coordination",
    description:
      "Vetted production partners, technical crews, and venue relationships across Cairo, Alexandria, and the Red Sea.",
    iconName: "Handshake",
  },
  {
    title: "Complete End-to-End Management",
    description:
      "One dedicated point of contact covering concept, sourcing, logistics, production, and live event execution.",
    iconName: "Layers",
  },
] as const;

export const CUSTOM_EVENT_SERVICES = [
  "Full Event Planning & Management",
  "Venue Scouting & Booking",
  "Stage Design & AV Production",
  "Lighting & Sound Engineering",
  "Event Branding & Signage",
  "Catering & Hospitality",
  "Photography & Videography",
  "Entertainment & Live Talent",
  "Guest Registration & VIP Protocol",
  "Security & Crowd Logistics",
] as const;

export const BUDGET_RANGES = [
  "Under 150,000 EGP",
  "150,000 – 400,000 EGP",
  "400,000 – 1,000,000 EGP",
  "1,000,000+ EGP",
  "To Be Discussed / Custom Quote",
] as const;
