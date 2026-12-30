"use client";

import { useEffect } from "react";
import { ArrowLeft, Instagram, MessageCircle } from "lucide-react";
import { useRouter } from "next/navigation";
import Header from "@/components/layout/header";
import { siteData } from "@/siteData";
import { Reveal } from "@/components/ui/reveal";
import { useSound } from "@/components/sound-provider";

const whatsappMessage = encodeURIComponent(
  "Hi ROYAL VISUALS & ADS, I'm interested in your video editing services!"
);

export default function AboutPage() {
  const router = useRouter();
  const { playSound } = useSound();

  useEffect(() => {
    playSound("sectionSweep");
  }, [playSound]);

  return (
    <>
      <Header />

      <main className="relative min-h-screen bg-[#050505] text-white">
        <div className="cinema-grid-bg pointer-events-none absolute inset-0 opacity-40" />

        <div className="container relative z-10 mx-auto px-4 py-12 pt-16 md:py-20">
          <button
            type="button"
            onClick={() => {
              playSound("navClick");
              router.back();
            }}
            className="inline-flex items-center gap-2 border border-white/15 bg-white/[0.03] px-4 py-2 text-[11px] font-semibold uppercase tracking-[0.22em] text-neutral-300 transition-colors hover:border-[#E11D2E] hover:text-white"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            Back
          </button>

          {/* Editorial Two-Column Header */}
          <section className="mt-12 grid gap-8 border-b border-dashed border-white/10 pb-16 lg:grid-cols-12 lg:items-end">
            <Reveal className="lg:col-span-7">
              <p className="text-[11px] font-semibold uppercase tracking-[0.3em] text-[#E11D2E]">
                About {siteData.brandName}
              </p>
              <h1 className="font-display mt-4 text-4xl uppercase leading-[0.98] tracking-[0.02em] text-white sm:text-6xl lg:text-7xl">
                Cinematic editing for creators who demand premium storytelling.
              </h1>
            </Reveal>

            <Reveal delay={120} className="lg:col-span-5">
              <div className="border-l-2 border-[#E11D2E] pl-6">
                <p className="text-sm leading-7 text-neutral-400 sm:text-base">
                  ROYAL VISUALS &amp; ADS is a team of editors and storytellers who
                  turn short-form and brand video into polished,
                  attention-grabbing work. From viral reels to premium campaign
                  edits, we help creators and brands move faster without
                  sacrificing cinematic quality.
                </p>
              </div>
            </Reveal>
          </section>

          {/* Team Two-Column Editorial Cards with B&W Cinema Treatment */}
          <section className="mt-16 grid gap-8 lg:grid-cols-2">
            {siteData.team.map((member, index) => (
              <Reveal key={member.name} delay={index * 120}>
                <article className="group flex h-full flex-col border border-white/10 bg-[#0a0a0a] transition-all duration-500 hover:border-[#E11D2E]/60 hover:shadow-[0_0_40px_rgba(225,29,46,0.12)]">
                  <div className="flex items-center justify-between border-b border-dashed border-white/10 px-6 py-3.5">
                    <span className="text-[11px] font-semibold uppercase tracking-[0.26em] text-[#E11D2E]">
                      0{index + 1}
                    </span>
                    <span className="h-1.5 w-8 bg-[#E11D2E]/70" />
                  </div>

                  <div
                    onMouseEnter={() => playSound("shutter")}
                    className="relative overflow-hidden bg-black"
                  >
                    <img
                      src={member.image}
                      alt={member.name}
                      className="h-96 w-full object-cover grayscale contrast-125 transition-all duration-700 ease-out group-hover:scale-105 group-hover:grayscale-0"
                    />
                    <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0a0a0a] via-transparent to-transparent" />
                  </div>

                  <div className="flex flex-1 flex-col justify-between p-6 sm:p-8">
                    <div>
                      <h2 className="font-display text-3xl uppercase tracking-[0.03em] text-white sm:text-4xl">
                        {member.name}
                      </h2>
                      <p className="mt-2 text-sm font-medium tracking-[0.16em] text-neutral-300">
                        {member.phone}
                      </p>
                    </div>

                    <div className="mt-6 flex flex-col gap-3 border-t border-dashed border-white/10 pt-6 sm:flex-row">
                      <a
                        href={member.insta}
                        target="_blank"
                        rel="noopener noreferrer"
                        onClick={() => playSound("socialClick")}
                        className="inline-flex w-full items-center justify-center gap-2 border border-white/15 bg-white/[0.03] px-4 py-3 text-xs font-semibold uppercase tracking-[0.2em] text-white transition-all duration-300 hover:border-white hover:bg-white hover:text-black"
                      >
                        <Instagram className="h-4 w-4" />
                        Instagram
                      </a>
                      <a
                        href={`https://wa.me/91${member.phone}?text=${whatsappMessage}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        onClick={() => playSound("contactNotify")}
                        className="inline-flex w-full items-center justify-center gap-2 bg-[#E11D2E] px-4 py-3 text-xs font-bold uppercase tracking-[0.2em] text-white transition-all duration-300 hover:bg-[#c81625]"
                      >
                        <MessageCircle className="h-4 w-4" />
                        WhatsApp
                      </a>
                    </div>
                  </div>
                </article>
              </Reveal>
            ))}
          </section>

          {/* Direct Studio Contact Section (About Page Only) */}
          <Reveal delay={150}>
            <section className="mt-20 border-t border-dashed border-white/10 pt-14">
              <p className="mb-6 text-[11px] font-semibold uppercase tracking-[0.3em] text-neutral-400">
                Direct <span className="text-[#E11D2E]">Contact</span>
              </p>
              <div className="space-y-4">
                <a
                  href={`mailto:${siteData.enquiryEmail}`}
                  onClick={() => playSound("contactNotify")}
                  className="font-display block break-all text-2xl uppercase tracking-[0.02em] text-neutral-400 transition-colors duration-300 hover:text-white sm:text-4xl md:text-5xl lg:text-6xl"
                >
                  {siteData.enquiryEmail}
                </a>
                <a
                  href={siteData.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => playSound("contactNotify")}
                  className="font-display block text-3xl uppercase tracking-[0.02em] text-[#E11D2E] transition-opacity duration-300 hover:opacity-85 sm:text-5xl md:text-6xl lg:text-7xl"
                >
                  {siteData.mainWhatsAppDisplay}
                </a>
              </div>
            </section>
          </Reveal>
        </div>
      </main>
    </>
  );
}
