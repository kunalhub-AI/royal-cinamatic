"use client";

import { useState, useTransition } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { submitInquiry } from "@/app/actions";
import { siteData } from "@/siteData";
import { useSound } from "@/components/sound-provider";
import { ChevronDown, Loader2 } from "lucide-react";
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
  DropdownMenu,
  DropdownMenuTrigger,
  DropdownMenuContent,
  DropdownMenuCheckboxItem,
} from "@/components/ui/dropdown-menu";
import SubmissionSuccess from "./submission-success";

const addOnOptions = [
  {
    value: "Thumbnail Design — ₹150 – ₹500",
    label: "Thumbnail Design — ₹150 – ₹500",
  },
  {
    value: "Script Assistance — ₹300 – ₹1,000",
    label: "Script Assistance — ₹300 – ₹1,000",
  },
  {
    value: "Extra Revisions — ₹500 – ₹1,500",
    label: "Extra Revisions — ₹500 – ₹1,500",
  },
  {
    value: "Fast Delivery (24–48 hrs) — +25% – 40%",
    label: "Fast Delivery (24–48 hrs) — +25% – 40%",
  },
  {
    value: "Motion Graphics Pack — Custom Quote",
    label: "Motion Graphics Pack — Custom Quote",
  },
];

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
    eventDate: z
      .string()
      .min(1, "Please select an event date.")
      .refine((value) => !Number.isNaN(Date.parse(value)), {
        message: "Please choose a valid date.",
      }),
    addOns: z.array(z.string()).default([]),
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
  const [isSubmitting, startSubmitTransition] = useTransition();
  const [isSuccess, setIsSuccess] = useState(false);
  const [submitTimestamps, setSubmitTimestamps] = useState<number[]>([]);
  const recentSubmissions = submitTimestamps.filter(
    (timestamp) => Date.now() - timestamp <= 60_000
  );
  const isRateLimited = recentSubmissions.length >= 5;
  const { toast } = useToast();
  const { playSound } = useSound();
  const today = new Date().toISOString().split("T")[0];

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      name: "",
      email: "",
      phone: "",
      eventDate: today,
      addOns: [],
      description: "",
    },
  });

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

    const lines = [
      `Hi ${siteData.brandName}, I would like to submit a project inquiry:`,
      `Plan: ${planName}`,
      `Name: ${values.name}`,
      values.phone ? `Phone: ${values.phone}` : "",
      values.email ? `Email: ${values.email}` : "",
      `Event Date: ${values.eventDate}`,
      values.addOns.length > 0 ? `Add-Ons: ${values.addOns.join(", ")}` : "",
      `Description: ${values.description}`,
    ].filter(Boolean);

    playSound("contactNotify");
    const whatsappUrl = `${siteData.whatsappUrl}?text=${encodeURIComponent(lines.join("\n"))}`;
    const popup = window.open(whatsappUrl, "_blank", "noopener,noreferrer");
    if (!popup) {
      window.location.assign(whatsappUrl);
    }

    startSubmitTransition(async () => {
      try {
        await submitInquiry({ ...values, planName });
      } catch {
        // WhatsApp redirection already handles the customer enquiry
      }
      setSubmitTimestamps([...recent, now]);
      setIsSuccess(true);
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
      <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto rounded-none border border-white/15 bg-[#0a0a0a] text-white">
        {isSuccess ? (
          <SubmissionSuccess onDone={() => handleClose(false)} />
        ) : (
          <>
            <DialogHeader>
              <DialogTitle className="font-display text-3xl uppercase tracking-[0.03em] text-white">
                Project Inquiry: {planName}
              </DialogTitle>
              <DialogDescription className="text-neutral-400">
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
                  name="eventDate"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Event Date</FormLabel>
                      <FormDescription>
                        Choose the date of your event so we can plan the
                        schedule.
                      </FormDescription>
                      <FormControl>
                        <Input
                          type="date"
                          min={today}
                          {...field}
                          value={field.value || today}
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name="addOns"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Add-On Services</FormLabel>
                      <FormDescription>
                        Select one or more add-on services for your project.
                      </FormDescription>
                      <FormControl>
                        <DropdownMenu>
                          <DropdownMenuTrigger asChild>
                            <Button
                              variant="outline"
                              className="w-full justify-between text-left"
                            >
                              <span className="truncate">
                                {field.value?.length
                                  ? `${field.value.length} selected`
                                  : "Select add-on services"}
                              </span>
                              <ChevronDown className="h-4 w-4 opacity-50" />
                            </Button>
                          </DropdownMenuTrigger>
                          <DropdownMenuContent
                            align="start"
                            className="w-full max-w-xl"
                          >
                            {addOnOptions.map((option) => {
                              const isSelected = field.value?.includes(
                                option.value
                              );
                              return (
                                <DropdownMenuCheckboxItem
                                  key={option.value}
                                  checked={isSelected}
                                  onCheckedChange={(checked) => {
                                    const currentValues = field.value || [];
                                    const nextValues = checked
                                      ? [...currentValues, option.value]
                                      : currentValues.filter(
                                          (value) => value !== option.value
                                        );
                                    field.onChange(nextValues);
                                  }}
                                >
                                  {option.label}
                                </DropdownMenuCheckboxItem>
                              );
                            })}
                          </DropdownMenuContent>
                        </DropdownMenu>
                      </FormControl>
                      <FormMessage />
                      <p className="mt-2 text-sm text-muted-foreground">
                        Open the menu and toggle services with the checkbox.
                      </p>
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
                  className="w-full rounded-none bg-[#E11D2E] py-6 text-xs font-bold uppercase tracking-[0.22em] text-white hover:bg-[#c81625]"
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
