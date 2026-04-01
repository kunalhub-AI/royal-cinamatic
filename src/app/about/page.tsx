"use client";

import { ArrowLeft, Instagram, MessageCircle } from "lucide-react";
import { useRouter } from "next/navigation";
import Header from "@/components/layout/header";
import Footer from "@/components/layout/footer";
import { siteData } from "@/siteData";

const whatsappMessage = encodeURIComponent(
  "Hi Royal Cinematic, I'm interested in your video editing services!"
);

export default function AboutPage() {
  const router = useRouter();

  return (
    <>
      <Header />

      <main className="min-h-screen bg-[#020617] text-slate-100">
        <div className="container mx-auto px-4 py-8 pt-24">
          <button
            type="button"
            onClick={() => router.back()}
            className="inline-flex items-center gap-2 text-sm font-medium text-slate-300 transition hover:text-cyan-400"
          >
            <ArrowLeft className="h-4 w-4" />
            Back
          </button>

          <section className="mt-10 max-w-4xl space-y-6">
            <span className="inline-flex rounded-full bg-cyan-500/10 px-3 py-1 text-xs uppercase tracking-[0.32em] text-cyan-300">
              About {siteData.brandName}
            </span>
            <h1 className="text-4xl font-semibold tracking-tight text-white sm:text-5xl">
              Cinematic editing for creators who demand premium storytelling.
            </h1>
            <p className="max-w-3xl text-slate-400 sm:text-lg">
              Royal Cinematic is a team of editors and storytellers who turn
              short-form and brand video into polished, attention-grabbing work.
              From viral reels to premium campaign edits, we help creators and
              brands move faster without sacrificing cinematic quality.
            </p>
          </section>

          <section className="mt-12 grid gap-6 lg:grid-cols-2">
            {siteData.team.map((member) => (
              <article
                key={member.name}
                className="overflow-hidden rounded-[2rem] border border-white/10 bg-slate-900/50 p-6 shadow-xl shadow-cyan-500/10 backdrop-blur-md transition hover:border-cyan-300/30 hover:shadow-[0_0_30px_rgba(6,182,212,0.18)]"
              >
                <div className="overflow-hidden rounded-[1.75rem] border border-white/10 bg-slate-950/60">
                  <img
                    src={member.image}
                    alt={member.name}
                    className="h-80 w-full object-cover"
                  />
                </div>

                <div className="mt-6 space-y-4">
                  <div>
                    <p className="text-xs uppercase tracking-[0.36em] text-cyan-300">
                      {member.role}
                    </p>
                    <h2 className="mt-3 text-3xl font-semibold text-white">
                      {member.name}
                    </h2>
                  </div>
                  <p className="text-slate-300 leading-7">
                    {member.name} brings a sharp creative edge, thoughtful
                    direction, and fast execution to every edit.
                  </p>
                  <div className="flex flex-col gap-3 sm:flex-row">
                    <a
                      href={member.insta}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex w-full items-center justify-center gap-2 rounded-3xl border border-white/10 bg-white/5 px-4 py-3 text-sm font-medium text-slate-100 transition hover:border-pink-500/40 hover:text-pink-500"
                    >
                      <Instagram className="h-4 w-4" />
                      Instagram
                    </a>
                    <a
                      href={`https://wa.me/91${member.phone}?text=${whatsappMessage}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex w-full items-center justify-center gap-2 rounded-3xl border border-white/10 bg-cyan-500/10 px-4 py-3 text-sm font-medium text-cyan-200 transition hover:border-cyan-300/50 hover:bg-cyan-500/15 hover:text-cyan-100"
                    >
                      <MessageCircle className="h-4 w-4" />
                      WhatsApp
                    </a>
                  </div>
                </div>
              </article>
            ))}
          </section>
        </div>
      </main>
      <Footer />
    </>
  );
}
