"use client";

import Link from "next/link";
import { useActionState, useEffect, useRef, useState } from "react";
import { Button } from "@/components/ui/Button";
import { Input, Select, Textarea } from "@/components/ui/FormFields";
import { submitContact, type ContactState, type ContactValues } from "@/app/actions/submit-contact";

const COMPANY_SIZE_OPTIONS = [
  { label: "Select…", value: "" },
  { label: "1–4 staff", value: "1-4" },
  { label: "5–19 staff", value: "5-19" },
  { label: "20–49 staff", value: "20-49" },
  { label: "50–100 staff", value: "50-100" },
  { label: "100+ staff", value: "100+" },
];

const CHALLENGE_OPTIONS = [
  { label: "Select…", value: "" },
  { label: "Hiring is too slow", value: "too-slow" },
  { label: "Mis-hires / poor fit", value: "mis-hires" },
  { label: "No consistent process", value: "no-process" },
  { label: "Owner doing all the hiring", value: "owner-time" },
  { label: "Cannot attract the right people", value: "attraction" },
  { label: "Other", value: "other" },
];

const ROLES_PER_YEAR_OPTIONS = [
  { label: "Select…", value: "" },
  { label: "1–2", value: "1-2" },
  { label: "3–5", value: "3-5" },
  { label: "6–10", value: "6-10" },
  { label: "10+", value: "10+" },
];

const emptyValues: ContactValues = {
  full_name: "",
  email: "",
  phone: "",
  company: "",
  company_size: "",
  hiring_challenge: "",
  roles_per_year: "",
  message: "",
};

const initialState: ContactState = {};

function sanitisePhone(value: string) {
  const hasPlus = value.trim().startsWith("+");
  const digits = value.replace(/[^\d]/g, "");
  return hasPlus ? `+${digits}` : digits;
}

export function ContactForm() {
  const [state, formAction, pending] = useActionState(submitContact, initialState);
  const [values, setValues] = useState<ContactValues>(emptyValues);
  const loadedAtRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (loadedAtRef.current) loadedAtRef.current.value = String(Date.now());
  }, []);

  useEffect(() => {
    if (state.values && !state.success) {
      setValues(state.values);
    }
  }, [state.values, state.success]);

  const update =
    (key: keyof ContactValues) =>
    (
      event: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
    ) => {
      const value =
        key === "phone" ? sanitisePhone(event.target.value) : event.target.value;
      setValues((current) => ({ ...current, [key]: value }));
    };

  if (state.success) {
    return (
      <div
        role="status"
        aria-live="polite"
        className="rounded-xl border border-accent/30 bg-accent/5 p-8 text-center"
      >
        <h3 className="text-xl font-semibold text-text-light">Message sent</h3>
        <p className="mt-3 text-text-secondary">
          Thank you. We&apos;ll read how you hire today and get back to you to book a call.
        </p>
      </div>
    );
  }

  return (
    <form action={formAction} className="space-y-5">
      <input type="text" name="website" tabIndex={-1} autoComplete="off" aria-hidden="true" style={{ display: "none" }} />
      <input type="hidden" name="form_loaded_at" ref={loadedAtRef} />

      {state.error && (
        <div
          role="alert"
          className="rounded-xl border border-red-500/30 bg-red-500/10 p-4 text-sm text-red-600"
        >
          {state.error}
        </div>
      )}

      <div className="grid gap-5 sm:grid-cols-2">
        <Input
          name="full_name"
          label="Name"
          placeholder="Your name"
          required
          minLength={2}
          hint={`Minimum 2 characters (${values.full_name.trim().length}/2)`}
          value={values.full_name}
          onChange={update("full_name")}
          error={state.fieldErrors?.full_name?.[0]}
        />
        <Input
          name="email"
          type="email"
          label="Email"
          placeholder="you@email.com"
          required
          value={values.email}
          onChange={update("email")}
          error={state.fieldErrors?.email?.[0]}
        />
      </div>

      <Input
        name="company"
        label="Company (optional)"
        placeholder="Your company"
        value={values.company}
        onChange={update("company")}
        error={state.fieldErrors?.company?.[0]}
      />

      <div className="grid gap-5 sm:grid-cols-2">
        <Select
          name="company_size"
          label="Company size"
          options={COMPANY_SIZE_OPTIONS}
          value={values.company_size}
          onChange={update("company_size")}
        />
        <Select
          name="roles_per_year"
          label="Roles hired per year"
          options={ROLES_PER_YEAR_OPTIONS}
          value={values.roles_per_year}
          onChange={update("roles_per_year")}
        />
      </div>

      <Select
        name="hiring_challenge"
        label="Biggest hiring challenge"
        options={CHALLENGE_OPTIONS}
        value={values.hiring_challenge}
        onChange={update("hiring_challenge")}
      />

      <Textarea
        name="message"
        label="Tell us how you hire today"
        placeholder="How do you fill roles now? What is getting in the way?"
        required
        minLength={10}
        hint={`Required · minimum 10 characters (${values.message.trim().length}/10)`}
        value={values.message}
        onChange={update("message")}
        error={state.fieldErrors?.message?.[0]}
      />

      <Input
        id="contact-phone"
        name="phone"
        type="tel"
        inputMode="tel"
        autoComplete="tel"
        label="Phone (optional)"
        placeholder="+447700000000"
        pattern="^\+?[0-9]*$"
        title="Numbers and + only"
        hint="Numbers and + only"
        value={values.phone}
        onChange={update("phone")}
        error={state.fieldErrors?.phone?.[0]}
      />

      <p className="text-xs text-text-secondary">
        By submitting this form you acknowledge our{" "}
        <Link
          href="/privacy"
          className="text-accent underline underline-offset-2 hover:text-accent/80"
        >
          Privacy Policy
        </Link>
        .
      </p>

      <Button type="submit" size="lg" className="w-full" disabled={pending}>
        {pending ? "Sending..." : "Send Message"}
      </Button>
    </form>
  );
}
