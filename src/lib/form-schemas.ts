import { z } from "zod";

const text = z.string().trim().min(1, "Required");

export const contactFormSchema = z.object({
  name: text.max(120),
  phone: z
    .string()
    .trim()
    .regex(/^[+\d\s()-]{7,20}$/, "Enter a valid phone number"),
  email: z.string().trim().email("Enter a valid email").or(z.literal("")),
  subject: z.string().trim().max(120),
  message: text.min(5, "Please add a short message").max(2000),
  consent: z.literal(true, { message: "Please accept the privacy policy" }),
  company: z.string().max(0).optional(), // honeypot
});

export type ContactFormInput = z.infer<typeof contactFormSchema>;

export const donateFormSchema = z.object({
  causeSlug: text,
  frequency: z.enum(["one-time", "monthly"]),
  amount: z.number().int().min(101, "Minimum ₹101").max(10000000),
  donorName: text.max(120),
  email: z.string().trim().email("Enter a valid email"),
  phone: z
    .string()
    .trim()
    .regex(/^[+\d\s()-]{7,20}$/, "Enter a valid phone number"),
  want80G: z.boolean(),
  pan: z
    .string()
    .trim()
    .toUpperCase()
    .refine(
      (v) => v === "" || /^[A-Z]{5}[0-9]{4}[A-Z]$/.test(v),
      "Enter a valid 10-character PAN (e.g. ABCDE1234F)",
    ),
  city: z.string().trim().max(80),
  paymentMethod: z.enum(["upi", "card", "netbanking"]),
  gotra: z.string().trim().max(80),
  sankalpNote: z.string().trim().max(300),
  company: z.string().max(0).optional(),
}).refine((data) => !data.want80G || data.pan.length === 10, {
  message: "PAN is required for 80G tax-exemption certificate",
  path: ["pan"],
});

export type DonateFormInput = z.infer<typeof donateFormSchema>;

export const volunteerFormSchema = z.object({
  name: text.max(120),
  phone: z
    .string()
    .trim()
    .regex(/^[+\d\s()-]{7,20}$/, "Enter a valid phone number"),
  email: z.string().trim().email("Enter a valid email"),
  cityArea: text.max(120),
  sevaArea: text,
  availability: text,
  skills: z.string().trim().max(500),
  consent: z.literal(true, { message: "Please accept the volunteer guidelines" }),
  company: z.string().max(0).optional(),
});

export type VolunteerFormInput = z.infer<typeof volunteerFormSchema>;

export const rsvpFormSchema = z.object({
  eventSlug: text,
  name: text.max(120),
  phone: z
    .string()
    .trim()
    .regex(/^[+\d\s()-]{7,20}$/, "Enter a valid phone number"),
  email: z.string().trim().email("Enter a valid email").or(z.literal("")),
  passes: z.number().int().min(1).max(10),
  prasadPreference: z.enum(["none", "sattvic-prasad", "special-seva"]),
  company: z.string().max(0).optional(),
});

export type RsvpFormInput = z.infer<typeof rsvpFormSchema>;
