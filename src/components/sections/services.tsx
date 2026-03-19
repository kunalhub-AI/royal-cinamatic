import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { CheckCircle2 } from "lucide-react";

const servicePlans = [
  {
    name: "Short Form Content",
    description: "Perfect for viral social media reels and engaging shorts.",
    features: ["Up to 60 seconds", "Vertical Format (9:16)", "2 Revision Rounds", "Color Grading & Sound Design"],
  },
  {
    name: "Commercial Spot",
    description: "High-production value for your brand's message.",
    features: ["Full HD/4K Delivery", "Professional Scripting", "Advanced Lighting Setup", "Licensed Music"],
  },
  {
    name: "Event Coverage",
    description: "Capturing the essence of your special occasions.",
    features: ["Multi-camera setup", "Highlight Reel + Full Film", "Drone Footage (optional)", "Professional Audio Recording"],
  },
];

type ServicesSectionProps = {
  onPlanSelect: (planName: string) => void;
};

export default function ServicesSection({ onPlanSelect }: ServicesSectionProps) {
  return (
    <section id="services" className="bg-card py-16 md:py-24">
      <div className="container">
        <div className="mx-auto mb-12 max-w-3xl text-center">
          <h2 className="font-headline text-4xl font-bold md:text-5xl">Our Services</h2>
          <p className="mt-4 text-lg text-muted-foreground">
            Choose a package that fits your vision, or contact us for a custom quote.
          </p>
        </div>
        <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
          {servicePlans.map((plan) => (
            <Card key={plan.name} className="flex flex-col border-border/80 transition-shadow duration-300 hover:shadow-2xl hover:shadow-accent/10">
              <CardHeader>
                <CardTitle className="font-headline text-2xl">{plan.name}</CardTitle>
                <CardDescription className="pt-2">{plan.description}</CardDescription>
              </CardHeader>
              <CardContent className="flex-1">
                <ul className="space-y-3">
                  {plan.features.map((feature) => (
                    <li key={feature} className="flex items-center gap-3">
                      <CheckCircle2 className="h-5 w-5 text-accent" />
                      <span className="text-foreground/90">{feature}</span>
                    </li>
                  ))}
                </ul>
              </CardContent>
              <CardFooter>
                <Button className="w-full bg-primary/90 hover:bg-primary text-primary-foreground" onClick={() => onPlanSelect(plan.name)}>
                  Start a Project
                </Button>
              </CardFooter>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
