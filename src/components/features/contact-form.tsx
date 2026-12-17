"use client";

import { CircleCheck } from "lucide-react";
import Link from "next/link";
import { useState } from "react";
import { useForm } from "react-hook-form";

import { CheckboxField, SelectField, TextareaField, TextField } from "@/components/forms/fields";
import { Button } from "@/components/ui/button";
import type { ContactFormInput } from "@/lib/form-schemas";
import { submitForm } from "@/lib/forms";
import { lazyZodResolver } from "@/lib/lazy-resolver";
import type { UiStrings } from "@/lib/schema";

type ContactFormProps = {
  copy: UiStrings["form"];
  privacy: { label: string; href: string | null };
  topics: { value: string; label: string }[];
  endpoint: string;
};

const DEFAULTS: ContactFormInput = {
  name: "",
  phone: "",
  email: "",
  subject: "",
  message: "",
  consent: true,
  company: "",
};

const resolver = lazyZodResolver(() => import("@/lib/form-schemas").then((m) => m.contactFormSchema));

export function ContactForm({ copy, privacy, topics, endpoint }: ContactFormProps) {
  const [status, setStatus] = useState<"idle" | "success" | "error">("idle");
  const form = useForm<ContactFormInput>({
    resolver,
    defaultValues: { ...DEFAULTS, consent: false as unknown as true },
    mode: "onTouched",
  });
  const { control, handleSubmit, register, formState, reset } = form;
  const errors = copy.errors;

  async function onSubmit(values: ContactFormInput) {
    setStatus("idle");
    const result = await submitForm("contact", values, endpoint);
    if (result.ok) {
      reset({ ...DEFAULTS, consent: false as unknown as true });
      setStatus("success");
    } else {
      setStatus("error");
    }
  }

  if (status === "success") {
    return (
      <div role="status" className="flex flex-col items-center gap-3 rounded-xl border bg-card p-8 text-center">
        <CircleCheck className="size-10 text-success" aria-hidden="true" />
        <p className="font-heading text-xl font-semibold">{copy.successTitle}</p>
        <p className="text-muted-foreground">{copy.successMessage}</p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} noValidate className="relative grid gap-5">
      <div className="grid gap-5 sm:grid-cols-2">
        <TextField
          control={control}
          name="name"
          label={copy.labels.name}
          placeholder={copy.placeholders.name}
          autoComplete="name"
          errorMessages={errors}
        />
        <TextField
          control={control}
          name="phone"
          type="tel"
          inputMode="tel"
          label={copy.labels.phone}
          placeholder={copy.placeholders.phone}
          autoComplete="tel"
          errorMessages={errors}
        />
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <TextField
          control={control}
          name="email"
          type="email"
          inputMode="email"
          label={copy.labels.email}
          optionalLabel={copy.optional}
          placeholder={copy.placeholders.email}
          autoComplete="email"
          errorMessages={errors}
        />
        <SelectField
          control={control}
          name="subject"
          label={copy.labels.service}
          optionalLabel={copy.optional}
          placeholder={copy.selectService}
          options={topics}
          errorMessages={errors}
        />
      </div>

      <TextareaField
        control={control}
        name="message"
        label={copy.labels.message}
        placeholder={copy.placeholders.message}
        errorMessages={errors}
      />

      <CheckboxField
        control={control}
        name="consent"
        errorMessages={errors}
        label={
          <>
            {copy.labels.consent}
            {privacy.href ? (
              <>
                {" "}
                <Link href={privacy.href} className="underline underline-offset-4 hover:text-foreground">
                  {privacy.label}
                </Link>
              </>
            ) : null}
          </>
        }
      />

      <div className="sr-only" aria-hidden="true">
        <label htmlFor="contact-company">Company</label>
        <input id="contact-company" tabIndex={-1} autoComplete="off" {...register("company")} />
      </div>

      {status === "error" ? (
        <p role="alert" className="text-sm font-medium text-destructive">
          {copy.errorMessage}
        </p>
      ) : null}

      <Button type="submit" size="lg" className="h-11 w-full sm:w-auto sm:justify-self-start" disabled={formState.isSubmitting}>
        {formState.isSubmitting ? copy.submitting : copy.submit}
      </Button>
    </form>
  );
}
