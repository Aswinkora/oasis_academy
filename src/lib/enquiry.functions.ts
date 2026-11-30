import { createServerFn } from "@tanstack/react-start";
import { createClient } from "@supabase/supabase-js";

import type { Database } from "@/integrations/supabase/types";
import { enquirySchema } from "./enquiry";

/**
 * Public endpoint: stores an admission enquiry. Visitors can only insert —
 * they can never read, edit or delete enquiries.
 */
export const submitEnquiry = createServerFn({ method: "POST" })
  .inputValidator((input: unknown) => enquirySchema.parse(input))
  .handler(async ({ data }) => {
    const url = process.env["SUPABASE_URL"]!;
    const key = process.env["SUPABASE_PUBLISHABLE_KEY"]!;
    const client = createClient<Database>(url, key, {
      auth: { storage: undefined, persistSession: false, autoRefreshToken: false },
      global: {
        fetch: (input, init) => {
          const h = new Headers(init?.headers);
          if (key.startsWith("sb_") && h.get("Authorization") === `Bearer ${key}`) {
            h.delete("Authorization");
          }
          h.set("apikey", key);
          return fetch(input, { ...init, headers: h });
        },
      },
    });

    const { error } = await client.from("admission_enquiries").insert({
      student_name: data.studentName,
      parent_name: data.parentName,
      phone: data.phone,
      email: data.email ? data.email : null,
      class_level: data.classLevel,
      contact_method: data.contactMethod,
      message: data.message ? data.message : null,
    });

    if (error) {
      console.error("Failed to save admission enquiry", error.message);
      throw new Error("We couldn't send your enquiry right now. Please try again.");
    }

      const webhookUrl = process.env["GOOGLE_SHEET_WEBHOOK_URL"];
if (webhookUrl) {
  try {
    await fetch(webhookUrl, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data),
    });
  } catch (err) {
    console.error("Failed to append to Google Sheet", err);
  }
}


    return { ok: true as const };


    
  });


