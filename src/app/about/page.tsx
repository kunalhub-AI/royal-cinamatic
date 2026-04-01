"use client";

import { ArrowLeft, Instagram, Mail, Phone, Youtube } from "lucide-react";
import { useRouter } from "next/navigation";
import Header from "@/components/layout/header";
import { siteConfig } from "@/lib/siteConfig";

export default function AboutPage() {
  const router = useRouter();

  return (
    <>
      <Header />
      <div className="bg-slate-950 text-slate-100">
        <div className="container mx-auto px-4 py-16 pt-24">
          <button
            type="button"
            onClick={() => router.back()}
            className="inline-flex items-center gap-2 text-sm font-medium text-slate-300 transition hover:text-cyan-400"
          >
            <ArrowLeft className="h-4 w-4" />
            Back
          </button>

          <div className="mt-10 max-w-4xl space-y-6">
            <span className="inline-flex rounded-full bg-cyan-500/10 px-3 py-1 text-xs uppercase tracking-[0.36em] text-cyan-300">
              About Royal Cinematic
            </span>
            <h1 className="text-4xl font-semibold tracking-tight text-white sm:text-5xl">
              Cinematic editing for creators who demand premium storytelling.
            </h1>
            <p className="max-w-3xl text-slate-400 sm:text-lg">
              Royal Cinematic turns reels, shorts, and brand content into
              polished video experiences with speed, style, and conversion in
              mind. We blend creative direction, motion polish, and strategic
              storytelling so your content lands with confidence.
            </p>
          </div>

          <div className="mt-12 grid gap-6 lg:grid-cols-[1.1fr_0.9fr]">
            <div className="grid gap-6">
              <div className="overflow-hidden rounded-[2rem] border border-white/10 bg-white/5 p-1 shadow-xl shadow-cyan-500/10 backdrop-blur-md">
                <img
                  src={siteConfig.getAboutImage(siteConfig.aboutImage1)}
                  alt="Studio creative workflow"
                  className="h-80 w-full rounded-[1.75rem] object-cover"
                />
              </div>
              <div className="overflow-hidden rounded-[2rem] border border-white/10 bg-white/5 p-1 shadow-xl shadow-cyan-500/10 backdrop-blur-md">
                <img
                  src={siteConfig.getAboutImage(siteConfig.aboutImage2)}
                  alt="Video editing studio"
                  className="h-80 w-full rounded-[1.75rem] object-cover"
                />
              </div>
            </div>

            <div className="space-y-6">
              <div className="rounded-[2rem] border border-white/10 bg-slate-900/50 p-8 shadow-xl shadow-cyan-500/10 backdrop-blur-md">
                <p className="text-sm uppercase tracking-[0.4em] text-cyan-300">
                  Who We Are
                </p>
                <h2 className="mt-5 text-3xl font-semibold text-white">
                  Built for creators, brands, and agencies that want more than
                  just edits.
                </h2>
                <p className="mt-5 text-slate-300 leading-8">
                  Royal Cinematic delivers high-energy content with cinematic
                  polish. From viral short-form edits to premium brand assets,
                  we help you scale content consistently while keeping every
                  frame aligned with your story and strategy.
                </p>
                <div className="mt-8 grid gap-4 sm:grid-cols-2">
                  <div className="rounded-3xl border border-white/10 bg-white/5 p-5">
                    <p className="text-xs uppercase tracking-[0.36em] text-slate-400">
                      Our Approach
                    </p>
                    <p className="mt-3 text-slate-200">
                      Fast turnaround, creative direction, and polished delivery
                      for reels, ads, and campaign content.
                    </p>
                  </div>
                  <div className="rounded-3xl border border-white/10 bg-white/5 p-5">
                    <p className="text-xs uppercase tracking-[0.36em] text-slate-400">
                      What We Love
                    </p>
                    <p className="mt-3 text-slate-200">
                      Motion graphics, sharp edits, audio polish, and
                      attention-grabbing reel formats that hold attention.
                    </p>
                  </div>
                </div>
              </div>

              <div className="rounded-[2rem] border border-white/10 bg-slate-900/50 p-8 shadow-xl shadow-cyan-500/10 backdrop-blur-md">
                <p className="text-sm uppercase tracking-[0.4em] text-cyan-300">
                  Contact Us
                </p>
                <h3 className="mt-5 text-2xl font-semibold text-white">
                  Let’s talk about your next video.
                </h3>
                <p className="mt-4 text-slate-300 leading-7">
                  Reach out for a custom quote or to explore a tailored editing
                  package for your brand, creator channel, or campaign.
                </p>
                <div className="mt-8 space-y-4">
                  <a
                    href={`mailto:${siteConfig.enquiryEmail}`}
                    className="group flex items-center gap-3 rounded-3xl border border-white/10 bg-white/5 px-5 py-4 text-slate-100 transition hover:border-cyan-300/40 hover:bg-cyan-500/10"
                  >
                    <Mail className="h-5 w-5 text-cyan-300 transition group-hover:translate-x-0.5" />
                    <span className="text-sm font-medium">
                      {siteConfig.enquiryEmail}
                    </span>
                  </a>
                  {siteConfig.contactNumbers.map((number) => (
                    <a
                      key={number}
                      href={`tel:${number}`}
                      className="group flex items-center gap-3 rounded-3xl border border-white/10 bg-white/5 px-5 py-4 text-slate-100 transition hover:border-cyan-300/40 hover:bg-cyan-500/10"
                    >
                      <Phone className="h-5 w-5 text-cyan-300 transition group-hover:-translate-x-0.5" />
                      <span className="text-sm font-medium">{number}</span>
                    </a>
                  ))}
                </div>
                <div className="mt-6 rounded-3xl border border-white/10 bg-white/5 p-5">
                  <p className="text-xs uppercase tracking-[0.36em] text-slate-400">
                    Connect
                  </p>
                  <p className="mt-3 text-slate-300">
                    Follow for more work and stay updated with our latest edits.
                  </p>
                  <div className="mt-5 flex flex-wrap items-center gap-3">
                    <a
                      href={siteConfig.social.instagram}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group inline-flex items-center gap-2 text-slate-200 transition hover:text-pink-500"
                    >
                      <Instagram className="h-5 w-5 text-slate-200 transition group-hover:text-pink-500" />
                      <span className="text-sm font-medium">Instagram</span>
                    </a>
                    <a
                      href={siteConfig.social.youtube}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group inline-flex items-center gap-2 text-slate-200 transition hover:text-red-600"
                    >
                      <Youtube className="h-5 w-5 text-slate-200 transition group-hover:text-red-600" />
                      <span className="text-sm font-medium">YouTube</span>
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
