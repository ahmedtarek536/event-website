"use client";

import { useState, type FormEvent } from "react";
import { ArrowRight, CheckCircle2, Mail, MessageCircle } from "lucide-react";
import type { InquiryPayload, InquiryType } from "@/lib/types/events";
import { EVENT_CATEGORIES } from "@/lib/data/categories";
import { CITIES } from "@/lib/data/cities";
import { buildWhatsAppUrl, SITE_CONFIG } from "@/lib/data/site";
import { formatInquiryForWhatsApp } from "@/lib/services/inquiries";

interface InquiryFormProps {
  inquiryType?: InquiryType;
  packageSlug?: string;
  packageTitle?: string;
  defaultCategory?: string;
  defaultName?: string;
  defaultPhone?: string;
  defaultCity?: string;
  defaultDate?: string;
  defaultGuests?: string;
  defaultBudget?: string;
  defaultServices?: string[];
  defaultMessage?: string;
  heading?: string;
  subheading?: string;
  submitLabel?: string;
}

const fieldStyle = "mt-1.5 w-full rounded-xl border border-border-subtle bg-surface px-3.5 py-3 text-sm text-navy outline-none focus:border-navy focus:ring-2 focus:ring-navy/20";
const labelStyle = "block text-sm font-semibold text-navy";

export function InquiryForm({
  inquiryType = "general", packageSlug, packageTitle,
  defaultCategory = "", defaultName = "", defaultPhone = "", defaultCity = "", defaultDate = "", defaultGuests = "",
  defaultBudget = "", defaultServices = [], defaultMessage = "",
  heading = "Send Us Your Event Inquiry",
  subheading = "Share a few details to prepare your request.",
  submitLabel = "Prepare Event Inquiry",
}: InquiryFormProps) {
  const [summary, setSummary] = useState<InquiryPayload | null>(null);
  const [draft, setDraft] = useState<InquiryPayload | null>(null);

  function prepareInquiry(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const value = (key: string) => String(data.get(key) ?? "").trim();
    const request: InquiryPayload = {
      inquiryType, packageSlug, packageTitle,
      fullName: value("name"), email: value("email"), phone: value("phone"),
      eventCategory: value("category") || defaultCategory || undefined,
      preferredCity: value("city") || undefined,
      eventDate: value("date") || undefined,
      estimatedGuests: value("guests") || undefined,
      budgetRange: defaultBudget || undefined,
      requiredServices: defaultServices.length ? defaultServices : undefined,
      message: value("message"),
    };
    setDraft(request);
    setSummary(request);
  }

  if (summary) {
    const text = formatInquiryForWhatsApp(summary);
    const emailUrl = `mailto:${SITE_CONFIG.contact.email}?subject=${encodeURIComponent(heading)}&body=${encodeURIComponent(text)}`;
    return (
      <div className="rounded-2xl border border-border-subtle bg-white p-6 shadow-sm sm:p-8">
        <CheckCircle2 className="h-8 w-8 text-crimson" />
        <h3 className="mt-3 text-2xl font-extrabold text-navy">Your request is ready</h3>
        <p className="mt-2 text-sm text-slate-600">Choose how you would like to send your details to our team.</p>
        <div className="mt-5 flex flex-wrap gap-3">
          <a href={buildWhatsAppUrl(text)} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 rounded-xl bg-navy px-5 py-3 text-sm font-bold text-white hover:bg-navy-light"><MessageCircle className="h-4 w-4" /> WhatsApp</a>
          <a href={emailUrl} className="inline-flex items-center gap-2 rounded-xl border border-border-subtle px-5 py-3 text-sm font-bold text-navy"><Mail className="h-4 w-4" /> Email</a>
          <button type="button" onClick={() => setSummary(null)} className="px-3 py-3 text-sm font-bold text-crimson">Edit details</button>
        </div>
      </div>
    );
  }

  return (
    <form onSubmit={prepareInquiry} className="rounded-2xl border border-border-subtle bg-white p-6 shadow-sm sm:p-8">
      <h3 className="text-2xl font-extrabold tracking-tight text-navy">{heading}</h3>
      <p className="mt-2 text-sm leading-relaxed text-slate-600">{subheading}</p>
      {packageTitle && <p className="mt-3 text-sm font-semibold text-crimson">{packageTitle}</p>}
      <div className="mt-6 grid gap-5 sm:grid-cols-2">
        <label className={labelStyle}>Full name
          <input className={fieldStyle} name="name" autoComplete="name" placeholder="Your name" required minLength={2} defaultValue={draft?.fullName ?? defaultName} />
        </label>
        <label className={labelStyle}>Phone / WhatsApp
          <input className={fieldStyle} name="phone" type="tel" autoComplete="tel" placeholder="+20 ..." required minLength={7} defaultValue={draft?.phone ?? defaultPhone} />
        </label>
        <label className={labelStyle}>Email address
          <input className={fieldStyle} name="email" type="email" autoComplete="email" placeholder="you@example.com" required defaultValue={draft?.email} />
        </label>
        <label className={labelStyle}>Preferred city <span className="font-normal text-slate-500">(optional)</span>
          <select className={fieldStyle} name="city" defaultValue={draft?.preferredCity ?? defaultCity}>
            <option value="">Select city</option>
            {CITIES.map((city) => <option key={city.id} value={city.name}>{city.name}</option>)}
            <option value="Other City in Egypt">Other city</option>
          </select>
        </label>
        {inquiryType !== "wedding" && !defaultCategory && (
          <label className={labelStyle}>Event type <span className="font-normal text-slate-500">(optional)</span>
            <select className={fieldStyle} name="category" defaultValue={draft?.eventCategory ?? ""}>
              <option value="">Select event type</option>
              {EVENT_CATEGORIES.map((category) => <option key={category.id} value={category.name}>{category.name}</option>)}
            </select>
          </label>
        )}
        <label className={labelStyle}>{inquiryType === "wedding" ? "Wedding date" : "Event date"} <span className="font-normal text-slate-500">(optional)</span>
          <input className={fieldStyle} name="date" type="date" defaultValue={draft?.eventDate ?? defaultDate} />
        </label>
        <label className={labelStyle}>Estimated guests <span className="font-normal text-slate-500">(optional)</span>
          <input className={fieldStyle} name="guests" placeholder="e.g. 150" defaultValue={draft?.estimatedGuests ?? defaultGuests} />
        </label>
        <label className={`${labelStyle} sm:col-span-2`}>Additional details <span className="font-normal text-slate-500">(optional)</span>
          <textarea className={fieldStyle} name="message" rows={3} placeholder="Tell us about your plans or questions" defaultValue={draft?.message ?? defaultMessage} />
        </label>
      </div>
      <button type="submit" className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-crimson px-6 py-3.5 text-sm font-bold text-white hover:bg-crimson-hover">
        {submitLabel} <ArrowRight className="h-4 w-4" />
      </button>
    </form>
  );
}
