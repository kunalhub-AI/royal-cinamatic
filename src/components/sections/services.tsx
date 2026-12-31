"use client";

import { useEffect, useRef } from "react";
import { Button } from "@/components/ui/button";
import { siteData } from "@/siteData";
import { ArrowRight, Clapperboard, Sparkles } from "lucide-react";
import { Reveal } from "@/components/ui/reveal";
import { useSound } from "@/components/sound-provider";

type ServicesSectionProps = {
  onPlanSelect: (planName: string) => void;
};

type GraphicDesignItem = {
  label: string;
  emoji: string;
  premium?: boolean;
};

type GraphicDesignCategory = {
  title: string;
  subtitle: string;
  price: string;
  items: GraphicDesignItem[];
  highlight?: boolean;
};

const featuredReels = [
  {
    title: "Shorts",
    subtitle: "30–60 sec · Advanced captions, effects",
    price: "₹1,200 – ₹1,500",
    icon: Sparkles,
  },
];

const graphicDesignCategories: GraphicDesignCategory[] = [
  {
    title: "Social Media Kit",
    subtitle: "YouTube, Thumbnail, Instagram, Facebook, Gaming",
    price: "Starts at ₹100",
    items: [
      { label: "YouTube Thumbnail", emoji: "🎬" },
      { label: "Instagram Post", emoji: "📱" },
      { label: "Facebook Cover", emoji: "📘" },
      { label: "Gaming Banner", emoji: "🎮" },
      { label: "Thumbnail Set", emoji: "🖼️" },
    ],
  },
  {
    title: "Personal & Celebrations",
    subtitle: "Birthday, Anniversary, Baby Shower, Graduation, Party, Events",
    price: "Starts at ₹150",
    items: [
      { label: "Birthday", emoji: "🎂" },
      { label: "Anniversary", emoji: "💖" },
      { label: "Baby Shower", emoji: "🍼" },
      { label: "Graduation", emoji: "🎓" },
      { label: "Party", emoji: "🎉" },
      { label: "Events", emoji: "🎊" },
      { label: "Wedding", emoji: "💍", premium: true },
      { label: "Engagement", emoji: "💑", premium: true },
    ],
  },
  {
    title: "Business & Commercial",
    subtitle: "Shop, Business, Website, Sale, Offers, Festivals",
    price: "Starts at ₹150",
    items: [
      { label: "Shop Banner", emoji: "🏪" },
      { label: "Business Promo", emoji: "🏢" },
      { label: "Website Hero", emoji: "🖥️" },
      { label: "Sale Creative", emoji: "🏷️" },
      { label: "Offers Post", emoji: "📣" },
      { label: "Festival Campaign", emoji: "🎆" },
    ],
    highlight: true,
  },
  {
    title: "Custom Request",
    subtitle: "Anything else you want designed",
    price: "₹100 – ₹300",
    items: [
      { label: "Custom Campaign", emoji: "✨" },
      { label: "Brand Refresh", emoji: "🔧" },
      { label: "Event Invite", emoji: "✉️" },
      { label: "Special Artwork", emoji: "🎨" },
    ],
  },
];

const videoContentPackage = {
  category: "Video Content Package",
  title: "Professional Video Package",
  price: "₹20,000",
  quantity: "15 Videos",
};

export default function ServicesSection({
  onPlanSelect,
}: ServicesSectionProps) {
  const { playSound } = useSound();
  const sectionRef = useRef<HTMLElement | null>(null);
  const hasPlayedSweep = useRef(false);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !hasPlayedSweep.current) {
          hasPlayedSweep.current = true;
          playSound("sectionSweep");
        }
      },
      { threshold: 0.15 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [playSound]);

  return (
    <section
      ref={sectionRef}
      id="services"
      className="relative border-b border-dashed border-white/10 bg-[#070707] py-20 text-white md:py-28"
    >
      <div className="cinema-grid-bg pointer-events-none absolute inset-0 opacity-40" />

      <div className="container relative z-10">
        {/* Section Header */}
        <Reveal className="mx-auto mb-16 max-w-3xl text-center">
          <p className="mb-3 text-[11px] font-semibold uppercase tracking-[0.3em] text-neutral-400">
            Pricing &amp; <span className="text-[#E11D2E]">Services</span>
          </p>
          <h2 className="font-display text-4xl uppercase leading-[1.02] tracking-[0.02em] text-white sm:text-6xl md:text-7xl">
            High-converting packages built for creators and brands.
          </h2>
          <p className="mx-auto mt-5 max-w-2xl text-sm leading-7 text-neutral-400 sm:text-base">
            Clear pricing, bold value, and focused deliverables for every stage
            of your content journey.
          </p>
        </Reveal>

        {/* Featured Viral Content — Shorts */}
        <Reveal className="mx-auto mb-16 max-w-3xl">
          {featuredReels.map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.title}
                onMouseEnter={() => playSound("serviceCard", 0)}
                className="group relative overflow-hidden border border-white/10 bg-[#0c0c0c] p-6 transition-all duration-500 hover:border-[#E11D2E]/60 hover:shadow-[0_0_45px_rgba(225,29,46,0.14)] sm:p-10"
              >
                <div className="absolute inset-x-0 top-0 h-[2px] bg-[#E11D2E]" />
                <span className="pointer-events-none absolute right-6 top-4 font-display text-7xl text-white/[0.04] sm:text-8xl">
                  01
                </span>

                <div className="relative z-10 flex flex-col gap-6 sm:flex-row sm:items-start sm:justify-between">
                  <div className="flex items-start gap-4">
                    <span className="flex h-12 w-12 shrink-0 items-center justify-center border border-[#E11D2E]/40 bg-[#E11D2E]/10 text-[#E11D2E]">
                      <Icon className="h-5 w-5" />
                    </span>
                    <div>
                      <p className="text-[11px] font-semibold uppercase tracking-[0.28em] text-[#E11D2E]">
                        Viral Content
                      </p>
                      <h3 className="font-display mt-2 text-3xl uppercase tracking-[0.03em] text-white sm:text-4xl">
                        {item.title}
                      </h3>
                      <p className="mt-2 text-sm text-neutral-400">
                        {item.subtitle}
                      </p>
                    </div>
                  </div>
                </div>

                <div className="relative z-10 mt-8 flex flex-col gap-6 border-t border-dashed border-white/10 pt-6 sm:flex-row sm:items-end sm:justify-between">
                  <div>
                    <p className="text-[10px] font-semibold uppercase tracking-[0.3em] text-neutral-500">
                      Starting at
                    </p>
                    <p className="font-display mt-1 text-4xl tracking-wide text-white sm:text-5xl">
                      {item.price}
                    </p>
                  </div>
                  <Button
                    className="group inline-flex items-center justify-center gap-2 rounded-none bg-[#E11D2E] px-7 py-6 text-xs font-bold uppercase tracking-[0.22em] text-white transition-all duration-300 hover:bg-[#c81625]"
                    onClick={() => {
                      playSound("navConfirm");
                      onPlanSelect(item.title);
                    }}
                  >
                    Book Reel
                    <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
                  </Button>
                </div>
              </div>
            );
          })}
        </Reveal>

        {/* Graphic Design & Banners */}
        <div className="border-t border-dashed border-white/10 pt-16">
          <Reveal className="mb-12 text-center">
            <p className="text-[11px] font-semibold uppercase tracking-[0.3em] text-neutral-400">
              Graphic Design &amp; <span className="text-[#E11D2E]">Banners</span>
            </p>
            <h3 className="font-display mt-3 text-4xl uppercase tracking-[0.02em] text-white sm:text-5xl">
              High-impact banner packages with clear service details.
            </h3>
            <p className="mx-auto mt-4 max-w-2xl text-sm leading-6 text-neutral-400">
              Four clean categories with transparent banner services and a
              static item overview.
            </p>
          </Reveal>

          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            {graphicDesignCategories.map((category, idx) => {
              const num = String(idx + 1).padStart(2, "0");
              return (
                <Reveal key={category.title} delay={idx * 90}>
                  <div
                    onMouseEnter={() => playSound("creativeChime", idx)}
                    className={`group relative flex h-full flex-col border ${
                      category.highlight
                        ? "border-[#E11D2E]/50 bg-[#0d0a0b]"
                        : "border-white/10 bg-[#0a0a0a]"
                    } p-6 transition-all duration-500 hover:-translate-y-1 hover:border-[#E11D2E] hover:shadow-[0_0_30px_rgba(225,29,46,0.12)]`}
                  >
                    {category.highlight && (
                      <div className="absolute inset-x-0 top-0 h-[2px] bg-[#E11D2E]" />
                    )}

                    <div className="flex items-start justify-between gap-2">
                      <span className="text-[11px] font-semibold uppercase tracking-[0.25em] text-[#E11D2E]">
                        {num}
                      </span>
                      <div className="flex gap-1">
                        {[0, 1, 2].map((d) => (
                          <span
                            key={d}
                            className={`h-1.5 w-1.5 ${
                              d === 0 || category.highlight
                                ? "bg-[#E11D2E]"
                                : "bg-white/15"
                            }`}
                          />
                        ))}
                      </div>
                    </div>

                    <div className="mt-4">
                      <p className="text-[10px] uppercase tracking-[0.24em] text-neutral-500">
                        {category.subtitle}
                      </p>
                      <h4 className="font-display mt-3 text-2xl uppercase tracking-[0.03em] text-white">
                        {category.title}
                      </h4>
                    </div>

                    <div className="mt-5 border-y border-dashed border-white/10 py-4">
                      <p className="text-[10px] uppercase tracking-[0.28em] text-neutral-500">
                        Starting at
                      </p>
                      <p className="font-display mt-1 text-3xl tracking-wide text-white">
                        {category.price}
                      </p>
                    </div>

                    <div className="mt-5 flex-1 space-y-2 text-sm text-neutral-300">
                      {category.items.map((item) => (
                        <div
                          key={item.label}
                          className="flex items-center gap-3 border border-white/[0.06] bg-white/[0.02] px-3.5 py-2.5 text-xs tracking-wide transition-colors group-hover:border-white/10"
                        >
                          <span>{item.emoji}</span>
                          <span>{item.label}</span>
                        </div>
                      ))}
                    </div>

                    <div className="mt-6">
                      <Button
                        asChild
                        className="group inline-flex w-full items-center justify-center gap-2 rounded-none bg-[#E11D2E] px-5 py-5 text-xs font-bold uppercase tracking-[0.2em] text-white transition-all duration-300 hover:bg-[#c81625]"
                      >
                        <a
                          href={`${siteData.whatsappUrl}?text=${encodeURIComponent(
                            `Hi ${siteData.brandName}, I'm interested in your ${category.title} graphic design services!`
                          )}`}
                          target="_blank"
                          rel="noopener noreferrer"
                          onClick={() => playSound("orderSweep")}
                        >
                          Order Now
                          <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
                        </a>
                      </Button>
                    </div>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>

        {/* Video Content Package — Professional Video Package */}
        <div className="mt-20 border-t border-dashed border-white/10 pt-16">
          <Reveal className="mx-auto max-w-2xl text-center">
            <p className="text-[11px] font-semibold uppercase tracking-[0.3em] text-neutral-400">
              Video Content <span className="text-[#E11D2E]">Package</span>
            </p>
            <h3 className="font-display mt-3 text-4xl uppercase tracking-[0.02em] text-white sm:text-5xl">
              Long-term content support for brands
            </h3>
            <p className="mt-4 text-sm leading-6 text-neutral-400">
              A complete monthly video production package built to keep your
              channel stocked with fresh, high-impact content.
            </p>
          </Reveal>

          <Reveal delay={120} className="mx-auto mt-10 max-w-3xl">
            <div
              onMouseEnter={() => playSound("serviceCard", 4)}
              className="group relative overflow-hidden border border-[#E11D2E]/50 bg-[#0b0b0b] p-7 transition-all duration-500 hover:border-[#E11D2E] hover:shadow-[0_0_50px_rgba(225,29,46,0.18)] sm:p-10"
            >
              <div className="absolute inset-x-0 top-0 h-[3px] bg-[#E11D2E]" />
              <div
                className="pointer-events-none absolute -right-16 -top-16 h-64 w-64 rounded-full opacity-20 blur-[90px]"
                style={{ backgroundColor: "#E11D2E" }}
              />

              <div className="relative z-10 flex flex-col gap-6 sm:flex-row sm:items-start sm:justify-between">
                <div>
                  <span className="inline-flex border border-[#E11D2E]/40 bg-[#E11D2E]/10 px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.26em] text-[#E11D2E]">
                    {videoContentPackage.category}
                  </span>
                  <h4 className="font-display mt-4 text-3xl uppercase tracking-[0.03em] text-white sm:text-5xl">
                    {videoContentPackage.title}
                  </h4>
                  <div className="mt-5 flex flex-wrap items-baseline gap-4">
                    <p className="font-display text-5xl tracking-wide text-white sm:text-6xl">
                      {videoContentPackage.price}
                    </p>
                    <span className="border border-white/15 bg-white/[0.04] px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.2em] text-neutral-200">
                      {videoContentPackage.quantity}
                    </span>
                  </div>
                </div>

                <div className="inline-flex h-14 w-14 shrink-0 items-center justify-center bg-[#E11D2E] text-white shadow-[0_0_25px_rgba(225,29,46,0.35)]">
                  <Clapperboard className="h-7 w-7" />
                </div>
              </div>

              <div className="relative z-10 mt-8 border-t border-dashed border-white/10 pt-7">
                <Button
                  className="group inline-flex w-full items-center justify-center gap-2 rounded-none bg-[#E11D2E] px-6 py-6 text-xs font-bold uppercase tracking-[0.24em] text-white shadow-[0_0_25px_rgba(225,29,46,0.25)] transition-all duration-300 hover:bg-[#c81625] hover:shadow-[0_0_35px_rgba(225,29,46,0.4)]"
                  onClick={() => {
                    playSound("packageConfirm");
                    onPlanSelect(videoContentPackage.title);
                  }}
                >
                  Choose Package
                  <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
                </Button>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
