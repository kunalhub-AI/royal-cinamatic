"use client";

import { siteData } from "@/siteData";
import { useSound } from "@/components/sound-provider";

const whatsappLink = `${siteData.whatsappUrl}?text=${encodeURIComponent(
  `Hi ${siteData.brandName}, I'm interested in your video editing services!`
)}`;

const whatsappLogo =
  "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24'%3E%3Cpath fill='%2325D366' d='M12 0C5.372 0 0 5.372 0 12c0 2.14.563 4.141 1.536 5.889L0 24l6.193-1.61A11.956 11.956 0 0 0 12 24c6.627 0 12-5.372 12-12S18.627 0 12 0Z'/%3E%3Cpath fill='%23fff' d='M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.272-.099-.47-.149-.668.149-.198.297-.768.967-.94 1.165-.173.198-.347.223-.644.074-.297-.149-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.297-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.372-.025-.521-.074-.149-.668-1.611-.914-2.205-.241-.579-.487-.501-.668-.51l-.57-.01c-.198 0-.52.074-.792.372s-1.04 1.016-1.04 2.479 1.065 2.876 1.213 3.074c.149.198 2.095 3.2 5.076 4.487.709.306 1.262.489 1.694.626.712.227 1.36.195 1.872.118.571-.085 1.758-.719 2.006-1.413.248-.695.248-1.29.173-1.413-.074-.124-.272-.198-.57-.347Z'/%3E%3C/svg%3E";

export function WhatsAppButton() {
  const { playSound } = useSound();

  return (
    <a
      href={whatsappLink}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat on WhatsApp"
      onClick={() => playSound("contactNotify")}
      className="fixed bottom-6 right-6 z-50 inline-flex h-14 w-14 items-center justify-center rounded-full border border-white/20 bg-[#0d0d0d] shadow-[0_0_25px_rgba(225,29,46,0.3)] transition-all duration-300 hover:scale-110 hover:border-[#E11D2E] hover:shadow-[0_0_35px_rgba(225,29,46,0.5)] animate-breath focus:outline-none focus:ring-2 focus:ring-[#E11D2E]"
    >
      <img src={whatsappLogo} alt="WhatsApp" className="h-7 w-7" />
    </a>
  );
}
