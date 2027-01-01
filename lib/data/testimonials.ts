import { Testimonial, WeddingService } from "@/lib/types/events";

export const TESTIMONIALS: Testimonial[] = [
  {
    id: "test-1",
    customerName: "Tarek El-Masry",
    roleOrContext: "Regional Marketing Director (Placeholder Review)",
    review:
      "NCC Global Events managed our annual Cairo leadership summit for over 600 delegates. From stage production to VIP protocol, their team operated with remarkable calm and precision.",
    eventCategory: "Corporate Events",
    city: "Cairo",
    rating: 5,
    avatarInitials: "TM",
  },
  {
    id: "test-2",
    customerName: "Nourhan & Karim Hassan",
    roleOrContext: "Wedding Clients (Placeholder Review)",
    review:
      "We wanted a Nile-side wedding that felt timeless and effortless. NCC handled every vendor, floral installation, and timeline cue so we could truly be present with our families.",
    eventCategory: "Weddings & Engagements",
    city: "Cairo",
    rating: 5,
    avatarInitials: "NK",
  },
  {
    id: "test-3",
    customerName: "Dr. Hany Abdelrahman",
    roleOrContext: "Faculty Commencement Committee (Placeholder Review)",
    review:
      "Organizing a graduation ceremony for 1,100 attendees in Mansoura seemed daunting until NCC stepped in. The staging, lighting, and crowd flow exceeded every expectation.",
    eventCategory: "University & Graduation Events",
    city: "Mansoura",
    rating: 5,
    avatarInitials: "HA",
  },
  {
    id: "test-4",
    customerName: "Salma El-Sherif",
    roleOrContext: "Sports Club Operations Lead (Placeholder Review)",
    review:
      "Our Alexandria championship ran like clockwork. Sponsor branding, athlete check-in, and the closing podium ceremony were delivered on schedule and with genuine polish.",
    eventCategory: "Sports Events",
    city: "Alexandria",
    rating: 5,
    avatarInitials: "SE",
  },
];

export const WEDDING_SERVICES: WeddingService[] = [
  {
    id: "ws-planning",
    title: "Wedding Planning",
    description:
      "Complete timeline architecture, budget stewardship, and dedicated bridal consultation from engagement to farewell.",
    iconName: "CalendarHeart",
    coverImage: "/images/wedding-luxury.jpg",
  },
  {
    id: "ws-venue",
    title: "Venue Selection",
    description:
      "Curated access to Cairo Nile ballrooms, historic palaces, Giza garden estates, and Red Sea beachfront resorts.",
    iconName: "MapPin",
    coverImage: "/images/city-redsea.jpg",
  },
  {
    id: "ws-decoration",
    title: "Wedding Decoration",
    description:
      "Bespoke floral installations, candlelit tablescapes, luxury linens, and cohesive color direction.",
    iconName: "Flower2",
    coverImage: "/images/wedding-decor.jpg",
  },
  {
    id: "ws-stage",
    title: "Stage Design",
    description:
      "Architectural kosha and reception stages crafted with custom carpentry, acrylics, florals, and warm lighting.",
    iconName: "Sparkles",
    coverImage: "/images/wedding-aisle.jpg",
  },
  {
    id: "ws-photo",
    title: "Photography & Videography",
    description:
      "Editorial wedding photography, cinematic highlight films, and discreet multi-camera ceremony coverage.",
    iconName: "Camera",
    coverImage: "/images/wedding-photo.jpg",
  },
  {
    id: "ws-entertainment",
    title: "Entertainment & Music",
    description:
      "Traditional zaffa processions, live orchestras, headline performers, and curated DJ sets with concert-grade audio.",
    iconName: "Music",
    coverImage: "/images/hero-bg.jpg",
  },
  {
    id: "ws-catering",
    title: "Catering",
    description:
      "Five-star plated banquets, live culinary stations, and custom multi-tier wedding cakes tailored to your menu.",
    iconName: "UtensilsCrossed",
    coverImage: "/images/cat-private.jpg",
  },
  {
    id: "ws-guests",
    title: "Guest Management",
    description:
      "Digital and print RSVP tracking, VIP family seating plans, hospitality desks, and destination hotel blocks.",
    iconName: "/images/wedding-stage.jpg",
    coverImage: "/images/wedding-stage.jpg",
  },
  {
    id: "ws-coordination",
    title: "Wedding Coordination",
    description:
      "Full on-site wedding day directors managing vendor arrivals, soundchecks, and every ceremonial cue.",
    iconName: "ClipboardCheck",
    coverImage: "/images/cat-cultural.jpg",
  },
];
