import { Button } from "@/components/ui/button";
import { CheckCircle2 } from "lucide-react";

type SubmissionSuccessProps = {
  onDone: () => void;
};

export default function SubmissionSuccess({ onDone }: SubmissionSuccessProps) {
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
      <Button onClick={onDone}>Done</Button>
    </div>
  );
}
