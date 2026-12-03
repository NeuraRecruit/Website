"use server";

import { z } from "zod";
import { createSupabaseAdmin, createSupabaseClient } from "@/lib/supabase/server";
import { sendContactNotification } from "@/lib/email";
import { checkSpam } from "@/lib/spam";
import { validateEmailDeliverability } from "@/lib/email-validation";
import { isRateLimited } from "@/lib/rate-limit";
import { getTrustedIp } from "@/lib/request-ip";

const contactSchema = z.object({
  full_name: z.string().min(2, "Name is required"),
  email: z.string().email("Valid email required"),
  phone: z.string().optional(),
  company: z.string().optional(),
  message: z.string().min(10, "Please provide more detail"),
});

export type ContactState = {
  success?: boolean;
  error?: string;
  fieldErrors?: Record<string, string[]>;
};

export async function submitContact(
  _prevState: ContactState,
  formData: FormData
): Promise<ContactState> {
  if (checkSpam(formData)) return { success: true };

  try {
    const ip = await getTrustedIp();
    if (await isRateLimited(`contact:${ip}`, 5, 10 * 60 * 1000)) {
      return { error: "Too many submissions. Please try again later." };
    }
  } catch (error) {
    console.error("Contact rate limit check failed:", error);
  }

  const raw = {
    full_name: formData.get("full_name"),
    email: formData.get("email"),
    phone: formData.get("phone") || undefined,
    company: formData.get("company") || undefined,
    message: formData.get("message"),
  };

  const parsed = contactSchema.safeParse(raw);
  if (!parsed.success) {
    return { fieldErrors: parsed.error.flatten().fieldErrors };
  }

  const extras = [
    formData.get("company_size") &&
      `Company size: ${String(formData.get("company_size"))}`,
    formData.get("hiring_challenge") &&
      `Biggest hiring challenge: ${String(formData.get("hiring_challenge"))}`,
    formData.get("roles_per_year") &&
      `Roles hired per year: ${String(formData.get("roles_per_year"))}`,
  ].filter(Boolean) as string[];

  const messageWithContext =
    extras.length > 0
      ? `${parsed.data.message}\n\n---\n${extras.join("\n")}`
      : parsed.data.message;

  const emailError = await validateEmailDeliverability(parsed.data.email);
  if (emailError) {
    return { fieldErrors: { email: [emailError] } };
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
  };
}
