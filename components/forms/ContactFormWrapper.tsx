"use client";

import React, { useEffect, useRef, useState } from "react";
import { useSearchParams } from "next/navigation";
import { InquiryForm } from "@/components/forms/InquiryForm";

export function ContactFormWrapper() {
  const searchParams = useSearchParams();
  const [contact, setContact] = useState<{ name: string; phone: string } | null>(null);
  const contactLoaded = useRef(false);

  useEffect(() => {
    if (contactLoaded.current) return;
    contactLoaded.current = true;
    let details = { name: "", phone: "" };
    try {
      const stored = sessionStorage.getItem("ncc-request-contact");
      if (stored) {
        const parsed = JSON.parse(stored);
        details = {
          name: typeof parsed.name === "string" ? parsed.name : "",
          phone: typeof parsed.phone === "string" ? parsed.phone : "",
        };
        sessionStorage.removeItem("ncc-request-contact");
      }
    } catch {
      // The form remains available if browser storage is disabled.
    }
    queueMicrotask(() => setContact(details));
  }, []);

  const category = searchParams.get("category") ?? "";
  const city = searchParams.get("city") ?? "";
  const date = searchParams.get("date") ?? "";
  const guests = searchParams.get("guests") ?? "";
  const budget = searchParams.get("budget") ?? "";
  const servicesParam = searchParams.get("services") ?? "";
  const notes = searchParams.get("notes") ?? "";

  const services = servicesParam ? servicesParam.split("|").filter(Boolean) : [];
  const hasCustomParams = Boolean(
    category || city || date || guests || budget || services.length > 0 || notes
  );

  if (!contact) return null;

  return (
    <InquiryForm
      inquiryType={hasCustomParams ? "custom" : "general"}
      defaultCategory={category}
      defaultName={contact.name}
      defaultPhone={contact.phone}
      defaultCity={city}
      defaultDate={date}
      defaultGuests={guests}
      defaultBudget={budget}
      defaultServices={services}
      defaultMessage={notes}
      heading={
        hasCustomParams
          ? "Complete Your Request"
          : "Contact Our Planning Team"
      }
      subheading={
        hasCustomParams
          ? "Your event details are pre-filled. Add your contact information to continue."
          : "Add your contact details and any event plans you already know."
      }
      submitLabel="Continue with request"
    />
  );
}
