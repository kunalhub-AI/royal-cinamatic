import { Button } from "@/components/ui/button";
import { siteData } from "@/siteData";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  ArrowRight,
  Clapperboard,
  Sparkles,
} from "lucide-react";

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
  return (
    <section id="services" className="bg-[#111827] py-16 md:py-24 text-white">
      <div className="container">
        <div className="mx-auto mb-12 max-w-3xl text-center">
          <p className="mb-4 inline-flex rounded-full bg-white/5 px-4 py-2 text-sm uppercase tracking-[0.24em] text-slate-300">
            Pricing & Services
          </p>
          <h2 className="font-headline text-4xl font-bold leading-tight md:text-5xl">
            High-converting packages built for creators and brands.
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-base text-slate-400">
            Clear pricing, bold value, and focused deliverables for every stage
            of your content journey.
          </p>
        </div>

        <div className="mx-auto mb-12 grid max-w-2xl gap-6">
          {featuredReels.map((item) => {
            const Icon = item.icon;
            return (
              <Card
                key={item.title}
                className="group relative overflow-hidden border border-gray-700 bg-white/5 backdrop-blur-md transition-all duration-300 hover:-translate-y-1 hover:scale-[1.015] hover:shadow-[0_0_20px_rgba(6,182,212,0.18)]"
              >
                <div className="absolute inset-0 bg-gradient-to-br from-cyan-500/5 via-slate-950/40 to-transparent opacity-80" />
                <div className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-fuchsia-500 via-violet-500 to-cyan-400 opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
                <CardHeader className="relative z-10 flex items-start gap-4">
                  <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-white/5 text-cyan-400 shadow-inner shadow-cyan-500/10">
                    <Icon className="h-6 w-6" />
                  </span>
                  <div>
                    <div className="mb-2 inline-flex rounded-full bg-white/5 px-3 py-1 text-xs uppercase tracking-[0.24em] text-slate-300">
                      Viral Content
                    </div>
                    <CardTitle className="text-2xl font-semibold text-white">
                      {item.title}
                    </CardTitle>
                    <CardDescription className="mt-2 text-sm text-slate-400">
                      {item.subtitle}
                    </CardDescription>
                  </div>
                </CardHeader>
                <CardContent className="relative z-10 mt-6 flex flex-col gap-6 pb-6 md:flex-row md:items-end md:justify-between">
                  <div>
                    <p className="text-xs uppercase tracking-[0.3em] text-slate-400">
                      Starting at
                    </p>
                    <p className="mt-2 text-3xl font-extrabold text-white">
                      {item.price}
                    </p>
                  </div>
                  <Button
                    className="group inline-flex items-center justify-center gap-2 rounded-full bg-cyan-500 px-5 py-3 text-sm font-semibold text-slate-950 shadow-lg shadow-cyan-500/20 transition-all duration-300 hover:bg-cyan-400 hover:shadow-[0_20px_40px_rgba(6,182,212,0.18)]"
                    onClick={() => onPlanSelect(item.title)}
                  >
                    Book Reel
                    <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
                  </Button>
                </CardContent>
              </Card>
            );
          })}
        </div>

        <div className="mt-12 rounded-[2rem] border border-gray-700 bg-[#0f172a] p-6 md:p-8">
          <div className="mb-8 text-center">
            <p className="text-sm uppercase tracking-[0.28em] text-cyan-400">
              Graphic Design & Banners
            </p>
            <h3 className="mt-3 text-3xl font-semibold text-white md:text-4xl">
              High-impact banner packages with clear service details.
            </h3>
            <p className="mx-auto mt-4 max-w-2xl text-sm leading-6 text-slate-400">
              Four clean categories with transparent banner services and a
              static item overview.
            </p>
          </div>

          <div className="grid gap-6 lg:grid-cols-4">
            {graphicDesignCategories.map((category) => {
              const highlightClasses = category.highlight
                ? "border-transparent bg-gradient-to-br from-cyan-500/20 via-slate-950/70 to-slate-950/90 p-[1px]"
                : "border-gray-700 bg-white/5";
              return (
                <div
                  key={category.title}
                  className={`group overflow-hidden rounded-3xl border ${highlightClasses} transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_0_20px_rgba(6,182,212,0.16)]`}
                >
                  <div className="h-full rounded-3xl bg-[#0f172a] p-6">
                    <div className="flex items-start justify-between gap-4">
                      <div>
                        <p className="text-xs uppercase tracking-[0.35em] text-slate-400">
                          {category.subtitle}
                        </p>
                        <h4 className="mt-4 text-2xl font-semibold text-white">
                          {category.title}
                        </h4>
                      </div>
                    </div>

                    <div className="mt-6 rounded-3xl border border-slate-800 bg-slate-950/40 p-4">
                      <p className="text-xs uppercase tracking-[0.32em] text-slate-400">
                        Starting at
                      </p>
                      <p className="mt-2 text-2xl font-extrabold text-white">
                        {category.price}
                      </p>
                    </div>

                    <div className="mt-6 space-y-3 text-sm text-slate-200">
                      {category.items.map((item) => (
                        <div
                          key={item.label}
                          className="flex items-center justify-between rounded-2xl border border-slate-800 bg-white/5 px-4 py-3"
                        >
                          <span className="flex items-center gap-3">
                            <span>{item.emoji}</span>
                            <span>{item.label}</span>
                          </span>
                        </div>
                      ))}
                    </div>

                    <div className="mt-6">
                      <Button
                        asChild
                        className="group inline-flex w-full items-center justify-center gap-2 rounded-full bg-cyan-500 px-5 py-3 text-sm font-semibold text-slate-950 shadow-lg shadow-cyan-500/20 transition-all duration-300 hover:bg-cyan-400 hover:shadow-[0_20px_40px_rgba(6,182,212,0.18)]"
                      >
                        <a
                          href={`${siteData.whatsappUrl}?text=${encodeURIComponent(`Hi ${siteData.brandName}, I'm interested in your ${category.title} graphic design services!`)}`}
                          target="_blank"
                          rel="noreferrer"
                        >
                          Order Now
                          <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
                        </a>
                      </Button>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        <div className="mt-16 rounded-3xl border border-gray-700 bg-[#1f2937] px-5 py-8 md:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <p className="text-sm uppercase tracking-[0.28em] text-cyan-400">
              {videoContentPackage.category}
            </p>
            <h3 className="mt-3 text-3xl font-semibold text-white">
              Long-term content support for brands
            </h3>
            <p className="mt-3 text-sm leading-6 text-slate-400">
              A complete monthly video production package built to keep your
              channel stocked with fresh, high-impact content.
            </p>
          </div>

          <div className="mx-auto mt-10 max-w-2xl">
            <div className="group relative overflow-hidden rounded-3xl border border-cyan-500/30 bg-white/5 p-6 backdrop-blur-md transition-all duration-300 hover:-translate-y-1 hover:border-cyan-400/50 hover:shadow-[0_0_30px_rgba(6,182,212,0.22)] sm:p-8">
              <div className="absolute inset-0 bg-gradient-to-br from-cyan-500/10 via-slate-950/40 to-transparent opacity-80" />
              <div className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-cyan-400 via-sky-400 to-cyan-500" />
              <div className="relative z-10 flex flex-col gap-6 sm:flex-row sm:items-start sm:justify-between">
                <div>
                  <span className="inline-flex rounded-full bg-cyan-500/10 px-3 py-1 text-xs uppercase tracking-[0.24em] text-cyan-300">
                    {videoContentPackage.category}
                  </span>
                  <h4 className="mt-4 text-2xl font-semibold uppercase tracking-wide text-white sm:text-3xl">
                    {videoContentPackage.title}
                  </h4>
                  <p className="mt-4 text-4xl font-extrabold tracking-tight text-white sm:text-5xl">
                    {videoContentPackage.price}
                  </p>
                  <p className="mt-3 inline-flex items-center rounded-full border border-cyan-400/20 bg-slate-950/50 px-4 py-1.5 text-sm font-medium text-cyan-200">
                    {videoContentPackage.quantity}
                  </p>
                </div>
                <div className="inline-flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-cyan-500 text-slate-950 shadow-lg shadow-cyan-500/25">
                  <Clapperboard className="h-7 w-7" />
                </div>
              </div>
              <div className="relative z-10 mt-8">
                <Button
                  className="group w-full inline-flex items-center justify-center gap-2 rounded-full bg-cyan-500 px-6 py-3.5 text-sm font-semibold text-slate-950 shadow-lg shadow-cyan-500/20 transition-all duration-300 hover:bg-cyan-400 hover:shadow-[0_20px_40px_rgba(6,182,212,0.22)]"
                  onClick={() => onPlanSelect(videoContentPackage.title)}
                >
                  Choose Package
                  <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
                </Button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
