"use client";

import { CheckCircle2 } from "lucide-react";
import { useState } from "react";

import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import type { VolunteerFormInput } from "@/lib/form-schemas";
import { submitForm } from "@/lib/forms";
import type { Site } from "@/lib/schema";

type VolunteerFormProps = {
  copy: Site["pages"]["volunteer"]["form"];
  endpoint: string;
};

export function VolunteerForm({ copy, endpoint }: VolunteerFormProps) {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [cityArea, setCityArea] = useState("");
  const [sevaArea, setSevaArea] = useState(copy.sevaAreas[0] ?? "");
  const [availability, setAvailability] = useState(copy.availabilities[0] ?? "");
  const [skills, setSkills] = useState("");
  const [consent, setConsent] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const [refId, setRefId] = useState<string | null>(null);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError(null);
    const payload: VolunteerFormInput = {
      name,
      phone,
      email,
      cityArea,
      sevaArea,
      availability,
      skills,
      consent: consent as unknown as true,
      company: "",
    };

    const { volunteerFormSchema } = await import("@/lib/form-schemas");
    const parsed = volunteerFormSchema.safeParse(payload);
    if (!parsed.success) {
      setError(parsed.error.issues[0]?.message ?? "Please complete all required fields.");
      return;
    }

    setSubmitting(true);
    const res = await submitForm("volunteer", parsed.data, endpoint);
    setSubmitting(false);

    if (!res.ok) {
      setError("Could not submit application. Please try again.");
      return;
    }
    setRefId(res.reference ?? "VOL-DEMO");
  }

  if (refId) {
    return (
      <div role="status" className="mx-auto max-w-xl rounded-2xl border bg-card p-8 text-center shadow-sm">
        <CheckCircle2 className="mx-auto size-11 text-success" aria-hidden="true" />
        <h2 className="mt-3 font-heading text-2xl font-semibold">{copy.successTitle}</h2>
        <p className="mt-2 text-sm text-muted-foreground">{copy.successMessage}</p>
        <div className="mt-5 rounded-xl border bg-surface/70 px-4 py-3 text-sm">
          <span className="text-muted-foreground">{copy.refLabel}: </span>
          <span className="font-mono font-bold text-primary">{refId}</span>
        </div>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="mx-auto max-w-2xl space-y-5 rounded-2xl border bg-card p-6 shadow-sm sm:p-8">
      <div>
        <h2 className="font-heading text-2xl font-semibold">{copy.title}</h2>
        <p className="mt-1 text-sm text-muted-foreground">{copy.subtitle}</p>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <div className="space-y-1.5">
          <Label htmlFor="vol-name">{copy.nameLabel} *</Label>
          <Input id="vol-name" required value={name} onChange={(e) => setName(e.target.value)} className="h-11" />
        </div>
        <div className="space-y-1.5">
          <Label htmlFor="vol-phone">{copy.phoneLabel} *</Label>
          <Input id="vol-phone" type="tel" required value={phone} onChange={(e) => setPhone(e.target.value)} className="h-11" />
        </div>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <div className="space-y-1.5">
          <Label htmlFor="vol-email">{copy.emailLabel} *</Label>
          <Input id="vol-email" type="email" required value={email} onChange={(e) => setEmail(e.target.value)} className="h-11" />
        </div>
        <div className="space-y-1.5">
          <Label htmlFor="vol-city">{copy.cityLabel} *</Label>
          <Input id="vol-city" required value={cityArea} onChange={(e) => setCityArea(e.target.value)} className="h-11" />
        </div>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <div className="space-y-1.5">
          <Label htmlFor="vol-area">{copy.sevaAreaLabel}</Label>
          <select
            id="vol-area"
            value={sevaArea}
            onChange={(e) => setSevaArea(e.target.value)}
            className="h-11 w-full rounded-md border border-input bg-background px-3 text-sm"
          >
            {copy.sevaAreas.map((a) => (
              <option key={a} value={a}>
                {a}
              </option>
            ))}
          </select>
        </div>
        <div className="space-y-1.5">
          <Label htmlFor="vol-avail">{copy.availabilityLabel}</Label>
          <select
            id="vol-avail"
            value={availability}
            onChange={(e) => setAvailability(e.target.value)}
            className="h-11 w-full rounded-md border border-input bg-background px-3 text-sm"
          >
            {copy.availabilities.map((a) => (
              <option key={a} value={a}>
                {a}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div className="space-y-1.5">
        <Label htmlFor="vol-skills">{copy.skillsLabel}</Label>
        <Textarea
          id="vol-skills"
          placeholder={copy.skillsPlaceholder}
          value={skills}
          onChange={(e) => setSkills(e.target.value)}
          rows={3}
        />
      </div>

      <div className="flex items-start gap-3">
        <Checkbox
          id="vol-consent"
          checked={consent}
          onCheckedChange={(v) => setConsent(v === true)}
          className="mt-0.5"
        />
        <Label htmlFor="vol-consent" className="cursor-pointer text-sm font-normal">
          {copy.consentLabel}
        </Label>
      </div>

      {error ? (
        <p role="alert" className="text-sm font-medium text-destructive">
          {error}
        </p>
      ) : null}

      <Button type="submit" size="lg" className="h-11 w-full sm:w-auto" disabled={submitting}>
        {submitting ? copy.submittingLabel : copy.submitLabel}
      </Button>
    </form>
  );
}
