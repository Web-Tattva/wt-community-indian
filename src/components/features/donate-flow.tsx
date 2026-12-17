"use client";

import { CheckCircle2, Printer, ShieldCheck } from "lucide-react";
import { useSearchParams } from "next/navigation";
import { useEffect, useState } from "react";

import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import type { DonateFormInput } from "@/lib/form-schemas";
import { submitForm } from "@/lib/forms";
import type { Site } from "@/lib/schema";

const inr = new Intl.NumberFormat("en-IN", { maximumFractionDigits: 0 });

type CauseOption = {
  slug: string;
  title: string;
  suggestedAmounts: number[];
};

type DonateFlowProps = {
  config: Site["pages"]["donate"]["flow"];
  causes: CauseOption[];
  trustName: string;
  endpoint: string;
};

type ReceiptState = {
  reference: string;
  date: string;
  donorName: string;
  pan: string;
  want80G: boolean;
  causeTitle: string;
  amount: number;
  frequency: "one-time" | "monthly";
};

export function DonateFlow({ config, causes, trustName, endpoint }: DonateFlowProps) {
  const searchParams = useSearchParams();
  const initialCauseParam = searchParams.get("cause");
  const defaultCause =
    causes.find((c) => c.slug === initialCauseParam)?.slug ?? causes[0]?.slug ?? "";

  const [causeSlug, setCauseSlug] = useState(defaultCause);
  const [frequency, setFrequency] = useState<"one-time" | "monthly">("one-time");
  const [amount, setAmount] = useState<number>(config.defaultAmount);
  const [customAmount, setCustomAmount] = useState<string>("");
  const [donorName, setDonorName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [city, setCity] = useState("");
  const [gotra, setGotra] = useState("");
  const [sankalpNote, setSankalpNote] = useState("");
  const [want80G, setWant80G] = useState(true);
  const [pan, setPan] = useState("");
  const [paymentMethod, setPaymentMethod] = useState<"upi" | "card" | "netbanking">("upi");
  const [error, setError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const [receipt, setReceipt] = useState<ReceiptState | null>(null);

  useEffect(() => {
    if (initialCauseParam && causes.some((c) => c.slug === initialCauseParam)) {
      setCauseSlug(initialCauseParam);
    }
  }, [initialCauseParam, causes]);

  const activeCause = causes.find((c) => c.slug === causeSlug) ?? causes[0];
  const presets = activeCause?.suggestedAmounts ?? config.presetAmounts;

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError(null);

    const payload: DonateFormInput = {
      causeSlug,
      frequency,
      amount,
      donorName,
      email,
      phone,
      want80G,
      pan: pan.trim().toUpperCase(),
      city,
      paymentMethod,
      gotra,
      sankalpNote,
      company: "",
    };

    const { donateFormSchema } = await import("@/lib/form-schemas");
    const parsed = donateFormSchema.safeParse(payload);
    if (!parsed.success) {
      setError(parsed.error.issues[0]?.message ?? "Please check the highlighted details.");
      return;
    }

    setSubmitting(true);
    const res = await submitForm("donate", parsed.data, endpoint);
    setSubmitting(false);

    if (!res.ok) {
      setError("Could not process offering. Please try again.");
      return;
    }

    setReceipt({
      reference: res.reference ?? "80G-DEMO",
      date: new Date().toLocaleDateString("en-IN", {
        day: "2-digit",
        month: "short",
        year: "numeric",
      }),
      donorName: parsed.data.donorName,
      pan: parsed.data.want80G ? parsed.data.pan : "Not requested",
      want80G: parsed.data.want80G,
      causeTitle: activeCause?.title ?? causeSlug,
      amount: parsed.data.amount,
      frequency: parsed.data.frequency,
    });
  }

  if (receipt) {
    const r = config.receipt;
    return (
      <div className="mx-auto max-w-2xl rounded-2xl border bg-card p-6 shadow-md sm:p-8">
        <div className="flex flex-col items-center text-center">
          <CheckCircle2 className="size-12 text-success" aria-hidden="true" />
          <h2 className="mt-3 font-heading text-2xl font-bold text-card-foreground">{r.title}</h2>
          <p className="mt-1 text-sm text-muted-foreground">{r.subtitle}</p>
        </div>

        <dl className="mt-6 divide-y rounded-xl border bg-surface/60 px-5 py-2 text-sm">
          <div className="flex items-center justify-between gap-4 py-3">
            <dt className="text-muted-foreground">{r.refLabel}</dt>
            <dd className="font-mono font-bold text-primary">{receipt.reference}</dd>
          </div>
          <div className="flex items-center justify-between gap-4 py-3">
            <dt className="text-muted-foreground">{r.dateLabel}</dt>
            <dd className="font-medium">{receipt.date}</dd>
          </div>
          <div className="flex items-center justify-between gap-4 py-3">
            <dt className="text-muted-foreground">{r.donorLabel}</dt>
            <dd className="font-medium">{receipt.donorName}</dd>
          </div>
          <div className="flex items-center justify-between gap-4 py-3">
            <dt className="text-muted-foreground">{r.causeLabel}</dt>
            <dd className="text-right font-medium">{receipt.causeTitle}</dd>
          </div>
          <div className="flex items-center justify-between gap-4 py-3">
            <dt className="text-muted-foreground">{r.frequencyLabel}</dt>
            <dd className="font-medium">
              {receipt.frequency === "monthly" ? config.monthlyLabel : config.oneTimeLabel}
            </dd>
          </div>
          <div className="flex items-center justify-between gap-4 py-3">
            <dt className="text-muted-foreground">{r.amountLabel}</dt>
            <dd className="font-heading text-lg font-bold text-card-foreground tabular-nums">
              ₹{inr.format(receipt.amount)}
            </dd>
          </div>
          <div className="flex items-center justify-between gap-4 py-3">
            <dt className="text-muted-foreground">{r.panLabel}</dt>
            <dd className="font-mono font-medium">{receipt.pan}</dd>
          </div>
          <div className="flex items-center justify-between gap-4 py-3">
            <dt className="text-muted-foreground">{r.trustRegLabel}</dt>
            <dd className="font-mono text-xs">{r.trustRegValue}</dd>
          </div>
        </dl>

        <p className="mt-4 text-center text-xs text-muted-foreground">{trustName}</p>

        <div className="mt-6 flex flex-wrap items-center justify-center gap-3 print:hidden">
          <Button type="button" variant="outline" className="h-11" onClick={() => window.print()}>
            <Printer className="mr-2 size-4" aria-hidden="true" />
            {r.printLabel}
          </Button>
          <Button
            type="button"
            className="h-11"
            onClick={() => {
              setReceipt(null);
              setCustomAmount("");
            }}
          >
            {r.newDonationLabel}
          </Button>
        </div>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="grid gap-8 lg:grid-cols-12">
      <div className="space-y-6 rounded-2xl border bg-card p-6 shadow-sm sm:p-8 lg:col-span-7">
        {/* Frequency Toggle */}
        <div className="grid grid-cols-2 gap-2 rounded-xl bg-muted p-1.5" role="group" aria-label="Donation frequency">
          {(["one-time", "monthly"] as const).map((freq) => {
            const active = frequency === freq;
            return (
              <button
                key={freq}
                type="button"
                onClick={() => setFrequency(freq)}
                aria-pressed={active}
                className={`min-h-10 rounded-lg px-4 py-2 text-sm font-semibold transition-colors ${
                  active
                    ? "bg-primary text-primary-foreground shadow-sm"
                    : "text-muted-foreground hover:text-foreground"
                }`}
              >
                {freq === "one-time" ? config.oneTimeLabel : config.monthlyLabel}
              </button>
            );
          })}
        </div>

        {/* Cause Selector */}
        <div className="space-y-2">
          <Label htmlFor="donate-cause">{config.causeLabel}</Label>
          <select
            id="donate-cause"
            value={causeSlug}
            onChange={(e) => setCauseSlug(e.target.value)}
            className="h-11 w-full rounded-md border border-input bg-background px-3 text-sm"
          >
            {causes.map((c) => (
              <option key={c.slug} value={c.slug}>
                {c.title}
              </option>
            ))}
          </select>
        </div>

        {/* Preset Amounts */}
        <div className="space-y-3">
          <Label>{config.amountLabel}</Label>
          <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-4">
            {presets.map((val) => {
              const selected = amount === val && customAmount === "";
              return (
                <button
                  key={val}
                  type="button"
                  onClick={() => {
                    setAmount(val);
                    setCustomAmount("");
                  }}
                  aria-pressed={selected}
                  className={`min-h-11 rounded-lg border px-3 py-2 text-sm font-semibold tabular-nums transition-colors ${
                    selected
                      ? "border-primary bg-primary text-primary-foreground"
                      : "bg-background text-foreground hover:border-primary/60"
                  }`}
                >
                  ₹{inr.format(val)}
                </button>
              );
            })}
          </div>
          <div className="pt-1">
            <Label htmlFor="donate-custom" className="text-xs text-muted-foreground">
              {config.customAmountLabel}
            </Label>
            <Input
              id="donate-custom"
              type="number"
              min={101}
              inputMode="numeric"
              placeholder={String(config.defaultAmount)}
              value={customAmount}
              onChange={(e) => {
                const v = e.target.value;
                setCustomAmount(v);
                const parsed = Number.parseInt(v, 10);
                if (!Number.isNaN(parsed) && parsed > 0) {
                  setAmount(parsed);
                }
              }}
              className="mt-1 h-11"
            />
          </div>
        </div>

        {/* Donor Details */}
        <div className="space-y-4 border-t pt-6">
          <h2 className="font-heading text-lg font-semibold">{config.donorSectionTitle}</h2>
          <div className="grid gap-4 sm:grid-cols-2">
            <div className="space-y-1.5">
              <Label htmlFor="donate-name">{config.nameLabel} *</Label>
              <Input
                id="donate-name"
                required
                value={donorName}
                onChange={(e) => setDonorName(e.target.value)}
                className="h-11"
              />
            </div>
            <div className="space-y-1.5">
              <Label htmlFor="donate-phone">{config.phoneLabel} *</Label>
              <Input
                id="donate-phone"
                type="tel"
                required
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                className="h-11"
              />
            </div>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <div className="space-y-1.5">
              <Label htmlFor="donate-email">{config.emailLabel} *</Label>
              <Input
                id="donate-email"
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="h-11"
              />
            </div>
            <div className="space-y-1.5">
              <Label htmlFor="donate-city">{config.cityLabel}</Label>
              <Input
                id="donate-city"
                value={city}
                onChange={(e) => setCity(e.target.value)}
                className="h-11"
              />
            </div>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <div className="space-y-1.5">
              <Label htmlFor="donate-gotra">{config.gotraLabel}</Label>
              <Input
                id="donate-gotra"
                value={gotra}
                onChange={(e) => setGotra(e.target.value)}
                className="h-11"
              />
            </div>
            <div className="space-y-1.5">
              <Label htmlFor="donate-sankalp">{config.sankalpLabel}</Label>
              <Input
                id="donate-sankalp"
                value={sankalpNote}
                onChange={(e) => setSankalpNote(e.target.value)}
                className="h-11"
              />
            </div>
          </div>
        </div>

        {/* 80G & PAN */}
        <div className="space-y-3 rounded-xl border bg-surface/60 p-4">
          <div className="flex items-start gap-3">
            <Checkbox
              id="donate-80g"
              checked={want80G}
              onCheckedChange={(v) => setWant80G(v === true)}
              className="mt-0.5"
            />
            <div>
              <Label htmlFor="donate-80g" className="cursor-pointer font-semibold">
                {config.g80ToggleLabel}
              </Label>
              <p className="mt-0.5 text-xs text-muted-foreground">{config.g80Hint}</p>
            </div>
          </div>

          {want80G ? (
            <div className="space-y-1.5 pt-1">
              <Label htmlFor="donate-pan">{config.panLabel} *</Label>
              <Input
                id="donate-pan"
                maxLength={10}
                placeholder={config.panPlaceholder}
                value={pan}
                onChange={(e) => setPan(e.target.value.toUpperCase())}
                className="h-11 font-mono uppercase"
              />
            </div>
          ) : null}
        </div>
      </div>

      {/* Payment Summary Column */}
      <div className="lg:col-span-5">
        <div className="sticky top-24 space-y-5 rounded-2xl border bg-card p-6 shadow-sm sm:p-8">
          <h2 className="font-heading text-lg font-semibold">{config.paymentTitle}</h2>

          <div className="space-y-2.5">
            {config.paymentMethods.map((m) => {
              const selected = paymentMethod === m.id;
              return (
                <button
                  key={m.id}
                  type="button"
                  onClick={() => setPaymentMethod(m.id)}
                  aria-pressed={selected}
                  className={`flex w-full items-center justify-between rounded-xl border p-3.5 text-left transition-colors ${
                    selected ? "border-primary bg-primary/5" : "hover:border-primary/40"
                  }`}
                >
                  <div>
                    <p className="text-sm font-semibold">{m.label}</p>
                    <p className="text-xs text-muted-foreground">{m.hint}</p>
                  </div>
                  <span
                    className={`size-4 rounded-full border-2 ${
                      selected ? "border-primary bg-primary" : "border-muted-foreground/40"
                    }`}
                    aria-hidden="true"
                  />
                </button>
              );
            })}
          </div>

          <div className="space-y-2 rounded-xl border bg-surface/70 p-4 text-sm">
            <div className="flex justify-between gap-2">
              <span className="text-muted-foreground">{config.receipt.causeLabel}</span>
              <span className="text-right font-medium">{activeCause?.title}</span>
            </div>
            <div className="flex justify-between gap-2">
              <span className="text-muted-foreground">{config.receipt.frequencyLabel}</span>
              <span className="font-medium">
                {frequency === "monthly" ? config.monthlyLabel : config.oneTimeLabel}
              </span>
            </div>
            <div className="flex items-baseline justify-between gap-2 border-t pt-2">
              <span className="font-semibold">{config.receipt.amountLabel}</span>
              <span className="font-heading text-2xl font-bold text-primary tabular-nums">
                ₹{inr.format(amount)}
              </span>
            </div>
          </div>

          {error ? (
            <p role="alert" className="text-sm font-medium text-destructive">
              {error}
            </p>
          ) : null}

          <Button type="submit" size="lg" className="h-12 w-full text-base" disabled={submitting}>
            {submitting ? config.processingLabel : config.submitLabel}
          </Button>

          <p className="flex items-start gap-2 text-xs text-muted-foreground">
            <ShieldCheck className="mt-0.5 size-4 shrink-0 text-success" aria-hidden="true" />
            <span>{config.trustNote}</span>
          </p>
        </div>
      </div>
    </form>
  );
}
