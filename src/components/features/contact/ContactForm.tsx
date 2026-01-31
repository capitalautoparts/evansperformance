"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { Button } from "@/components/ui/Button";
import { Input, Textarea, Select } from "@/components/ui/Input";
import { CheckCircle } from "lucide-react";

const contactSchema = z.object({
  name: z.string().min(2, "Name must be at least 2 characters"),
  email: z.string().email("Please enter a valid email address"),
  phone: z.string().min(10, "Please enter a valid phone number"),
  service: z.string().min(1, "Please select a service"),
  location: z.string().optional(),
  message: z.string().min(10, "Message must be at least 10 characters"),
  honeypot: z.string().max(0), // Spam protection
});

type ContactFormData = z.infer<typeof contactSchema>;

const serviceOptions = [
  { value: "", label: "Select a service..." },
  { value: "diesel-repair", label: "Diesel Repair" },
  { value: "general-repair", label: "General Auto Repair" },
  { value: "brake-service", label: "Brake Service" },
  { value: "engine-diagnostics", label: "Engine Diagnostics" },
  { value: "custom-paint", label: "Custom Paint & Bodywork" },
  { value: "vehicle-restoration", label: "Vehicle Restoration" },
  { value: "oil-change", label: "Oil Change & Maintenance" },
  { value: "exhaust", label: "Exhaust Systems" },
  { value: "suspension", label: "Suspension & Steering" },
  { value: "transmission", label: "Transmission Service" },
  { value: "fleet-maintenance", label: "Fleet Maintenance" },
  { value: "other", label: "Other" },
];

const locationOptions = [
  { value: "", label: "Select your area..." },
  // Dundas
  { value: "winchester", label: "Winchester (North Dundas)" },
  { value: "morrisburg", label: "Morrisburg (South Dundas)" },
  { value: "chesterville", label: "Chesterville (North Dundas)" },
  { value: "iroquois", label: "Iroquois (South Dundas)" },
  // Stormont
  { value: "long-sault", label: "Long Sault (South Stormont)" },
  { value: "ingleside", label: "Ingleside (South Stormont)" },
  { value: "finch", label: "Finch (North Stormont)" },
  // Glengarry
  { value: "alexandria", label: "Alexandria (North Glengarry)" },
  { value: "lancaster", label: "Lancaster (South Glengarry)" },
  { value: "maxville", label: "Maxville (North Glengarry)" },
  // Other options
  { value: "other-dundas", label: "Other - Dundas" },
  { value: "other-stormont", label: "Other - Stormont" },
  { value: "other-glengarry", label: "Other - Glengarry" },
  // Prescott-Russell
  { value: "embrun", label: "Embrun (Russell Township)" },
  { value: "russell", label: "Russell (Russell Township)" },
  { value: "limoges", label: "Limoges (Russell Township)" },
  { value: "other-russell", label: "Other - Russell Township" },
];

interface ContactFormProps {
  variant?: "default" | "compact";
  defaultService?: string;
  defaultLocation?: string;
}

export function ContactForm({
  variant = "default",
  defaultService = "",
  defaultLocation = "",
}: ContactFormProps) {
  const [isSubmitted, setIsSubmitted] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
    reset,
  } = useForm<ContactFormData>({
    resolver: zodResolver(contactSchema),
    defaultValues: {
      service: defaultService,
      location: defaultLocation,
      honeypot: "",
    },
  });

  const onSubmit = async (data: ContactFormData) => {
    // Don't submit if honeypot is filled (spam)
    if (data.honeypot) return;

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });

      if (response.ok) {
        setIsSubmitted(true);
        reset();
      }
    } catch (error) {
      console.error("Form submission error:", error);
    }
  };

  if (isSubmitted) {
    return (
      <div className="text-center py-12">
        <CheckCircle className="w-16 h-16 text-green-500 mx-auto mb-4" />
        <h3 className="text-2xl font-bold text-gray-900 mb-2">
          Thank You!
        </h3>
        <p className="text-gray-600">
          We&apos;ve received your message and will get back to you within 24 hours.
        </p>
        <Button
          variant="outline"
          className="mt-6"
          onClick={() => setIsSubmitted(false)}
        >
          Send Another Message
        </Button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
      {/* Honeypot field - hidden from users */}
      <input
        type="text"
        {...register("honeypot")}
        className="hidden"
        tabIndex={-1}
        autoComplete="off"
      />

      <div className={variant === "compact" ? "space-y-4" : "grid md:grid-cols-2 gap-5"}>
        <Input
          label="Full Name"
          placeholder="John Smith"
          error={errors.name?.message}
          {...register("name")}
        />
        <Input
          label="Email Address"
          type="email"
          placeholder="john@example.com"
          error={errors.email?.message}
          {...register("email")}
        />
      </div>

      <div className={variant === "compact" ? "space-y-4" : "grid md:grid-cols-2 gap-5"}>
        <Input
          label="Phone Number"
          type="tel"
          placeholder="(613) 555-0123"
          error={errors.phone?.message}
          {...register("phone")}
        />
        <Select
          label="Service Needed"
          options={serviceOptions}
          error={errors.service?.message}
          {...register("service")}
        />
      </div>

      <Select
        label="Your Location"
        options={locationOptions}
        error={errors.location?.message}
        {...register("location")}
      />

      <Textarea
        label="Message"
        placeholder="Tell us about your vehicle repair needs..."
        rows={variant === "compact" ? 3 : 5}
        error={errors.message?.message}
        {...register("message")}
      />

      <Button
        type="submit"
        variant="primary"
        size="lg"
        className="w-full"
        isLoading={isSubmitting}
      >
        {isSubmitting ? "Sending..." : "Request Free Quote"}
      </Button>

      <p className="text-sm text-gray-500 text-center">
        We&apos;ll respond within 24 hours. For emergencies, call us directly.
      </p>
    </form>
  );
}
