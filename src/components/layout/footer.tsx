import { siteConfig } from "@/lib/siteConfig";

export default function Footer() {
  return (
    <footer className="border-t border-white/10 bg-slate-950/90 text-slate-300">
      <div className="container mx-auto px-4 py-14">
        <div className="grid gap-10 md:grid-cols-3">
          <div className="space-y-4">
            <p className="text-lg font-semibold text-white">Royal Cinematic</p>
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
              <p>{siteConfig.enquiryEmail}</p>
              {siteConfig.contactNumbers.map((number) => (
                <p key={number}>{number}</p>
              ))}
            </div>
          </div>

          <div className="space-y-4">
            <p className="text-sm uppercase tracking-[0.3em] text-cyan-300">
              Follow Us
            </p>
            <p className="text-sm text-slate-400">Follow for more work</p>
            <div className="space-y-2 text-sm text-slate-300">
              <a
                href={siteConfig.social.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="block hover:text-pink-500"
              >
                Instagram
              </a>
              <a
                href={siteConfig.social.youtube}
                target="_blank"
                rel="noopener noreferrer"
                className="block hover:text-red-600"
              >
                YouTube
              </a>
            </div>
          </div>
        </div>
        <div className="mt-10 border-t border-white/10 pt-6 text-center text-[0.85rem] text-slate-500">
          &copy; {new Date().getFullYear()} Royal Cinematic. All rights
          reserved.
        </div>
      </div>
    </footer>
  );
}
