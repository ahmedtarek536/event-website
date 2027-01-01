import { EventPackage } from "@/lib/types/events";
import { ADDITIONAL_EVENT_PACKAGES } from "@/lib/data/additional-packages";

export const EVENT_PACKAGES: EventPackage[] = [
  {
    id: "pkg-cairo-corporate-conference",
    slug: "executive-corporate-conference-cairo",
    title: "Executive Corporate Conference in Cairo",
    shortDescription:
      "Turnkey 300-to-1,000 delegate summit with keynote staging, bilingual registration, and VIP hospitality.",
    description:
      "Designed for multinational corporations, industry leaders, and regional institutions hosting flagship conferences in Cairo. NCC Global Events handles venue contracting, LED stage architecture, simultaneous interpretation, delegate badging, and executive networking lounges.",
    coverImage: "/images/hero-event.jpg",
    gallery: [
      "/images/hero-event.jpg",
      "/images/hero-event.jpg",
      "/images/city-cairo.jpg",
    ],
    categorySlug: "conferences-exhibitions",
    citySlug: "cairo",
    location: "New Cairo / Nile-Front Convention Hotels",
    eventType: "Corporate Summit & Conference",
    guestCapacity: "250 – 1,200 Delegates",
    services: [
      "Venue scouting, floorplan zoning & contract management",
      "Custom LED main stage, podium & dual-screen projection",
      "Digital QR delegate registration & VIP check-in desks",
      "Simultaneous translation booths & press media corner",
      "Gourmet coffee breaks, executive lunch & gala dinner",
      "Full on-site show calling & technical production crew",
    ],
    customizationOptions: [
      "Breakout workshop rooms & exhibition sponsor booths",
      "Live broadcast streaming & post-event highlight reel",
      "Airport VIP transfers & hotel room block coordination",
      "Branded delegate welcome kits & digital event app",
    ],
    features: [
      "Dedicated Project Director",
      "4K LED Wall & Line-Array Audio",
      "VIP Speaker Green Room",
      "Bilingual Hostess Team",
    ],
    startingPrice: 450000,
    priceCurrency: "EGP",
    priceNote: "Indicative starting investment; tailored to venue & delegate count",
    featured: true,
    availability: "Available",
    createdAt: "2026-11-10",
  },
  {
    id: "pkg-alexandria-sports-tournament",
    slug: "championship-sports-tournament-alexandria",
    title: "Sports Tournament in Alexandria",
    shortDescription:
      "End-to-end athletic tournament production with court/pitch branding, referee logistics, and award ceremony.",
    description:
      "Built for corporate leagues, federation qualifiers, padel championships, and youth sports festivals in Alexandria. We coordinate venue compliance, player check-in, digital scoreboards, medical standby, spectator zones, and a broadcast-ready trophy ceremony.",
    coverImage: "/images/cat-sports.jpg",
    gallery: [
      "/images/cat-sports.jpg",
      "/images/city-alexandria.jpg",
      "/images/hero-event.jpg",
    ],
    categorySlug: "sports-events",
    citySlug: "alexandria",
    location: "Premier Sporting Clubs & Coastal Arenas, Alexandria",
    eventType: "Competitive Sports Tournament",
    guestCapacity: "200 – 2,500 Athletes & Spectators",
    services: [
      "Multi-court / pitch scheduling & tournament bracket management",
      "Perimeter LED/banner branding, archways & sponsor activations",
      "Player registration, kit distribution & hydration stations",
      "On-site ambulance, medical team & crowd safety stewards",
      "Custom podium, trophies, medals & closing ceremony",
    ],
    customizationOptions: [
      "Live match commentary & DJ entertainment zones",
      "Food truck village & family fan zone",
      "Drone & multi-camera action photography",
      "Team hospitality & coastal hotel accommodation",
    ],
    features: [
      "Turnkey Bracket Ops",
      "Sponsor Activation Zones",
      "Medical & Safety Standby",
      "Podium & Awards Production",
    ],
    startingPrice: 280000,
    priceCurrency: "EGP",
    priceNote: "Scalable for 1-day cups or multi-day championships",
    featured: true,
    availability: "Available",
    createdAt: "2026-11-15",
  },
  {
    id: "pkg-mansoura-graduation",
    slug: "grand-graduation-celebration-mansoura",
    title: "Graduation Celebration in Mansoura",
    shortDescription:
      "Unforgettable university commencement ceremony & evening gala with stage lighting, photography, and live entertainment.",
    description:
      "Crafted for graduating classes, faculties, and student committees in Mansoura and the Nile Delta. NCC transforms auditoriums and open-air clubs into ceremonial stages complete with synchronized sound, red-carpet photo booths, family seating, and celebratory after-parties.",
    coverImage: "/images/hero-event.jpg",
    gallery: [
      "/images/hero-event.jpg",
      "/images/hero-event.jpg",
      "/images/cat-private.jpg",
    ],
    categorySlug: "university-graduation-events",
    citySlug: "mansoura",
    location: "University Halls & Nile-Side Clubs, Mansoura",
    eventType: "Commencement Ceremony & Gala",
    guestCapacity: "300 – 1,500 Graduates & Guests",
    services: [
      "Ceremonial stage design, truss lighting & crystal-clear PA system",
      "Processional cueing, stage photography & individual portrait backdrops",
      "Graduate seating, family VIP sections & ushering team",
      "Live MC, DJ set & celebratory pyrotechnic/confetti finale",
      "4K highlight film & digital photo gallery delivery",
    ],
    customizationOptions: [
      "Custom graduation stoles, yearbooks & keepsake boxes",
      "Live guest singer or percussion show",
      "Buffet dinner or gourmet dessert reception",
      "360-degree slow-motion video booth",
    ],
    features: [
      "Full Stage & Truss Rig",
      "Individual Portrait Coverage",
      "Confetti & Lighting Finale",
      "Dedicated Ushering Crew",
    ],
    startingPrice: 185000,
    priceCurrency: "EGP",
    priceNote: "Flexible per-graduate or group committee pricing",
    featured: true,
    availability: "Seasonal",
    createdAt: "2026-11-20",
  },
  {
    id: "pkg-giza-music-festival",
    slug: "open-air-music-festival-giza",
    title: "Music Festival in Giza",
    shortDescription:
      "High-impact open-air concert production featuring concert-grade audio, kinetic lighting, and VIP hospitality decks.",
    description:
      "Set against the dramatic backdrop of Giza, this full-scale festival package is built for promoters, cultural foundations, and youth lifestyle brands. NCC manages technical riders, stage rigging, artist green rooms, ticketing gates, F&B villages, and crowd safety.",
    coverImage: "/images/hero-event.jpg",
    gallery: [
      "/images/hero-event.jpg",
      "/images/cat-private.jpg",
      "/images/hero-event.jpg",
    ],
    categorySlug: "concerts-entertainment",
    citySlug: "giza",
    location: "Giza Plateau Periphery & Open-Air Venues",
    eventType: "Live Music & Entertainment Festival",
    guestCapacity: "1,000 – 5,000 Attendees",
    services: [
      "Main concert stage, line-array audio & timecoded lighting rig",
      "Artist hospitality, backstage security & soundcheck scheduling",
      "Entry gate scanning, wristbanding & crowd flow barriers",
      "Curated food & beverage vendor village coordination",
      "Elevated VIP & sponsor viewing decks with table service",
    ],
    customizationOptions: [
      "Interactive brand activation pavilions & art installations",
      "Shuttle bus logistics from central Cairo pickup points",
      "Multi-stage lineup (Main Stage + Electronic/Acoustic Lounge)",
      "Live drone coverage & social media content crew",
    ],
    features: [
      "Concert-Grade Audio/Visuals",
      "VIP Viewing Platforms",
      "Gate & Crowd Operations",
      "Backstage Artist Management",
    ],
    startingPrice: 850000,
    priceCurrency: "EGP",
    priceNote: "Custom quote based on artist lineup & production rider",
    featured: true,
    availability: "Available",
    createdAt: "2026-11-25",
  },
  {
    id: "pkg-cairo-private-birthday",
    slug: "luxury-private-birthday-cairo",
    title: "Private Birthday Event in Cairo",
    shortDescription:
      "Intimate Nile-side or villa celebration with bespoke floral styling, curated dining, and live acoustic entertainment.",
    description:
      "Whether celebrating a milestone 30th, 40th, or family gathering in Cairo, NCC crafts warm, stylish private experiences. We take care of venue transformation, custom menu curation, ambient lighting, live musicians, and discreet guest hospitality.",
    coverImage: "/images/cat-private.jpg",
    gallery: [
      "/images/cat-private.jpg",
      "/images/city-cairo.jpg",
      "/images/wedding-luxury.jpg",
    ],
    categorySlug: "private-events",
    citySlug: "cairo",
    location: "Zamalek Terraces, Nile Boats & Private Villas, Cairo",
    eventType: "Milestone Private Celebration",
    guestCapacity: "40 – 250 Guests",
    services: [
      "Custom theme concept, tablescapes & fresh floral styling",
      "Warm ambient string lighting, lounge furniture & cocktail bar",
      "Multi-course plated dinner or curated grazing stations",
      "Live acoustic band, saxophonist, or private DJ setup",
      "Editorial event photography & candid highlight reel",
    ],
    customizationOptions: [
      "Custom monogrammed menus, place cards & welcome signage",
      "Specialty dessert bar & bespoke celebration cake",
      "Valet parking & private guest concierge",
      "Themed photo corner with studio lighting",
    ],
    features: [
      "Bespoke Floral & Table Styling",
      "Curated Chef Catering",
      "Live Entertainment",
      "Discreet On-Site Host",
    ],
    startingPrice: 140000,
    priceCurrency: "EGP",
    priceNote: "Tailored to guest count and venue selection",
    featured: true,
    availability: "Available",
    createdAt: "2026-12-01",
  },
  {
    id: "pkg-cairo-nile-wedding",
    slug: "grand-nile-palace-wedding-cairo",
    title: "Grand Nile Palace Wedding in Cairo",
    shortDescription:
      "All-inclusive luxury wedding planning with architectural floral staging, couture lighting, and full-day coordination.",
    description:
      "Our flagship wedding experience in Cairo pairs timeless elegance with calm, meticulous execution. From your first moodboard to the final farewell, NCC's wedding directors orchestrate venue selection, floral architecture, catering, entertainment, and guest protocol.",
    coverImage: "/images/wedding-luxury.jpg",
    gallery: [
      "/images/wedding-luxury.jpg",
      "/images/cat-private.jpg",
      "/images/city-cairo.jpg",
    ],
    categorySlug: "weddings-engagements",
    citySlug: "cairo",
    location: "Five-Star Nile Ballrooms & Historic Palaces, Cairo",
    eventType: "Luxury Full-Service Wedding",
    guestCapacity: "150 – 600 Guests",
    services: [
      "End-to-end wedding planning, budgeting & timeline architecture",
      "Custom kosha / stage design, chandeliers & floral installations",
      "Fine-dining banquet coordination & welcome reception",
      "Live zaffa, orchestral entrance, DJ & headline entertainment",
      "Dedicated bridal concierge, RSVP desk & guest seating management",
    ],
    customizationOptions: [
      "Katb El Ketab garden ceremony setup prior to reception",
      "Destination guest hotel blocks & Nile felucca welcome evening",
      "Couture invitation suite & wax-sealed stationery",
      "Multi-camera cinema team & same-day edit screening",
    ],
    features: [
      "Dedicated Lead Wedding Planner",
      "Custom Floral Stage Design",
      "Guest RSVP & Seating Desk",
      "Full Production & Lighting",
    ],
    featured: true,
    availability: "Limited Dates",
    createdAt: "2026-12-05",
  },
  {
    id: "pkg-el-gouna-retreat",
    slug: "red-sea-corporate-retreat-el-gouna",
    title: "Red Sea Executive Retreat in El Gouna",
    shortDescription:
      "Multi-day leadership offsite combining strategy sessions, lagoon team-building, and sunset gala dinners.",
    description:
      "Ideal for executive boards, high-performing sales teams, and regional leadership offsites. NCC handles flights, boutique resort buyouts, morning conference rooms, Red Sea yacht excursions, and a refined closing awards dinner.",
    coverImage: "/images/city-redsea.jpg",
    gallery: [
      "/images/city-redsea.jpg",
      "/images/hero-event.jpg",
      "/images/cat-private.jpg",
    ],
    categorySlug: "corporate-events",
    citySlug: "el-gouna",
    location: "Lagoon Resorts & Marina Venues, El Gouna",
    eventType: "Executive Offsite & Incentive",
    guestCapacity: "30 – 200 Executives",
    services: [
      "Resort accommodation, airport transfers & hospitality desk",
      "Boardroom & plenary AV setup for daytime strategy sessions",
      "Curated Red Sea boat charters & desert sunset experiences",
      "Beachfront gala dinner with awards presentation",
      "24/7 on-site trip director & concierge support",
    ],
    customizationOptions: [
      "Executive wellness mornings & padel mini-tournament",
      "Custom branded travel packs & apparel",
      "Guest keynote speaker sourcing",
    ],
    features: [
      "All-Inclusive Travel & Ops",
      "Boutique Lagoon Venues",
      "Curated Team Experiences",
      "Sunset Gala Production",
    ],
    startingPrice: 380000,
    priceCurrency: "EGP",
    priceNote: "Custom multi-day itinerary based on group size",
    featured: false,
    availability: "Available",
    createdAt: "2026-12-08",
  },
  {
    id: "pkg-cairo-cultural-gala",
    slug: "heritage-cultural-exhibition-gala-cairo",
    title: "Cultural Exhibition & Heritage Gala in Cairo",
    shortDescription:
      "Museum-grade exhibition curation, VIP diplomatic protocol, and architectural lighting for cultural institutions.",
    description:
      "Created for foundations, embassies, galleries, and luxury brands launching cultural showcases in Cairo. NCC delivers museum-safe lighting, custom display plinths, VIP protocol reception, and classical live ensemble performances.",
    coverImage: "/images/cat-private.jpg",
    gallery: [
      "/images/cat-private.jpg",
      "/images/hero-event.jpg",
      "/images/city-cairo.jpg",
    ],
    categorySlug: "cultural-events",
    citySlug: "cairo",
    location: "Historic Cairo Venues & Cultural Atriums",
    eventType: "Exhibition Opening & Cultural Gala",
    guestCapacity: "100 – 500 Invited Guests",
    services: [
      "Exhibition spatial layout, display pedestals & bilingual wall text",
      "Architectural uplighting & artwork-safe spotlighting",
      "VIP & diplomatic protocol, red carpet & media press wall",
      "Chamber orchestra or traditional Oud & Qanun ensemble",
      "Seated gala dinner or artisanal canapé reception",
    ],
    customizationOptions: [
      "Bilingual printed exhibition catalogues",
      "Private curator-led preview tours",
      "Documentary short film production",
    ],
    features: [
      "Museum-Grade Lighting",
      "VIP Protocol Team",
      "Custom Display Fabrication",
      "Press & Media Management",
    ],
    featured: false,
    availability: "Available",
    createdAt: "2026-12-10",
  },
  {
    id: "pkg-new-alamein-festival",
    slug: "north-coast-summer-festival-new-alamein",
    title: "North Coast Summer Festival in New Alamein",
    shortDescription:
      "Beachfront brand festival and multi-zone summer activation designed for high-footfall North Coast audiences.",
    description:
      "Capitalize on Egypt's premier summer destination in New Alamein. NCC designs and operates multi-day beachfront festivals featuring pop-up pavilions, sunset DJ stages, sponsor lounges, and seamless coastal logistics.",
    coverImage: "/images/hero-event.jpg",
    gallery: [
      "/images/hero-event.jpg",
      "/images/hero-event.jpg",
      "/images/city-redsea.jpg",
    ],
    categorySlug: "festivals",
    citySlug: "new-alamein",
    location: "New Alamein Waterfront & Beachfront Promenades",
    eventType: "Multi-Day Summer Festival",
    guestCapacity: "500 – 3,000 Daily Visitors",
    services: [
      "Festival masterplan, weather-resilient structures & shade lounges",
      "Main stage audio/visuals & sunset entertainment programming",
      "Exhibitor booths, sponsor activations & retail pop-ups",
      "Hospitality staff, ticketing control & coastal security",
    ],
    customizationOptions: [
      "VIP cabanas & sunset dining deck",
      "Influencer & media hosting program",
      "Nightly headline live acts",
    ],
    features: [
      "Beachfront Masterplanning",
      "Multi-Brand Activation Zones",
      "Sunset Stage Production",
      "Full Coastal Operations",
    ],
    featured: false,
    availability: "Seasonal",
    createdAt: "2026-12-12",
  },
  {
    id: "pkg-sharm-awards-gala",
    slug: "international-awards-gala-sharm-el-sheikh",
    title: "International Awards Gala in Sharm El Sheikh",
    shortDescription:
      "Red-carpet awards night and diplomatic congress banquet in South Sinai's premier resort venues.",
    description:
      "Built for international associations, regional summits, and annual corporate recognition nights in Sharm El Sheikh. Includes red-carpet arrivals, broadcast-grade stage design, live award cueing, and five-star banquet service.",
    coverImage: "/images/city-redsea.jpg",
    gallery: [
      "/images/city-redsea.jpg",
      "/images/hero-event.jpg",
      "/images/hero-event.jpg",
    ],
    categorySlug: "social-gatherings",
    citySlug: "sharm-el-sheikh",
    location: "International Congress Resorts, Sharm El Sheikh",
    eventType: "Gala Dinner & Awards Ceremony",
    guestCapacity: "150 – 800 Guests",
    services: [
      "Red-carpet arrival tunnel, step-and-repeat & press photography",
      "Awards ceremony stage, teleprompters & winner walk-up cues",
      "Three-course gala banquet & VIP table hostesses",
      "Headline cultural performance & after-dinner lounge",
    ],
    customizationOptions: [
      "Custom crystal or brass award trophies",
      "Delegate spouse excursion program",
      "Multilingual MC & simultaneous translation",
    ],
    features: [
      "Red-Carpet Media Wall",
      "Precision Show Calling",
      "Resort Logistics",
      "Five-Star Banquet Ops",
    ],
    startingPrice: 420000,
    priceCurrency: "EGP",
    priceNote: "Custom quote available for 1-night or full-weekend congresses",
    featured: false,
    availability: "Available",
    createdAt: "2026-12-14",
  },
  ...ADDITIONAL_EVENT_PACKAGES,
];

export function getFeaturedPackages(): EventPackage[] {
  return EVENT_PACKAGES.filter((pkg) => pkg.featured);
}

export function getPackageBySlug(slug: string): EventPackage | undefined {
  return EVENT_PACKAGES.find((pkg) => pkg.slug === slug);
}

export function getRelatedPackages(
  currentSlug: string,
  categorySlug: string,
  citySlug: string,
  limit = 3
): EventPackage[] {
  return EVENT_PACKAGES.filter(
    (pkg) =>
      pkg.slug !== currentSlug &&
      (pkg.categorySlug === categorySlug || pkg.citySlug === citySlug)
  ).slice(0, limit);
}

export function getPackageCountByCity(citySlug: string): number {
  return EVENT_PACKAGES.filter((pkg) => pkg.citySlug === citySlug).length;
}

export function getPackageCountByCategory(categorySlug: string): number {
  return EVENT_PACKAGES.filter((pkg) => pkg.categorySlug === categorySlug)
    .length;
}
