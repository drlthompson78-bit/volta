import { createClient } from "https://esm.sh/@supabase/supabase-js@2.45.0";
import { z } from "https://esm.sh/zod@3.23.8";

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type",
};

const schema = z.object({
  name: z.string().trim().min(1, "Naam is verplicht").max(100),
  company: z.string().trim().max(150).optional().or(z.literal("")),
  email: z.string().trim().email("Ongeldig e-mailadres").max(255),
  phone: z.string().trim().max(40).optional().or(z.literal("")),
  service: z.string().trim().max(60).optional().or(z.literal("")),
  message: z.string().trim().min(1, "Bericht is verplicht").max(2000),
  // Honeypot field — bots often fill all inputs. Real users leave this empty.
  website: z.string().max(0).optional().or(z.literal("")),
});

Deno.serve(async (req) => {
  if (req.method === "OPTIONS") {
    return new Response(null, { headers: corsHeaders });
  }

  try {
    const body = await req.json();
    const parsed = schema.safeParse(body);
    if (!parsed.success) {
      return new Response(
        JSON.stringify({ error: "Validatiefout", details: parsed.error.flatten().fieldErrors }),
        { status: 400, headers: { ...corsHeaders, "Content-Type": "application/json" } },
      );
    }

    const data = parsed.data;

    // Honeypot triggered — pretend success, drop silently.
    if (data.website && data.website.length > 0) {
      return new Response(JSON.stringify({ ok: true, id: crypto.randomUUID() }), {
        headers: { ...corsHeaders, "Content-Type": "application/json" },
      });
    }

    const supabase = createClient(
      Deno.env.get("SUPABASE_URL")!,
      Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!,
    );

    const submissionId = crypto.randomUUID();
    const { error: dbError } = await supabase.from("contact_submissions").insert({
      id: submissionId,
      name: data.name,
      company: data.company || null,
      email: data.email,
      phone: data.phone || null,
      service: data.service || null,
      message: data.message,
    });

    if (dbError) {
      console.error("DB insert error:", dbError);
      return new Response(JSON.stringify({ error: "Opslaan mislukt" }), {
        status: 500,
        headers: { ...corsHeaders, "Content-Type": "application/json" },
      });
    }

    // Send notification to info@ and confirmation to submitter via Lovable Email.
    // Both go through the durable queue; the Edge Function call is fire-and-forget
    // from the perspective of the user-facing response — submission is already saved.
    const sharedHeaders = {
      "Authorization": `Bearer ${Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!}`,
      "Content-Type": "application/json",
    };
    const fnUrl = `${Deno.env.get("SUPABASE_URL")!}/functions/v1/send-transactional-email`;

    const sendNotification = fetch(fnUrl, {
      method: "POST",
      headers: sharedHeaders,
      body: JSON.stringify({
        templateName: "contact-notification",
        recipientEmail: "info@voltaconnection.nl",
        idempotencyKey: `contact-notify-${submissionId}`,
        templateData: {
          name: data.name,
          company: data.company || "",
          email: data.email,
          phone: data.phone || "",
          service: data.service || "",
          message: data.message,
        },
      }),
    });

    const sendConfirmation = fetch(fnUrl, {
      method: "POST",
      headers: sharedHeaders,
      body: JSON.stringify({
        templateName: "contact-confirmation",
        recipientEmail: data.email,
        idempotencyKey: `contact-confirm-${submissionId}`,
        templateData: { name: data.name },
      }),
    });

    const results = await Promise.allSettled([sendNotification, sendConfirmation]);
    results.forEach((r, i) => {
      const which = i === 0 ? "notification" : "confirmation";
      if (r.status === "rejected") {
        console.error(`Email ${which} invoke failed:`, r.reason);
      } else if (!r.value.ok) {
        console.error(`Email ${which} status ${r.value.status}`);
      }
    });

    return new Response(JSON.stringify({ ok: true, id: submissionId }), {
      headers: { ...corsHeaders, "Content-Type": "application/json" },
    });
  } catch (err) {
    console.error("Unexpected error:", err);
    return new Response(JSON.stringify({ error: "Onverwachte fout" }), {
      status: 500,
      headers: { ...corsHeaders, "Content-Type": "application/json" },
    });
  }
});