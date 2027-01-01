import React from "react";
import {
  ShieldCheck,
  Sliders,
  Sparkles,
  Compass,
  Handshake,
  Layers,
} from "lucide-react";
import { WHY_CHOOSE_ITEMS } from "@/lib/data/site";
import { SectionHeading } from "@/components/ui/SectionHeading";

const ICON_MAP = {
  ShieldCheck,
  Sliders,
  Sparkles,
  Compass,
  Handshake,
  Layers,
} as const;

export function WhyChooseSection() {
  return (
    <section id="why-ncc" className="bg-white py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="The NCC Standard"
          title="Why Choose NCC Global Events?"
          description="Clients partner with NCC for disciplined coordination, creative clarity, and a team that takes ownership of every operational detail."
          align="center"
        />

        <div className="mt-14 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {WHY_CHOOSE_ITEMS.map((item) => {
            const Icon =
              ICON_MAP[item.iconName as keyof typeof ICON_MAP] ?? ShieldCheck;

            return (
              <div
                key={item.title}
                className="rounded-2xl border border-border-subtle bg-surface p-7 transition-all duration-300 hover:border-navy/25 hover:bg-white hover:shadow-lg"
              >
                <div className="inline-flex h-12 w-12 items-center justify-center rounded-xl bg-crimson-soft text-crimson">
                  <Icon className="h-6 w-6" />
                </div>
                <h3 className="mt-5 text-lg font-extrabold text-navy">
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
    </section>
  );
}
