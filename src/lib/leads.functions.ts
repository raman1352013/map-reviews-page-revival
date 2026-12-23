import { createServerFn } from "@tanstack/react-start";
import { z } from "zod";

const leadSchema = z.object({
  name: z.string().trim().min(1, "Name is required").max(100, "Name must be under 100 characters"),
  phone: z.string().trim().regex(/^[+()\-\s.\d]{7,30}$/, "Enter a valid phone number"),
  email: z.string().trim().max(255, "Email must be under 255 characters").refine((value) => !value || z.email().safeParse(value).success, "Enter a valid email address"),
  service: z.string().trim().max(120, "Service must be under 120 characters"),
  message: z.string().trim().max(2000, "Message must be under 2,000 characters"),
  pageSource: z.string().trim().max(80, "Page source must be under 80 characters"),
  trap: z.string().max(200),
});

export const submitLead = createServerFn({ method: "POST" })
  .inputValidator((data) => leadSchema.parse(data))
  .handler(async ({ data }) => {
    const id = crypto.randomUUID();
    const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
    const { error } = await supabaseAdmin.from("leads").insert({
      id,
      name: data.name,
      phone: data.phone,
      email: data.email || null,
      service: data.service || null,
      message: data.message || null,
      page_source: data.pageSource,
    });

    if (error) return { ok: false as const };
    if (data.trap) return { ok: true as const, id };

    const { notifyOwner } = await import("@lovable.dev/email-js");
    const lines = [
      `Name: ${data.name}`,
      `Phone: ${data.phone}`,
      `Email: ${data.email || "Not provided"}`,
      `Service: ${data.service || "Not specified"}`,
      `Source: ${data.pageSource}`,
      "",
      data.message || "No message provided.",
    ];
    const notification = await notifyOwner(
      {
        subject: "New Felix Electric quote request",
        text: lines.join("\n"),
        ...(data.email ? { replyTo: data.email } : {}),
      },
      { apiKey: process.env["LOVABLE_API_KEY"], idempotencyKey: `lead-${id}` },
    );
    console.log("owner notification", JSON.stringify(notification));

    return { ok: true as const, id };
  });
