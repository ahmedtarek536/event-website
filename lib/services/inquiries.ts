import { InquiryPayload } from "@/lib/types/events";

export interface InquirySubmissionResult {
  status: "prepared_demo";
  referenceId: string;
  submittedAt: string;
  payload: InquiryPayload;
  message: string;
}

/**
 * Service abstraction for event inquiry submissions.
 * Currently operates in transparent demo mode (no live backend connected yet).
 * When connecting a backend/CRM/email API, replace the return block with a
 * fetch("/api/inquiries", { method: "POST", ... }) call.
 */
export async function submitInquiry(
  payload: InquiryPayload
): Promise<InquirySubmissionResult> {
  // Brief simulated network tick for realistic UI feedback
  await new Promise((resolve) => setTimeout(resolve, 450));

  const randomCode = Math.floor(1000 + Math.random() * 9000);
  const prefix =
    payload.inquiryType === "wedding"
      ? "NCC-WED"
      : payload.inquiryType === "package"
        ? "NCC-PKG"
        : "NCC-EVT";

  return {
    status: "prepared_demo",
    referenceId: `${prefix}-${randomCode}`,
    submittedAt: new Date().toISOString(),
    payload,
    message:
      "Your inquiry details have been validated and formatted. No live backend is connected yet—please send this summary directly via WhatsApp or copy it to email our team.",
  };
}

export function formatInquiryForWhatsApp(payload: InquiryPayload): string {
  const lines = [
    `Hello NCC Global Events, I'd like to inquire about an event:`,
    `• Name: ${payload.fullName}`,
    `• Phone: ${payload.phone}`,
    `• Email: ${payload.email}`,
  ];

  if (payload.companyOrOrganization) {
    lines.push(`• Organization: ${payload.companyOrOrganization}`);
  }
  if (payload.packageTitle) {
    lines.push(`• Package: ${payload.packageTitle}`);
  }
  if (payload.eventCategory) {
    lines.push(`• Category: ${payload.eventCategory}`);
  }
  if (payload.preferredCity) {
    lines.push(`• City: ${payload.preferredCity}`);
  }
  if (payload.eventDate) {
    lines.push(`• Target Date: ${payload.eventDate}`);
  }
  if (payload.estimatedGuests) {
    lines.push(`• Estimated Guests: ${payload.estimatedGuests}`);
  }
  if (payload.budgetRange) {
    lines.push(`• Budget Range: ${payload.budgetRange}`);
  }
  if (payload.requiredServices && payload.requiredServices.length > 0) {
    lines.push(`• Services: ${payload.requiredServices.join(", ")}`);
  }
  if (payload.message) {
    lines.push(`• Notes: ${payload.message}`);
  }

  return lines.join("\n");
}
