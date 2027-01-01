import React from "react";
import { HeroSection } from "@/components/home/HeroSection";
import { CategoriesSection } from "@/components/home/CategoriesSection";
import { FeaturedPackagesSection } from "@/components/home/FeaturedPackagesSection";
import { CitiesSection } from "@/components/home/CitiesSection";
import { WeddingSpotlightSection } from "@/components/home/WeddingSpotlightSection";
import { CustomizeEventSection } from "@/components/home/CustomizeEventSection";
import { HowWeWorkSection } from "@/components/home/HowWeWorkSection";
import { WhyChooseSection } from "@/components/home/WhyChooseSection";
import { TestimonialsSection } from "@/components/home/TestimonialsSection";
import { FinalCtaSection } from "@/components/home/FinalCtaSection";

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <CategoriesSection />
      <FeaturedPackagesSection />
      <CitiesSection />
      <WeddingSpotlightSection />
      <CustomizeEventSection />
      <HowWeWorkSection />
      <WhyChooseSection />
      <TestimonialsSection />
      <FinalCtaSection />
    </>
  );
}
