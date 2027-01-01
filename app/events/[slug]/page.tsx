import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import {
  ArrowLeft, ArrowRight, CalendarDays, Check, Compass, Layers,
  MapPin, Sparkles, Tag, Users,
} from "lucide-react";
import { EVENT_PACKAGES, getPackageBySlug, getRelatedPackages } from "@/lib/data/packages";
import { PACKAGE_AUDIENCES } from "@/lib/data/package-guidance";
import { getCategoryBySlug } from "@/lib/data/categories";
import { getCityBySlug } from "@/lib/data/cities";
import { PackageGallery } from "@/components/events/PackageGallery";
import { PackageCard } from "@/components/events/PackageCard";
import { PackageInquiryForm } from "@/components/forms/PackageInquiryForm";

export function generateStaticParams() {
  return EVENT_PACKAGES.map((pkg) => ({ slug: pkg.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const pkg = getPackageBySlug(slug);
  return pkg
    ? { title: pkg.title, description: pkg.shortDescription }
    : { title: "Package Not Found" };
}

export default async function PackageDetailsPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const pkg = getPackageBySlug(slug);
  if (!pkg) notFound();

  const category = getCategoryBySlug(pkg.categorySlug);
  const city = getCityBySlug(pkg.citySlug);
  const related = getRelatedPackages(pkg.slug, pkg.categorySlug, pkg.citySlug, 3);
  const audience = PACKAGE_AUDIENCES[pkg.slug] ?? [];
  const facts = [
    { icon: MapPin, label: "Destination", value: `${city?.name ?? pkg.citySlug}, Egypt` },
    { icon: Users, label: "Guest capacity", value: pkg.guestCapacity },
    { icon: Tag, label: "Event format", value: pkg.eventType },
    { icon: CalendarDays, label: "Availability", value: pkg.availability },
  ];

  return (
    <div className="min-h-screen bg-surface pb-20">
      <div className="border-b border-border-subtle bg-white">
        <div className="mx-auto max-w-7xl px-4 py-4 sm:px-6 lg:px-8">
          <Link href="/events" className="inline-flex items-center gap-2 text-sm font-semibold text-navy transition-colors hover:text-crimson">
            <ArrowLeft className="h-4 w-4" /> Back to all packages
          </Link>
        </div>
      </div>

      <div className="mx-auto max-w-7xl px-4 pt-8 sm:px-6 sm:pt-12 lg:px-8">
        <header className="mb-8 max-w-4xl">
          <span className="inline-flex items-center gap-2 rounded-full bg-crimson-soft px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-crimson">
            <span className="h-1.5 w-1.5 rounded-full bg-crimson" />
            {category?.name ?? pkg.eventType}
          </span>
          <h1 className="mt-4 ui-display text-5xl text-navy sm:text-6xl lg:text-7xl">{pkg.title}</h1>
          <p className="mt-3 max-w-3xl text-base leading-relaxed text-slate-600 sm:text-lg">{pkg.shortDescription}</p>
          <a href="#request" className="mt-5 inline-flex items-center gap-2 text-sm font-bold text-crimson hover:underline">
            Request a quote <ArrowRight className="h-4 w-4" />
          </a>
        </header>

        <div className="grid items-start gap-8 lg:grid-cols-[minmax(0,1.65fr)_minmax(320px,1fr)] xl:gap-10">
          <div className="min-w-0 space-y-6">
            <PackageGallery images={Array.from(new Set(pkg.gallery.length ? pkg.gallery : [pkg.coverImage]))} title={pkg.title} />

            <section className="ui-card p-6 sm:p-8">
              <span className="text-xs font-bold uppercase tracking-[0.16em] text-crimson">The experience</span>
              <h2 className="mt-2 ui-display text-4xl text-navy">Package overview</h2>
              <p className="mt-3 leading-relaxed text-slate-700">{pkg.description}</p>
              <div className="mt-6 grid gap-3 sm:grid-cols-2">
                {facts.map(({ icon: Icon, label, value }) => (
                  <div key={label} className="flex items-start gap-3 rounded-2xl bg-surface p-4">
                    <span className="rounded-xl bg-white p-2 text-crimson shadow-sm"><Icon className="h-4 w-4" /></span>
                    <div>
                      <p className="text-xs font-bold uppercase tracking-wider text-slate-500">{label}</p>
                      <p className="mt-1 text-sm font-semibold text-navy">{value}</p>
                    </div>
                  </div>
                ))}
              </div>
              <div className="mt-6 border-t border-border-subtle pt-5">
                <h3 className="text-sm font-bold text-navy">Typical venues</h3>
                <p className="mt-1 text-sm leading-relaxed text-slate-600">{pkg.location}</p>
              </div>
            </section>

            <section className="ui-card p-6 sm:p-8">
              <div className="flex items-center gap-3">
                <span className="rounded-xl bg-crimson-soft p-2.5 text-crimson"><Layers className="h-5 w-5" /></span>
                <h2 className="ui-display text-4xl text-navy">What&apos;s included</h2>
              </div>
              <p className="mt-3 text-sm leading-relaxed text-slate-600">The core planning and delivery services for this package.</p>
              <ul className="mt-5 grid gap-3 sm:grid-cols-2">
                {pkg.services.map((service) => (
                  <li key={service} className="flex items-start gap-3 rounded-xl border border-border-subtle p-3.5 text-sm leading-relaxed text-slate-700">
                    <Check className="mt-0.5 h-4 w-4 shrink-0 text-crimson" /> {service}
                  </li>
                ))}
              </ul>
            </section>

            <section className="ui-card p-6 sm:p-8">
              <div className="flex items-center gap-3">
                <span className="rounded-xl bg-crimson-soft p-2.5 text-crimson"><Sparkles className="h-5 w-5" /></span>
                <h2 className="ui-display text-4xl text-navy">Personalize the experience</h2>
              </div>
              <p className="mt-3 text-sm leading-relaxed text-slate-600">Discuss these options with our team when shaping your proposal.</p>
              <ul className="mt-5 space-y-3">
                {pkg.customizationOptions.map((option) => (
                  <li key={option} className="flex items-start gap-3 text-sm leading-relaxed text-slate-700">
                    <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-crimson" /> {option}
                  </li>
                ))}
              </ul>
            </section>

            {audience.length > 0 && (
              <section className="ui-card p-6 sm:p-8">
                <div className="flex items-center gap-3">
                  <span className="rounded-xl bg-surface-alt p-2.5 text-navy"><Compass className="h-5 w-5" /></span>
                  <h2 className="ui-display text-4xl text-navy">Who it suits</h2>
                </div>
                <div className="mt-4 flex flex-wrap gap-2">
                  {audience.map((item) => <span key={item} className="rounded-full border border-border-subtle bg-surface px-3.5 py-1.5 text-sm font-semibold text-navy">{item}</span>)}
                </div>
              </section>
            )}

            <section className="ui-card p-6 sm:p-8">
              <span className="text-xs font-bold uppercase tracking-[0.16em] text-crimson">Planning journey</span>
              <h2 className="mt-2 ui-display text-4xl text-navy">How the process works</h2>
              <ol className="mt-5 space-y-4">
                {[
                  ["Share your brief", "Tell us your preferred date, estimated guest count and the experience you have in mind."],
                  ["Shape the proposal", `Review venue possibilities around ${city?.name ?? "your destination"}, the core services and any personalization options.`],
                  ["Plan the delivery", "Once the scope is agreed, coordinate the schedule, suppliers and on-site arrangements with the planning team."],
                ].map(([title, description], index) => (
                  <li key={title} className="flex gap-4">
                    <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-navy text-xs font-bold text-white">0{index + 1}</span>
                    <div>
                      <h3 className="font-bold text-navy">{title}</h3>
                      <p className="mt-1 text-sm leading-relaxed text-slate-600">{description}</p>
                    </div>
                  </li>
                ))}
              </ol>
            </section>
          </div>

          <aside className="min-w-0 space-y-5">
            <div className="rounded-2xl bg-navy p-6 text-white shadow-lg sm:p-8">
              <span className="text-xs font-bold uppercase tracking-[0.18em] text-crimson-soft">Package investment</span>
              <p className="mt-3 text-sm text-slate-300">{pkg.startingPrice ? "Starting from" : "Pricing available on request"}</p>
              <p className="mt-1 ui-display text-4xl text-white">
                {pkg.startingPrice ? `${pkg.startingPrice.toLocaleString("en-US")} ${pkg.priceCurrency ?? "EGP"}` : "Custom proposal"}
              </p>
              <p className="mt-3 text-sm leading-relaxed text-slate-300">{pkg.priceNote ?? "Final pricing depends on your venue, date and event requirements."}</p>
              <div className="mt-5 flex flex-wrap gap-2 border-t border-white/15 pt-5">
                {pkg.features.map((feature) => <span key={feature} className="rounded-lg border border-white/15 bg-white/5 px-2.5 py-1.5 text-xs font-medium text-slate-100">{feature}</span>)}
              </div>
            </div>
            <PackageInquiryForm key={pkg.slug} slug={pkg.slug} title={pkg.title} category={category?.name ?? pkg.eventType} city={city?.name ?? pkg.citySlug} />
          </aside>
        </div>

        {related.length > 0 && (
          <section className="mt-16 border-t border-border-subtle pt-10">
            <span className="text-xs font-bold uppercase tracking-[0.16em] text-crimson">Continue exploring</span>
            <h2 className="mt-2 text-3xl font-extrabold tracking-tight text-navy">Related packages</h2>
            <p className="mt-2 text-sm text-slate-600">Explore more event experiences in {city?.name ?? "Egypt"} or a similar category.</p>
            <div className="mt-6 grid gap-7 md:grid-cols-2 lg:grid-cols-3">
              {related.map((item) => <PackageCard key={item.id} pkg={item} />)}
            </div>
          </section>
        )}
      </div>
    </div>
  );
}
