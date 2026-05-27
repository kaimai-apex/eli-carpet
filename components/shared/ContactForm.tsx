"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { Loader2, CheckCircle2 } from "lucide-react";
import { business } from "@/lib/business";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Checkbox } from "@/components/ui/checkbox";

const schema = z.object({
  name: z.string().min(2, "Name is required"),
  email: z.string().email("Valid email required"),
  phone: z.string().min(10, "Valid phone required"),
  message: z.string().min(10, "Please include a message"),
  marketingOptIn: z.boolean(),
  honeypot: z.string().max(0),
});

type FormData = z.infer<typeof schema>;

export function ContactForm() {
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState("");

  const {
    register,
    handleSubmit,
    setValue,
    watch,
    formState: { errors, isSubmitting },
  } = useForm<FormData>({
    resolver: zodResolver(schema),
    defaultValues: { marketingOptIn: false, honeypot: "" },
  });

  const marketingOptIn = watch("marketingOptIn");

  const onSubmit = async (data: FormData) => {
    setError("");
    try {
      const res = await fetch("/api/leads", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ type: "contact", ...data }),
      });
      if (!res.ok) throw new Error("Failed to submit");
      setSubmitted(true);
    } catch {
      setError("Something went wrong. Please call us directly.");
    }
  };

  if (submitted) {
    return (
      <div className="rounded-2xl bg-accent/10 p-8 text-center">
        <CheckCircle2 className="h-12 w-12 text-accent mx-auto mb-4" />
        <h3 className="font-heading text-xl font-bold text-primary mb-2">
          Message sent!
        </h3>
        <p className="text-muted">
          We&apos;ll get back to you soon. Call{" "}
          <a href={`tel:+1${business.phoneRaw}`} className="text-accent font-semibold">
            {business.phone}
          </a>{" "}
          for immediate help.
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
      <input type="text" {...register("honeypot")} className="hidden" tabIndex={-1} autoComplete="off" />

      <div>
        <Label htmlFor="contact-name">Full name *</Label>
        <Input id="contact-name" {...register("name")} className="mt-1.5" />
        {errors.name && <p className="text-red-600 text-sm mt-1">{errors.name.message}</p>}
      </div>

      <div className="grid sm:grid-cols-2 gap-4">
        <div>
          <Label htmlFor="contact-email">Email *</Label>
          <Input id="contact-email" type="email" {...register("email")} className="mt-1.5" />
          {errors.email && <p className="text-red-600 text-sm mt-1">{errors.email.message}</p>}
        </div>
        <div>
          <Label htmlFor="contact-phone">Phone *</Label>
          <Input id="contact-phone" type="tel" {...register("phone")} className="mt-1.5" />
          {errors.phone && <p className="text-red-600 text-sm mt-1">{errors.phone.message}</p>}
        </div>
      </div>

      <div>
        <Label htmlFor="contact-message">Message *</Label>
        <Textarea id="contact-message" {...register("message")} className="mt-1.5" rows={5} />
        {errors.message && <p className="text-red-600 text-sm mt-1">{errors.message.message}</p>}
      </div>

      <div className="flex items-start gap-3">
        <Checkbox
          id="contact-marketingOptIn"
          checked={marketingOptIn}
          onCheckedChange={(checked) => setValue("marketingOptIn", checked === true)}
        />
        <label htmlFor="contact-marketingOptIn" className="text-xs text-muted leading-relaxed cursor-pointer">
          By checking this box, I agree to receive marketing text messages and promotional offers from {business.displayName} at the phone number provided. Message frequency varies. Message and data rates may apply. Reply STOP to opt out. Consent is not a condition of purchase.
        </label>
      </div>

      {error && <p className="text-red-600 text-sm">{error}</p>}

      <Button type="submit" size="lg" className="w-full" disabled={isSubmitting}>
        {isSubmitting ? (
          <>
            <Loader2 className="h-4 w-4 animate-spin" /> Sending...
          </>
        ) : (
          "Send Message"
        )}
      </Button>
    </form>
  );
}
