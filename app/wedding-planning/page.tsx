import React from "react";
import Image from "next/image";
import Link from "next/link";
import type { Metadata } from "next";
import {
  CalendarHeart,
  MapPin,
  Flower2,
  Sparkles,
  Camera,
  Music,
  UtensilsCrossed,
  Users,
  ClipboardCheck,
  ArrowDown,
} from "lucide-react";
import { WEDDING_SERVICES } from "@/lib/data/testimonials";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { InquiryForm } from "@/components/forms/InquiryForm";

export const metadata: Metadata = {
  title: "Wedding Planning in Egypt",
  description:
    "Full-service luxury wedding planning, venue selection, stage & floral design, catering, entertainment, and wedding-day coordination across Cairo, Giza, Alexandria, and the Red Sea.",
};

const WEDDING_ICON_MAP = {
  CalendarHeart,
  MapPin,
  Flower2,
  Sparkles,
  Camera,
  Music,
  UtensilsCrossed,
  Users,
  ClipboardCheck,
} as const;

export default function WeddingPlanningPage() {
  return (
    <div className="bg-surface min-h-screen">
      {/* Luxury Wedding Hero */}
      <section className="relative overflow-hidden bg-navy-dark py-24 text-white sm:py-32">
        <div className="absolute inset-0">
          <Image
            src="/images/wedding-luxury.jpg"
            alt="Luxury Egyptian wedding reception planned by NCC Global Events"
            fill
            priority
            sizes="100vw"
            className="object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-navy-dark/95 via-navy-dark/80 to-navy-dark/45" />
        </div>

        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <span className="inline-flex items-center gap-2 rounded-full border border-gold/40 bg-gold/15 px-4 py-1.5 text-xs font-bold uppercase tracking-wider text-gold backdrop-blur-md">
              NCC Weddings &amp; Celebrations
            </span>
            <h1 className="mt-5 text-4xl font-extrabold tracking-tight text-white sm:text-5xl lg:text-6xl">
              Your Wedding,{" "}
              <span className="font-serif italic font-semibold text-gold">
                Timelessly Orchestrated
              </span>
            </h1>
            <p className="mt-5 text-base leading-relaxed text-slate-200 sm:text-lg">
              From intimate Nile-side Katb El Ketab ceremonies to grand
              ballroom receptions and Red Sea destination weddings, NCC Global
              Events manages every creative and operational detail with grace.
            </p>
            <div className="mt-8 flex flex-wrap gap-4">
              <a
                href="#wedding-inquiry"
                className="inline-flex items-center gap-2 rounded-xl bg-crimson px-7 py-4 text-sm font-bold text-white shadow-lg transition-all hover:bg-crimson-hover"
              >
                <span>Plan Your Dream Wedding</span>
                <ArrowDown className="h-4 w-4" />
              </a>
              <Link
                href="/events?category=weddings-engagements"
                className="inline-flex items-center rounded-xl border border-white/25 bg-white/10 px-6 py-4 text-sm font-bold text-white backdrop-blur-md transition-colors hover:bg-white/20"
              >
                View Wedding Packages
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 9 Core Wedding Services */}
      <section className="bg-white py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="Complete Wedding Suite"
            title="Every Element Under One Roof"
            description="Choose full-service end-to-end wedding planning or customize individual production, design, and coordination pillars."
            align="center"
          />

          <div className="mt-12 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {WEDDING_SERVICES.map((service) => {
              const Icon =
                WEDDING_ICON_MAP[
                  service.iconName as keyof typeof WEDDING_ICON_MAP
                ] ?? Sparkles;

              return (
                <article
                  key={service.id}
                  className="group overflow-hidden rounded-2xl border border-border-subtle bg-surface transition-all duration-300 hover:-translate-y-0.5 hover:bg-white hover:shadow-md"
                >
                  <div className="relative aspect-[16/9] w-full overflow-hidden bg-navy-dark">
                    <Image
                      src={service.coverImage}
                      alt={service.title}
                      fill
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                      className="object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                  </div>

                  <div className="p-5">
                    <div className="flex items-center gap-2.5">
                      <Icon className="h-4 w-4 shrink-0 text-crimson" />
                      <h3 className="text-base font-extrabold text-navy">
                        {service.title}
                      </h3>
                    </div>
                    <p className="mt-2 text-xs leading-relaxed text-slate-600 line-clamp-2">
                      {service.description}
                    </p>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* Wedding Inquiry Section */}
      <section id="wedding-inquiry" className="bg-surface py-20 sm:py-24">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <div className="mb-10 text-center">
            <span className="inline-block rounded-full bg-crimson-soft px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-crimson">
              Private Consultation
            </span>
            <h2 className="mt-3 text-3xl font-extrabold text-navy sm:text-4xl">
              Begin Planning Your Celebration
            </h2>
            <p className="mt-3 text-base text-slate-600">
              Tell us about your preferred city, wedding date, and vision. Our
              wedding directors will prepare a tailored consultation.
            </p>
          </div>

          <InquiryForm
            inquiryType="wedding"
            defaultCategory="Weddings & Engagements"
            heading="Wedding Consultation Request"
            subheading="Add your contact details and any wedding plans you already know."
            submitLabel="Continue with wedding request"
          />
        </div>
      </section>
    </div>
  );
}
