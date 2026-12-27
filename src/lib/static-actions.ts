import { siteData } from "@/siteData";

type InquiryData = {
  planName: string;
  name: string;
  email?: string;
  phone?: string;
  eventDate: string;
  addOns: string[];
  description: string;
};

export async function submitInquiry(data: InquiryData) {
  const lines = [
    `Hi ${siteData.brandName}, I would like to submit a project inquiry:`,
    `Plan: ${data.planName}`,
    `Name: ${data.name}`,
    data.phone ? `Phone: ${data.phone}` : "",
    data.email ? `Email: ${data.email}` : "",
    `Event Date: ${data.eventDate}`,
    data.addOns.length > 0 ? `Add-Ons: ${data.addOns.join(", ")}` : "",
    `Description: ${data.description}`,
  ].filter(Boolean);

  if (typeof window !== "undefined") {
    const whatsappUrl = `https://wa.me/91${siteData.mainWhatsApp}?text=${encodeURIComponent(lines.join("\n"))}`;
    window.open(whatsappUrl, "_blank", "noopener,noreferrer");
  }

  return { success: true };
}
