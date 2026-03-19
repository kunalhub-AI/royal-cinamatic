import Image from "next/image";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { PlaceHolderImages } from "@/lib/placeholder-images";
import { Film } from "lucide-react";
import { cn } from "@/lib/utils";

const reels = PlaceHolderImages.filter((img) => img.id.startsWith("reel-"));
const reelDetails = [
  { title: "Urban Nights", description: "A vibrant journey through the city after dark." },
  { title: "Acoustic Soul", description: "An intimate live performance session." },
  { title: "Coastal Dreams", description: "Breathtaking aerials of the pacific coastline." },
  { title: "The Getaway", description: "High-octane action sequence from a short film." },
  { title: "Everlasting Vows", description: "Capturing the magic of a once-in-a-lifetime event." },
  { title: "Culinary Art", description: "A visual feast for a high-end restaurant." },
];

type ReelsSectionProps = {
  animationState: "typing" | "revealing" | "done";
};

export default function ReelsSection({ animationState }: ReelsSectionProps) {
  return (
    <section id="reels" className="py-16 md:py-24">
      <div className="container">
        <div className="mx-auto mb-12 max-w-3xl text-center">
          <h2 className={cn(
              "font-headline text-4xl font-bold md:text-5xl transition-colors duration-1000",
              animationState !== 'done' ? 'text-background' : 'text-foreground'
            )}>Our Work</h2>
          <p className="mt-4 text-lg text-muted-foreground">
            A collection of moments we've crafted. Each project is a unique story told through our lens.
          </p>
        </div>
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {reels.map((reel, index) => (
            <Card key={reel.id} className="group overflow-hidden transition-transform duration-300 ease-in-out hover:-translate-y-2 hover:shadow-2xl hover:shadow-primary/20">
              <CardHeader className="p-0">
                <div className="relative aspect-video overflow-hidden">
                  <Image
                    src={reel.imageUrl}
                    alt={reel.description}
                    width={600}
                    height={400}
                    className="object-cover transition-transform duration-300 ease-in-out group-hover:scale-105"
                    data-ai-hint={reel.imageHint}
                  />
                  <div className="absolute inset-0 flex items-center justify-center bg-black/40 opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                    <Film className="h-12 w-12 text-white/80" />
                  </div>
                </div>
              </CardHeader>
              <CardContent className="p-6">
                <CardTitle className="font-headline text-xl">{reelDetails[index]?.title || "Project Title"}</CardTitle>
                <CardDescription className="mt-2 text-muted-foreground">{reelDetails[index]?.description || "A short description of the project."}</CardDescription>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
