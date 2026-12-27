import Link from "next/link";
import { Film } from "lucide-react";
import { siteData } from "@/siteData";

export default function Header() {
  return (
    <header className="sticky top-0 z-50 w-full border-b border-white/10 bg-[#020617]/95 backdrop-blur supports-[backdrop-filter]:bg-[#020617]/60">
      <div className="container flex h-14 items-center justify-between">
        <Link href="/" className="flex items-center gap-2">
          <Film className="h-6 w-6 text-cyan-300" />
          <span className="font-headline text-lg font-bold text-white">
            {siteData.brandName}
          </span>
        </Link>
        <Link
          href="/about"
          className="text-sm font-medium text-slate-200 transition hover:text-cyan-300"
        >
          About
        </Link>
      </div>
    </header>
  );
}
