"use client";

import Link from "next/link";
import { useActionState, useEffect, useRef } from "react";
import { Button } from "@/components/ui/Button";
import { Input, Select, Textarea } from "@/components/ui/FormFields";
import { submitContact, type ContactState } from "@/app/actions/submit-contact";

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

const initialState: ContactState = {};

export function ContactForm() {
  const [state, formAction, pending] = useActionState(submitContact, initialState);
  const loadedAtRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (loadedAtRef.current) loadedAtRef.current.value = String(Date.now());
  }, []);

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
      {/* Honeypot — hidden from humans, bots fill it */}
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
          error={state.fieldErrors?.full_name?.[0]}
        />
        <Input
          name="email"
          type="email"
          label="Email"
          placeholder="you@email.com"
          required
          error={state.fieldErrors?.email?.[0]}
        />
      </div>

      <Input
        name="company"
        label="Company (optional)"
        placeholder="Your company"
        error={state.fieldErrors?.company?.[0]}
      />

      <div className="grid gap-5 sm:grid-cols-2">
        <Select
          name="company_size"
          label="Company size"
          options={COMPANY_SIZE_OPTIONS}
        />
        <Select
          name="roles_per_year"
          label="Roles hired per year"
          options={ROLES_PER_YEAR_OPTIONS}
        />
      </div>

      <Select
        name="hiring_challenge"
        label="Biggest hiring challenge"
        options={CHALLENGE_OPTIONS}
      />

      <Textarea
        name="message"
        label="Tell us how you hire today"
        placeholder="How do you fill roles now? What is getting in the way?"
        required
        error={state.fieldErrors?.message?.[0]}
      />

      <Input
        id="contact-phone"
        name="phone"
        type="tel"
        label="Phone (optional)"
        placeholder="+44 7700 000000"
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
