import Link from "next/link";
import { Instagram, Youtube } from "lucide-react";
import { siteData } from "@/siteData";

export default function Footer() {
  return (
    <footer className="border-t border-white/10 bg-[#020617] text-slate-300">
      <div className="container mx-auto px-4 py-14">
        <div className="grid gap-10 md:grid-cols-3">
          <div className="space-y-4">
            <p className="text-lg font-semibold text-white">
              {siteData.brandName}
            </p>
            <p className="max-w-sm text-sm leading-6 text-slate-400">
              Premium short-form and brand editing for creators, startups, and
              agencies that want cinematic content fast.
            </p>
          </div>

          <div className="space-y-4">
            <p className="text-sm uppercase tracking-[0.3em] text-cyan-300">
              Contact
            </p>
            <div className="space-y-2 text-sm text-slate-300">
              <a
                href={`mailto:${siteData.enquiryEmail}`}
                className="block hover:text-cyan-300"
              >
                {siteData.enquiryEmail}
              </a>
              <a
                href={`https://wa.me/91${siteData.mainWhatsApp}`}
                target="_blank"
                rel="noopener noreferrer"
                className="block hover:text-cyan-300"
              >
                +91 {siteData.mainWhatsApp}
              </a>
              <a
                href={`https://wa.me/91${siteData.mainWhatsApp2}`}
                target="_blank"
                rel="noopener noreferrer"
                className="block hover:text-cyan-300"
              >
                +91 {siteData.mainWhatsApp2}
              </a>
            </div>
          </div>

          <div className="space-y-4">
            <p className="text-sm uppercase tracking-[0.3em] text-cyan-300">
              Follow Us
            </p>
            <p className="text-sm text-slate-400">Follow for more work</p>
            <div className="flex flex-col gap-3 text-sm text-slate-300">
              <a
                href={siteData.socials.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 transition hover:text-pink-500"
              >
                <Instagram className="h-4 w-4 text-cyan-300 transition group-hover:text-pink-500" />
                Instagram
              </a>
              <a
                href={siteData.socials.youtube}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 transition hover:text-red-600"
              >
                <Youtube className="h-4 w-4 text-cyan-300 transition group-hover:text-red-600" />
                YouTube
              </a>
              <Link
                href="/about"
                className="inline-flex items-center gap-2 transition hover:text-cyan-300"
              >
                About
              </Link>
            </div>
          </div>
        </div>
        <div className="mt-10 border-t border-white/10 pt-6 text-center text-[0.85rem] text-slate-500">
          &copy; {new Date().getFullYear()} {siteData.brandName}. All rights
          reserved.
        </div>
      </div>
    </footer>
  );
}
