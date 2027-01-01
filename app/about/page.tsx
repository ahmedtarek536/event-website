import React from "react";
import Image from "next/image";
import Link from "next/link";
import type { Metadata } from "next";
import { ArrowRight, Compass, Eye, Target, ShieldCheck } from "lucide-react";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { HOW_WE_WORK_STEPS } from "@/lib/data/site";

export const metadata: Metadata = {
  title: "About Us",
  description:
    "Learn about NCC Global Events—our vision, mission, and disciplined approach to event planning, coordination, and management across Egypt.",
};

export default function AboutPage() {
  return (
    <div className="bg-white min-h-screen">
      {/* Header */}
      <section className="bg-navy-dark py-20 text-white sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <span className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-slate-200">
            <span className="h-1.5 w-1.5 rounded-full bg-crimson" />
            About NCC Global Events
          </span>
          <h1 className="mt-4 max-w-3xl text-3xl font-extrabold tracking-tight text-white sm:text-5xl">
            Structured Excellence in Egyptian Event Management
          </h1>
          <p className="mt-5 max-w-2xl text-base leading-relaxed text-slate-300 sm:text-lg">
            NCC Global Events is an Egypt-based event planning, coordination,
            and production company built on a simple conviction: great events
            are the result of inspired creative direction paired with rigorous
            operational discipline.
          </p>
        </div>
      </section>

      {/* Story + Image */}
      <section className="py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
            <div className="lg:col-span-6 space-y-6">
              <SectionHeading
                eyebrow="Who We Are"
                title="A Trusted Partner From Concept to Applause"
              />
              <p className="text-base leading-relaxed text-slate-600">
                Whether managing a multi-day corporate conference in New Cairo,
                a regional sports championship in Alexandria, a university
                commencement in Mansoura, or a private Nile-side wedding, NCC
                Global Events serves as a single accountable partner.
              </p>
              <p className="text-base leading-relaxed text-slate-600">
                We combine venue intelligence across Egypt with in-house project
                management, technical staging coordination, and bespoke
                hospitality—giving organizations and families complete peace of
                mind.
              </p>
              <div className="pt-2 flex flex-wrap gap-3">
                <Link
                  href="/events"
                  className="inline-flex items-center gap-2 rounded-xl bg-navy px-6 py-3.5 text-sm font-bold text-white transition-colors hover:bg-crimson"
                >
                  <span>Explore Event Packages</span>
                  <ArrowRight className="h-4 w-4" />
                </Link>
                <Link
                  href="/contact"
                  className="inline-flex items-center rounded-xl border border-border-subtle bg-surface px-6 py-3.5 text-sm font-bold text-navy hover:bg-surface-alt"
                >
                  Contact Our Team
                </Link>
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="relative aspect-[16/11] overflow-hidden rounded-3xl border border-border-subtle shadow-xl">
                <Image
                  src="/images/city-cairo.jpg"
                  alt="Cairo skyline overlooking the Nile River"
                  fill
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Vision, Mission, Approach */}
      <section className="bg-surface py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-7 md:grid-cols-3">
            <div className="ui-card p-8">
              <div className="inline-flex h-12 w-12 items-center justify-center rounded-xl bg-crimson-soft text-crimson">
                <Eye className="h-6 w-6" />
              </div>
              <h2 className="mt-5 text-xl font-extrabold text-navy">
                Our Vision
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-slate-600">
                To set the benchmark for trustworthy, modern event management in
                Egypt—known for seamless execution, architectural aesthetics, and
                experiences guests remember long after the final curtain.
              </p>
            </div>

            <div className="ui-card p-8">
              <div className="inline-flex h-12 w-12 items-center justify-center rounded-xl bg-navy text-white">
                <Target className="h-6 w-6" />
              </div>
              <h2 className="mt-5 text-xl font-extrabold text-navy">
                Our Mission
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-slate-600">
                To remove operational complexity for our clients by delivering
                customized, transparent, end-to-end event planning across
                corporate, cultural, athletic, academic, and private milestones.
              </p>
            </div>

            <div className="ui-card p-8">
              <div className="inline-flex h-12 w-12 items-center justify-center rounded-xl bg-crimson-soft text-crimson">
                <ShieldCheck className="h-6 w-6" />
              </div>
              <h2 className="mt-5 text-xl font-extrabold text-navy">
                Our Approach
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-slate-600">
                Every event is assigned a dedicated project lead, a structured
                run-of-show, vetted technical partners, and contingency
                planning so live execution stays calm under pressure.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Process Summary */}
      <section className="bg-white py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="Execution Methodology"
            title="Five Stages to Seamless Delivery"
            align="center"
          />

          <div className="mt-12 grid grid-cols-1 gap-5 md:grid-cols-5">
            {HOW_WE_WORK_STEPS.map((item) => (
              <div
                key={item.step}
                className="rounded-2xl border border-border-subtle bg-surface p-6"
              >
                <span className="inline-flex items-center gap-1.5 text-xs font-extrabold text-crimson">
                  <Compass className="h-3.5 w-3.5" />
                  STEP {item.step}
                </span>
                <h3 className="mt-3 text-base font-extrabold text-navy">
                  {item.title}
                </h3>
                <p className="mt-2 text-xs leading-relaxed text-slate-600">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
