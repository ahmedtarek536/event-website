import { EventCategory } from "@/lib/types/events";

export const EVENT_CATEGORIES: EventCategory[] = [
  {
    id: "cat-corporate",
    slug: "corporate-events",
    name: "Corporate Events",
    shortDescription:
      "Executive summits, product launches, gala dinners, and company retreats engineered with precision.",
    coverImage: "/images/categories/corporate-stage.webp",
    iconName: "Briefcase",
    featured: true,
  },
  {
    id: "cat-conferences",
    slug: "conferences-exhibitions",
    name: "Conferences & Exhibitions",
    shortDescription:
      "Large-scale conventions, trade expos, keynote stages, and multi-track delegate logistics.",
    coverImage: "/images/categories/conference-expo.webp",
    iconName: "Presentation",
    featured: true,
  },
  {
    id: "cat-weddings",
    slug: "weddings-engagements",
    name: "Weddings & Engagements",
    shortDescription:
      "Bespoke luxury weddings, Nile-side receptions, stage design, and full-day coordination.",
    coverImage: "/images/categories/wedding-pyramids.webp",
    iconName: "Heart",
    featured: true,
  },
  {
    id: "cat-sports",
    slug: "sports-events",
    name: "Sports Events",
    shortDescription:
      "Professional tournaments, marathons, padel championships, and stadium operations.",
    coverImage: "/images/categories/sports.webp",
    iconName: "Trophy",
    featured: true,
  },
  {
    id: "cat-concerts",
    slug: "concerts-entertainment",
    name: "Concerts & Entertainment",
    shortDescription:
      "Live music productions, arena sound and lighting, artist hospitality, and crowd flow.",
    coverImage: "/images/categories/concert.webp",
    iconName: "Music",
    featured: true,
  },
  {
    id: "cat-cultural",
    slug: "cultural-events",
    name: "Cultural Events",
    shortDescription:
      "Heritage galas, museum openings, art exhibitions, and diplomatic cultural showcases.",
    coverImage: "/images/categories/cultural.webp",
    iconName: "Landmark",
    featured: false,
  },
  {
    id: "cat-festivals",
    slug: "festivals",
    name: "Festivals",
    shortDescription:
      "Multi-day coastal and urban festivals with curated zones, stages, and experiential booths.",
    coverImage: "/images/categories/festival.webp",
    iconName: "Flame",
    featured: false,
  },
  {
    id: "cat-private",
    slug: "private-events",
    name: "Private Events",
    shortDescription:
      "Milestone birthdays, VIP dinners, anniversaries, and exclusive private estate celebrations.",
    coverImage: "/images/categories/private.webp",
    iconName: "Sparkles",
    featured: false,
  },
  {
    id: "cat-graduation",
    slug: "university-graduation-events",
    name: "University & Graduation Events",
    shortDescription:
      "Memorable commencement ceremonies, senior galas, and student union showcases.",
    coverImage: "/images/categories/graduation-ceremony.webp",
    iconName: "GraduationCap",
    featured: true,
  },
  {
    id: "cat-social",
    slug: "social-gatherings",
    name: "Social Gatherings",
    shortDescription:
      "Community brunches, charity fundraisers, Ramadan suhoors, and seasonal hospitality events.",
    coverImage: "/images/categories/social.webp",
    iconName: "Users",
    featured: false,
  },
];

export function getCategoryBySlug(slug: string): EventCategory | undefined {
  return EVENT_CATEGORIES.find((cat) => cat.slug === slug);
}
