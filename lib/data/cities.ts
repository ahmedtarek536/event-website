import { City } from "@/lib/types/events";

export const CITIES: City[] = [
  {
    id: "city-cairo",
    slug: "cairo",
    name: "Cairo",
    region: "Greater Cairo",
    description:
      "Nile-front hotels, New Cairo convention centers, and historic palaces for flagship corporate and private events.",
    coverImage: "/images/city-cairo.jpg",
  },
  {
    id: "city-giza",
    slug: "giza",
    name: "Giza",
    region: "Greater Cairo",
    description:
      "Iconic open-air desert venues, luxury compounds, and cultural stages overlooking the Pyramids plateau.",
    coverImage: "/images/city-giza.jpg",
  },
  {
    id: "city-alexandria",
    slug: "alexandria",
    name: "Alexandria",
    region: "Mediterranean Coast",
    description:
      "Mediterranean waterfront venues, Bibliotheca conference halls, and premier sporting clubs.",
    coverImage: "/images/city-alexandria.jpg",
  },
  {
    id: "city-sharm",
    slug: "sharm-el-sheikh",
    name: "Sharm El Sheikh",
    region: "South Sinai",
    description:
      "International congress resorts, Red Sea incentive retreats, and open-air gala amphitheaters.",
    coverImage: "/images/city-redsea.jpg",
  },
  {
    id: "city-hurghada",
    slug: "hurghada",
    name: "Hurghada",
    region: "Red Sea",
    description:
      "Beachfront festival grounds, marina receptions, and large-scale hospitality resort productions.",
    coverImage: "/images/hero-event.jpg",
  },
  {
    id: "city-el-gouna",
    slug: "el-gouna",
    name: "El Gouna",
    region: "Red Sea",
    description:
      "Boutique lagoon weddings, executive retreats, and coastal cultural festivals in an integrated resort town.",
    coverImage: "/images/city-redsea.jpg",
  },
  {
    id: "city-mansoura",
    slug: "mansoura",
    name: "Mansoura",
    region: "Nile Delta",
    description:
      "University graduation celebrations, regional corporate conferences, and Delta social galas.",
    coverImage: "/images/city-cairo.jpg",
  },
  {
    id: "city-new-alamein",
    slug: "new-alamein",
    name: "New Alamein",
    region: "North Coast",
    description:
      "Summer beachfront concerts, luxury brand activations, and North Coast destination weddings.",
    coverImage: "/images/cat-private.jpg",
  },
];

export function getCityBySlug(slug: string): City | undefined {
  return CITIES.find((city) => city.slug === slug);
}
