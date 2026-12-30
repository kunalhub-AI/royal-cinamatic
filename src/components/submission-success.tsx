import { Button } from "@/components/ui/button";
import { CheckCircle2, MessageCircle } from "lucide-react";

type SubmissionSuccessProps = {
  onDone: () => void;
  whatsappUrl?: string;
};

export default function SubmissionSuccess({
  onDone,
  whatsappUrl,
}: SubmissionSuccessProps) {
  return (
    <div className="flex flex-col items-center justify-center space-y-6 py-12 text-center">
      <CheckCircle2 className="h-24 w-24 text-accent" />
      <div className="space-y-2">
        <h2 className="font-headline text-3xl font-bold">Inquiry Sent!</h2>
        <p className="max-w-md text-muted-foreground">
          Thank you for your interest. We've received your project details and
          will be in touch within one business day to discuss the next steps.
        </p>
      </div>
      <div className="flex flex-col gap-3 sm:flex-row">
        {whatsappUrl && (
          <Button asChild className="bg-cyan-500 text-slate-950 hover:bg-cyan-400">
            <a href={whatsappUrl} target="_blank" rel="noopener noreferrer">
              <MessageCircle className="mr-2 h-4 w-4" />
              Open WhatsApp (+91 91752 12419)
            </a>
          </Button>
        )}
        <Button variant={whatsappUrl ? "outline" : "default"} onClick={onDone}>
          Done
        </Button>
      </div>
    </div>
  );
}
