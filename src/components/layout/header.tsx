import Link from "next/link";
import { Film } from "lucide-react";
import { siteData } from "@/siteData";

export default function Header() {
  return (
    <header className="sticky top-0 z-50 w-full border-b border-dashed border-white/10 bg-[#050505]/90 backdrop-blur-md">
      <div className="container flex h-16 items-center justify-between gap-4">
        <Link
          href="/"
          className="group flex items-center gap-2.5 transition-opacity hover:opacity-90"
        >
          <span className="flex h-8 w-8 items-center justify-center border border-[#E11D2E]/50 bg-[#E11D2E]/10 text-[#E11D2E] transition-colors group-hover:bg-[#E11D2E] group-hover:text-white">
            <Film className="h-4 w-4" />
          </span>
          <span className="font-display text-lg uppercase tracking-[0.08em] text-white sm:text-xl">
            {siteData.brandName}
          </span>
        </Link>

        <nav className="flex items-center gap-5 sm:gap-7">
          <Link
            href="/#reels"
            className="hidden text-[11px] font-medium uppercase tracking-[0.22em] text-neutral-400 transition-colors hover:text-white md:inline-block"
          >
            Our Work
          </Link>
          <Link
            href="/#services"
            className="hidden text-[11px] font-medium uppercase tracking-[0.22em] text-neutral-400 transition-colors hover:text-white md:inline-block"
          >
            Services
          </Link>
          <Link
            href="/about"
            className="text-[11px] font-medium uppercase tracking-[0.22em] text-neutral-300 transition-colors hover:text-[#E11D2E]"
          >
            About
          </Link>
          <a
            href={siteData.whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center bg-[#E11D2E] px-3.5 py-2 text-[10px] font-bold uppercase tracking-[0.2em] text-white transition-all duration-300 hover:bg-[#c81625] sm:px-5 sm:py-2.5 sm:text-[11px]"
          >
            Talk to Us
          </a>
        </nav>
      </div>
    </header>
  );
}
