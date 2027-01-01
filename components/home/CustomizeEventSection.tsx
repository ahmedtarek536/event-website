"use client";

import { useState, type FormEvent } from "react";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { ArrowRight } from "lucide-react";
import { EVENT_CATEGORIES } from "@/lib/data/categories";
import { CITIES } from "@/lib/data/cities";
import { SectionHeading } from "@/components/ui/SectionHeading";

const fieldStyle = "mt-1.5 w-full rounded-xl border border-border-subtle bg-white px-3.5 py-3 text-sm text-navy outline-none transition focus:border-navy focus:ring-2 focus:ring-navy/20";
const labelStyle = "block text-sm font-semibold text-navy";

export function CustomizeEventSection() {
  const router = useRouter();
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [category, setCategory] = useState("");
  const [city, setCity] = useState("");
  const [date, setDate] = useState("");
  const [guests, setGuests] = useState("");

  function startPlanning(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    try {
      sessionStorage.setItem("ncc-request-contact", JSON.stringify({ name: name.trim(), phone: phone.trim() }));
    } catch {
      // Contact details can still be entered on the next page.
    }
    const params = new URLSearchParams();
    if (category) params.set("category", category);
    if (city) params.set("city", city);
    if (date) params.set("date", date);
    if (guests) params.set("guests", guests);
    const query = params.toString();
    router.push(`/contact${query ? `?${query}` : ""}#inquiry-form`);
  }

  return (
    <section id="customize-event" className="bg-white py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-2 lg:items-center">
          <div className="space-y-7">
            <SectionHeading
              eyebrow="Custom Event Planning"
              title="Customize Your Event"
              description="Have an event in mind? Share a few details and let our planning team help bring your vision to life."
            />
            <div className="relative aspect-[1416/1024] w-full">
              <Image
                src="/images/customize-event.png"
                alt="Event stage with a panel discussion, virtual meeting and support chat"
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-contain"
              />
            </div>
          </div>

          <form onSubmit={startPlanning} className="rounded-2xl border border-border-subtle bg-surface p-6 shadow-sm sm:p-8">
            <h3 className="text-2xl font-extrabold tracking-tight text-navy">Start your request</h3>
            <p className="mt-2 text-sm leading-relaxed text-slate-600">Add what you know so far. You can share more with our team later.</p>
            <div className="mt-6 grid gap-5 sm:grid-cols-2">
              <label className={labelStyle}>Full name
                <input className={fieldStyle} type="text" autoComplete="name" placeholder="Your full name" value={name} onChange={(e) => setName(e.target.value)} required minLength={2} />
              </label>
              <label className={labelStyle}>Phone / WhatsApp
                <input className={fieldStyle} type="tel" autoComplete="tel" placeholder="+20 ..." value={phone} onChange={(e) => setPhone(e.target.value)} required minLength={7} />
              </label>
              <label className={labelStyle}>Event type
                <select className={fieldStyle} value={category} onChange={(e) => setCategory(e.target.value)}>
                  <option value="">Select event type</option>
                  {EVENT_CATEGORIES.map((item) => <option key={item.id} value={item.name}>{item.name}</option>)}
                </select>
              </label>
              <label className={labelStyle}>Preferred city
                <select className={fieldStyle} value={city} onChange={(e) => setCity(e.target.value)}>
                  <option value="">Select city</option>
                  {CITIES.map((item) => <option key={item.id} value={item.name}>{item.name}</option>)}
                </select>
              </label>
              <label className={labelStyle}>Event date <span className="font-normal text-slate-500">(optional)</span>
                <input className={fieldStyle} type="date" value={date} onChange={(e) => setDate(e.target.value)} />
              </label>
              <label className={labelStyle}>Estimated guests <span className="font-normal text-slate-500">(optional)</span>
                <input className={fieldStyle} type="number" min="1" placeholder="e.g. 350" value={guests} onChange={(e) => setGuests(e.target.value)} />
              </label>
            </div>
            <button type="submit" className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-crimson px-6 py-3.5 text-sm font-bold text-white shadow-sm transition-colors hover:bg-crimson-hover">
              Continue to request <ArrowRight className="h-4 w-4" />
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}
