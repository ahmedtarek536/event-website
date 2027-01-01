import React from "react";
import {
  MessageSquarePlus,
  ClipboardList,
  Palette,
  Clapperboard,
  Sparkles,
} from "lucide-react";
import { HOW_WE_WORK_STEPS } from "@/lib/data/site";
import { SectionHeading } from "@/components/ui/SectionHeading";

const STEP_ICONS = [
  MessageSquarePlus,
  ClipboardList,
  Palette,
  Clapperboard,
  Sparkles,
] as const;

export function HowWeWorkSection() {
  return (
    <section id="how-we-work" className="bg-surface py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Our Process"
          title="How We Bring Your Event to Life"
          description="A structured five-stage methodology that keeps budgets transparent, timelines disciplined, and execution calm."
          align="center"
        />

        <div className="relative mt-16">
          {/* Connecting Timeline Line (Desktop) */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute left-10 right-10 top-7 hidden h-0.5 bg-gradient-to-r from-navy/15 via-crimson/30 to-navy/15 lg:block"
          />

          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-5">
            {HOW_WE_WORK_STEPS.map((item, index) => {
              const Icon = STEP_ICONS[index] ?? Sparkles;

              return (
                <div
                  key={item.step}
                  className="group relative flex flex-col rounded-2xl border border-border-subtle bg-white p-6 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-navy/25 hover:shadow-lg"
                >
                  {/* Step Node Row */}
                  <div className="flex items-center justify-between">
                    <div className="relative z-10 inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-navy text-white shadow-sm transition-colors duration-300 group-hover:bg-crimson">
                      <Icon className="h-5 w-5" />
                    </div>
                    <span className="text-xs font-extrabold tracking-widest text-slate-400 group-hover:text-crimson transition-colors">
                      STEP {item.step}
                    </span>
                  </div>

                  <h3 className="mt-6 text-lg font-extrabold text-navy">
                    {item.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-slate-600">
                    {item.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
