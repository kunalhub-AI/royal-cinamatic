"use client";

import { useState, useTransition } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { getAiConcept, submitInquiry } from "@/app/actions";
import { WandSparkles, Loader2 } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from "@/components/ui/dialog";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormDescription,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import SubmissionSuccess from "./submission-success";

const formSchema = z
  .object({
    name: z.string().min(2, "Name must be at least 2 characters."),
    email: z
      .string()
      .email("Please enter a valid email.")
      .optional()
      .or(z.literal("")),
    phone: z
      .string()
      .optional()
      .or(z.literal(""))
      .superRefine((value, ctx) => {
        if (value) {
          const normalized = value.replace(/[-\s]/g, "");
          const isValidIndianPhone = /^(?:\+91|0)?[6-9]\d{9}$/.test(normalized);
          if (!isValidIndianPhone) {
            ctx.addIssue({
              code: z.ZodIssueCode.custom,
              message: "Please enter a valid phone number, like 98765 43210.",
            });
          }
        }
      }),
    videoType: z
      .string({ required_error: "Please select a video type." })
      .min(1, "Please select a video type."),
    description: z
      .string()
      .min(10, "Description must be at least 10 characters."),
  })
  .refine((data) => data.email || data.phone, {
    message: "Either email or phone number is required.",
    path: ["phone"],
  });

type InquiryFormProps = {
  isOpen: boolean;
  onOpenChange: (isOpen: boolean) => void;
  planName: string;
};

export default function InquiryForm({
  isOpen,
  onOpenChange,
  planName,
}: InquiryFormProps) {
  const [isAiLoading, startAiTransition] = useTransition();
  const [isSubmitting, startSubmitTransition] = useTransition();
  const [isSuccess, setIsSuccess] = useState(false);
  const [submitTimestamps, setSubmitTimestamps] = useState<number[]>([]);
  const recentSubmissions = submitTimestamps.filter(
    (timestamp) => Date.now() - timestamp <= 60_000
  );
  const isRateLimited = recentSubmissions.length >= 5;
  const { toast } = useToast();

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      name: "",
      email: "",
      phone: "",
      videoType: "",
      description: "",
    },
  });

  const handleAiSuggest = () => {
    const { videoType, description } = form.getValues();
    if (!videoType || description.length < 10) {
      toast({
        variant: "destructive",
        title: "Missing Information",
        description:
          "Please select a video type and write a short description (min. 10 characters) first.",
      });
      return;
    }
    startAiTransition(async () => {
      const result = await getAiConcept(videoType, description);
      if (result.concept) {
        const currentDescription = form.getValues("description");
        form.setValue(
          "description",
          `${currentDescription}\\n\\n---\\nAI Suggestion:\\n${result.concept}`
        );
      } else if (result.error) {
        toast({
          variant: "destructive",
          title: "AI Error",
          description: result.error,
        });
      }
    });
  };

  const onSubmit = (values: z.infer<typeof formSchema>) => {
    const now = Date.now();
    const recent = submitTimestamps.filter(
      (timestamp) => now - timestamp <= 60_000
    );

    if (recent.length >= 5) {
      toast({
        variant: "destructive",
        title: "Rate limit reached",
        description: "Please wait one minute before submitting again.",
      });
      return;
    }

    startSubmitTransition(async () => {
      const result = await submitInquiry({ ...values, planName });
      if (result.success) {
        setSubmitTimestamps([...recent, now]);
        setIsSuccess(true);
      } else {
        toast({
          variant: "destructive",
          title: "Submission Failed",
          description:
            result.error || "Something went wrong. Please try again.",
        });
      }
    });
  };

  const handleClose = (open: boolean) => {
    onOpenChange(open);
    if (!open) {
      // Allow animation to finish before resetting state
      setTimeout(() => {
        form.reset();
        setIsSuccess(false);
      }, 300);
    }
  };

  return (
    <Dialog open={isOpen} onOpenChange={handleClose}>
      <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
        {isSuccess ? (
          <SubmissionSuccess onDone={() => handleClose(false)} />
        ) : (
          <>
            <DialogHeader>
              <DialogTitle className="font-headline text-3xl">
                Project Inquiry: {planName}
              </DialogTitle>
              <DialogDescription>
                Tell us about your project. We'll get back to you within 24
                hours.
              </DialogDescription>
            </DialogHeader>
            <Form {...form}>
              <form
                onSubmit={form.handleSubmit(onSubmit)}
                className="space-y-6 pt-4"
              >
                <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
                  <FormField
                    control={form.control}
                    name="name"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Full Name</FormLabel>
                        <FormControl>
                          <Input placeholder="John Doe" {...field} />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  <FormField
                    control={form.control}
                    name="phone"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Phone Number</FormLabel>
                        <FormControl>
                          <Input placeholder="+91 98765 43210" {...field} />
                        </FormControl>
                        <FormDescription>
                          Optional if you provide email. Use a valid Indian
                          number like +91 98765 43210.
                        </FormDescription>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                </div>
                <FormField
                  control={form.control}
                  name="email"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Email Address (Optional)</FormLabel>
                      <FormControl>
                        <Input placeholder="john.doe@email.com" {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name="videoType"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Type of Video</FormLabel>
                      <Select
                        onValueChange={field.onChange}
                        defaultValue={field.value}
                      >
                        <FormControl>
                          <SelectTrigger>
                            <SelectValue placeholder="Select a video type" />
                          </SelectTrigger>
                        </FormControl>
                        <SelectContent>
                          <SelectItem value="Commercial">Commercial</SelectItem>
                          <SelectItem value="Event">Event</SelectItem>
                          <SelectItem value="Short Film">Short Film</SelectItem>
                          <SelectItem value="Music Video">
                            Music Video
                          </SelectItem>
                          <SelectItem value="Documentary">
                            Documentary
                          </SelectItem>
                          <SelectItem value="Social Media Content">
                            Social Media Content
                          </SelectItem>
                        </SelectContent>
                      </Select>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name="description"
                  render={({ field }) => (
                    <FormItem>
                      <div className="flex items-center justify-between">
                        <FormLabel>Project Description</FormLabel>
                        {/* <Button type="button" variant="ghost" size="sm" onClick={handleAiSuggest} disabled={isAiLoading}>
                        {isAiLoading ? (
                          <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                        ) : (
                          <WandSparkles className="mr-2 h-4 w-4 text-accent" />
                        )}
                        Suggest a Concept
                      </Button> */}
                      </div>
                      <FormControl>
                        <Textarea
                          placeholder="Describe your vision, goals, and any specific requirements..."
                          rows={5}
                          {...field}
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <Button
                  type="submit"
                  className="w-full"
                  disabled={isSubmitting || isRateLimited}
                >
                  {isSubmitting && (
                    <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                  )}
                  Submit Inquiry
                </Button>
                {isRateLimited && (
                  <p className="text-sm text-destructive">
                    You can send up to 5 inquiries per minute. Please wait a bit
                    before sending another.
                  </p>
                )}
              </form>
            </Form>
          </>
        )}
      </DialogContent>
    </Dialog>
  );
}
