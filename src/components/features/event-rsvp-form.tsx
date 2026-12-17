"use client";

import { CheckCircle2, Ticket } from "lucide-react";
import { useState } from "react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import type { RsvpFormInput } from "@/lib/form-schemas";
import { submitForm } from "@/lib/forms";
import type { Site } from "@/lib/schema";

type EventRsvpFormProps = {
  eventSlug: string;
  eventTitle: string;
  passPriceInr: number;
  copy: Site["pages"]["events"]["rsvp"];
  endpoint: string;
};

export function EventRsvpForm({
  eventSlug,
  eventTitle,
  passPriceInr,
  copy,
  endpoint,
}: EventRsvpFormProps) {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [passes, setPasses] = useState(2);
  const [prasadPreference, setPrasadPreference] = useState<"none" | "sattvic-prasad" | "special-seva">(
    "sattvic-prasad",
  );
  const [error, setError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const [ticketRef, setTicketRef] = useState<string | null>(null);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError(null);
    const payload: RsvpFormInput = {
      eventSlug,
      name,
      phone,
      email,
      passes,
      prasadPreference,
      company: "",
    };

    const { rsvpFormSchema } = await import("@/lib/form-schemas");
    const parsed = rsvpFormSchema.safeParse(payload);
    if (!parsed.success) {
      setError(parsed.error.issues[0]?.message ?? "Please check your details.");
      return;
    }

    setSubmitting(true);
    const res = await submitForm("rsvp", parsed.data, endpoint);
    setSubmitting(false);

    if (!res.ok) {
      setError("Unable to confirm RSVP right now. Please try again.");
      return;
    }
    setTicketRef(res.reference ?? "PASS-DEMO");
  }

  if (ticketRef) {
    return (
      <div className="rounded-2xl border bg-card p-6 text-center shadow-sm">
        <CheckCircle2 className="mx-auto size-10 text-success" aria-hidden="true" />
        <h3 className="mt-3 font-heading text-xl font-semibold">{copy.successTitle}</h3>
        <p className="mt-1 text-sm text-muted-foreground">{copy.successNote}</p>
        <div className="mt-4 rounded-xl border bg-surface/70 p-4 text-sm">
          <p className="text-xs text-muted-foreground">{copy.ticketLabel}</p>
          <p className="mt-1 font-mono text-lg font-bold text-primary">{ticketRef}</p>
          <p className="mt-2 font-medium">{eventTitle}</p>
          <p className="text-xs text-muted-foreground">
            {name} • {passes} {passes === 1 ? "Pass" : "Passes"}
          </p>
        </div>
        <Button type="button" variant="outline" className="mt-5 h-10" onClick={() => setTicketRef(null)}>
          {copy.anotherLabel}
        </Button>
      </div>
    );
  }

  const total = passPriceInr * passes;

  return (
    <form onSubmit={handleSubmit} noValidate className="space-y-4 rounded-2xl border bg-card p-6 shadow-sm">
      <div className="flex items-center gap-2">
        <Ticket className="size-5 text-primary" aria-hidden="true" />
        <h2 className="font-heading text-xl font-semibold">{copy.title}</h2>
      </div>
      <p className="text-sm text-muted-foreground">{copy.subtitle}</p>

      <div className="space-y-1.5">
        <Label htmlFor="rsvp-name">{copy.nameLabel} *</Label>
        <Input id="rsvp-name" required value={name} onChange={(e) => setName(e.target.value)} className="h-11" />
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <div className="space-y-1.5">
          <Label htmlFor="rsvp-phone">{copy.phoneLabel} *</Label>
          <Input
            id="rsvp-phone"
            type="tel"
            required
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            className="h-11"
          />
        </div>
        <div className="space-y-1.5">
          <Label htmlFor="rsvp-email">{copy.emailLabel}</Label>
          <Input
            id="rsvp-email"
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="h-11"
          />
        </div>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <div className="space-y-1.5">
          <Label htmlFor="rsvp-passes">{copy.passesLabel}</Label>
          <select
            id="rsvp-passes"
            value={passes}
            onChange={(e) => setPasses(Number.parseInt(e.target.value, 10))}
            className="h-11 w-full rounded-md border border-input bg-background px-3 text-sm"
          >
            {[1, 2, 3, 4, 5, 6].map((n) => (
              <option key={n} value={n}>
                {n}
              </option>
            ))}
          </select>
        </div>

        <div className="space-y-1.5">
          <Label htmlFor="rsvp-prasad">{copy.prasadLabel}</Label>
          <select
            id="rsvp-prasad"
            value={prasadPreference}
            onChange={(e) =>
              setPrasadPreference(e.target.value as "none" | "sattvic-prasad" | "special-seva")
            }
            className="h-11 w-full rounded-md border border-input bg-background px-3 text-sm"
          >
            {copy.prasadOptions.map((o) => (
              <option key={o.value} value={o.value}>
                {o.label}
              </option>
            ))}
          </select>
        </div>
      </div>

      {passPriceInr > 0 ? (
        <div className="flex items-center justify-between rounded-xl border bg-surface/70 px-4 py-3 text-sm">
          <span className="text-muted-foreground">Seva Pass Total</span>
          <span className="font-heading text-lg font-bold text-primary tabular-nums">₹{total}</span>
        </div>
      ) : null}

      {error ? (
        <p role="alert" className="text-sm font-medium text-destructive">
          {error}
        </p>
      ) : null}

      <Button type="submit" size="lg" className="h-11 w-full" disabled={submitting}>
        {copy.submitLabel}
      </Button>
    </form>
  );
}
