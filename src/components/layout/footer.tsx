import Link from "next/link";
import { Instagram, Youtube } from "lucide-react";
import { siteData } from "@/siteData";

export default function Footer() {
  return (
    <footer className="relative border-t border-dashed border-white/10 bg-[#050505] text-neutral-300">
      <div className="cinema-grid-bg pointer-events-none absolute inset-0 opacity-35" />

      <div className="container relative z-10 mx-auto px-4 py-16 md:py-24">
        {/* Top Editorial Row */}
        <div className="grid gap-10 border-b border-dashed border-white/10 pb-14 lg:grid-cols-12 lg:items-end">
          <div className="space-y-4 lg:col-span-8">
            <p className="text-[11px] font-semibold uppercase tracking-[0.3em] text-neutral-400">
              Contact <span className="text-[#E11D2E]">Studio</span>
            </p>
            <h2 className="font-display text-4xl uppercase tracking-[0.02em] text-white sm:text-6xl">
              {siteData.brandName}
            </h2>
            <p className="max-w-xl text-sm leading-7 text-neutral-400">
              Premium short-form and brand editing for creators, startups, and
              agencies that want cinematic content fast.
            </p>
          </div>

          <div className="lg:col-span-4 lg:text-right">
            <p className="text-[11px] font-semibold uppercase tracking-[0.3em] text-neutral-500">
              Follow for more work
            </p>
          </div>
        </div>

        {/* Massive Editorial Contact Display (Reference Video Style) */}
        <div className="space-y-4 py-12 md:py-16">
          <a
            href={`mailto:${siteData.enquiryEmail}`}
            className="font-display block break-all text-2xl uppercase tracking-[0.02em] text-neutral-400 transition-colors duration-300 hover:text-white sm:text-4xl md:text-5xl lg:text-6xl"
          >
            {siteData.enquiryEmail}
          </a>
          <a
            href={siteData.whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="font-display block text-3xl uppercase tracking-[0.02em] text-[#E11D2E] transition-opacity duration-300 hover:opacity-85 sm:text-5xl md:text-6xl lg:text-7xl"
          >
            {siteData.mainWhatsAppDisplay}
          </a>
        </div>

        {/* Social & Navigation Bar */}
        <div className="flex flex-wrap items-center justify-between gap-6 border-t border-dashed border-white/10 pt-8">
          <div className="flex flex-wrap items-center gap-4 sm:gap-6">
            <a
              href={siteData.socials.instagram}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2.5 border border-white/10 bg-white/[0.02] px-4 py-2.5 text-xs font-semibold uppercase tracking-[0.2em] text-white transition-all duration-300 hover:border-[#E11D2E] hover:bg-[#E11D2E]"
            >
              <Instagram className="h-4 w-4" />
              Instagram
            </a>
            <a
              href={siteData.socials.youtube}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2.5 border border-white/10 bg-white/[0.02] px-4 py-2.5 text-xs font-semibold uppercase tracking-[0.2em] text-white transition-all duration-300 hover:border-[#E11D2E] hover:bg-[#E11D2E]"
            >
              <Youtube className="h-4 w-4" />
              YouTube
            </a>
            <Link
              href="/about"
              className="inline-flex items-center gap-2.5 border border-white/10 bg-white/[0.02] px-4 py-2.5 text-xs font-semibold uppercase tracking-[0.2em] text-neutral-300 transition-all duration-300 hover:border-white hover:text-white"
            >
              About
            </Link>
          </div>

          <p className="text-xs uppercase tracking-[0.18em] text-neutral-500">
            &copy; {new Date().getFullYear()} {siteData.brandName}. All rights
            reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
