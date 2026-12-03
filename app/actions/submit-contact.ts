"use server";

import { z } from "zod";
import { createSupabaseAdmin, createSupabaseClient } from "@/lib/supabase/server";
import { sendContactNotification } from "@/lib/email";
import { checkSpam } from "@/lib/spam";
import { validateEmailDeliverability } from "@/lib/email-validation";
import { isRateLimited } from "@/lib/rate-limit";
import { getTrustedIp } from "@/lib/request-ip";

const contactSchema = z.object({
  full_name: z.string().min(2, "Minimum 2 characters"),
  email: z.string().email("Valid email required"),
  phone: z
    .string()
    .optional()
    .refine(
      (value) => !value || /^\+?[0-9]+$/.test(value),
      "Use numbers and + only"
    ),
  company: z.string().optional(),
  message: z.string().min(10, "Minimum 10 characters"),
});

export type ContactValues = {
  full_name: string;
  email: string;
  phone: string;
  company: string;
  company_size: string;
  hiring_challenge: string;
  roles_per_year: string;
  message: string;
};

export type ContactState = {
  success?: boolean;
  error?: string;
  fieldErrors?: Record<string, string[]>;
  values?: ContactValues;
};

function formValues(formData: FormData): ContactValues {
  const str = (key: string) => String(formData.get(key) ?? "");
  return {
    full_name: str("full_name"),
    email: str("email"),
    phone: str("phone"),
    company: str("company"),
    company_size: str("company_size"),
    hiring_challenge: str("hiring_challenge"),
    roles_per_year: str("roles_per_year"),
    message: str("message"),
  };
}

export async function submitContact(
  _prevState: ContactState,
  formData: FormData
): Promise<ContactState> {
  if (checkSpam(formData)) return { success: true };

  const values = formValues(formData);

  try {
    const ip = await getTrustedIp();
    if (await isRateLimited(`contact:${ip}`, 5, 10 * 60 * 1000)) {
      return { error: "Too many submissions. Please try again later.", values };
    }
  } catch (error) {
    console.error("Contact rate limit check failed:", error);
  }

  const raw = {
    full_name: values.full_name,
    email: values.email,
    phone: values.phone || undefined,
    company: values.company || undefined,
    message: values.message,
  };

  const parsed = contactSchema.safeParse(raw);
  if (!parsed.success) {
    return { fieldErrors: parsed.error.flatten().fieldErrors, values };
  }

  const extras = [
    values.company_size && `Company size: ${values.company_size}`,
    values.hiring_challenge && `Biggest hiring challenge: ${values.hiring_challenge}`,
    values.roles_per_year && `Roles hired per year: ${values.roles_per_year}`,
  ].filter(Boolean) as string[];

  const messageWithContext =
    extras.length > 0
      ? `${parsed.data.message}\n\n---\n${extras.join("\n")}`
      : parsed.data.message;

  const emailError = await validateEmailDeliverability(parsed.data.email);
  if (emailError) {
    return { fieldErrors: { email: [emailError] }, values };
  }

  const payload = {
    full_name: parsed.data.full_name,
    email: parsed.data.email,
    phone: parsed.data.phone || null,
    company: parsed.data.company || null,
    message: messageWithContext,
    request_callback: false,
  };

  let saved = false;
  try {
    const supabase = createSupabaseAdmin();
    const { error } = await supabase.from("contact_messages").insert(payload);
    if (error) {
      console.error("Contact insert failed:", error.message, error.code, error.details);
    } else {
      saved = true;
    }
  } catch (error) {
    console.error("Contact insert threw:", error);
    try {
      const supabase = createSupabaseClient();
      const { error: anonError } = await supabase.from("contact_messages").insert(payload);
      if (anonError) {
        console.error("Contact anon insert failed:", anonError.message);
      } else {
        saved = true;
      }
    } catch (anonThrow) {
      console.error("Contact anon insert threw:", anonThrow);
    }
  }

  let emailed = false;
  try {
    await sendContactNotification({
      full_name: payload.full_name,
      email: payload.email,
      phone: payload.phone,
      company: payload.company,
      message: payload.message,
      request_callback: false,
    });
    emailed = true;
  } catch (error) {
    console.error("Contact email notification failed:", error);
  }

  if (saved || emailed) {
    return { success: true };
  }

  return {
    error:
      "Failed to send message. Please email hello@neurarecruitment.com or call us.",
    values,
  };
}
