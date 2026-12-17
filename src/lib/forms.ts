/**
 * Form submission. Client-safe: never import data.ts or content JSON here.
 *
 * Today:
 * - if `endpoint` is set (site.json forms.endpoint), POSTs JSON to it;
 * - otherwise it is a stub that resolves successfully with a mock reference ID.
 */
import type {
  ContactFormInput,
  DonateFormInput,
  RsvpFormInput,
  VolunteerFormInput,
} from "./form-schemas";

export type FormKind = "contact" | "donate" | "volunteer" | "rsvp";

export type SubmitFormResult =
  | { ok: true; reference?: string }
  | { ok: false; error: "invalid" | "network" };

type PayloadByKind = {
  contact: ContactFormInput;
  donate: DonateFormInput;
  volunteer: VolunteerFormInput;
  rsvp: RsvpFormInput;
};

const PREFIX: Record<FormKind, string> = {
  contact: "CT",
  donate: "80G",
  volunteer: "VOL",
  rsvp: "PASS",
};

function makeReference(kind: FormKind): string {
  const rand = Math.random().toString(36).slice(2, 7).toUpperCase();
  return `${PREFIX[kind]}-${rand}`;
}

export async function submitForm<K extends FormKind>(
  kind: K,
  input: PayloadByKind[K],
  endpoint: string,
): Promise<SubmitFormResult> {
  const { company, ...values } = input as PayloadByKind[K] & { company?: string };
  if (company) return { ok: true, reference: makeReference(kind) };

  if (!endpoint) {
    if (process.env.NODE_ENV !== "production") {
      console.info(`[submitForm stub] ${kind}`, values);
    }
    await new Promise((resolve) => setTimeout(resolve, 450));
    return { ok: true, reference: makeReference(kind) };
  }

  try {
    const res = await fetch(endpoint, {
      method: "POST",
      headers: { "Content-Type": "application/json", Accept: "application/json" },
      body: JSON.stringify({ form: kind, ...values }),
    });
    return res.ok ? { ok: true, reference: makeReference(kind) } : { ok: false, error: "network" };
  } catch {
    return { ok: false, error: "network" };
  }
}
