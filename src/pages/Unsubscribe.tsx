import { useEffect, useState } from "react";
import { useSearchParams } from "react-router-dom";
import SiteLayout from "@/components/SiteLayout";
import { Button } from "@/components/ui/button";
import { supabase } from "@/integrations/supabase/client";

const SUPABASE_URL = import.meta.env.VITE_SUPABASE_URL as string;
const SUPABASE_ANON_KEY = import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY as string;

type Status = "loading" | "ready" | "already" | "invalid" | "submitting" | "done" | "error";

const Unsubscribe = () => {
  const [params] = useSearchParams();
  const token = params.get("token");
  const [status, setStatus] = useState<Status>("loading");

  useEffect(() => {
    if (!token) {
      setStatus("invalid");
      return;
    }
    (async () => {
      try {
        const res = await fetch(
          `${SUPABASE_URL}/functions/v1/handle-email-unsubscribe?token=${encodeURIComponent(token)}`,
          { headers: { apikey: SUPABASE_ANON_KEY } },
        );
        const data = await res.json();
        if (!res.ok) {
          setStatus("invalid");
          return;
        }
        if (data.valid === false && data.reason === "already_unsubscribed") {
          setStatus("already");
          return;
        }
        if (data.valid === true) {
          setStatus("ready");
          return;
        }
        setStatus("invalid");
      } catch {
        setStatus("error");
      }
    })();
  }, [token]);

  const confirm = async () => {
    if (!token) return;
    setStatus("submitting");
    try {
      const { data, error } = await supabase.functions.invoke("handle-email-unsubscribe", {
        body: { token },
      });
      if (error) {
        setStatus("error");
        return;
      }
      const d = data as { success?: boolean; reason?: string };
      if (d?.success) setStatus("done");
      else if (d?.reason === "already_unsubscribed") setStatus("already");
      else setStatus("error");
    } catch {
      setStatus("error");
    }
  };

  return (
    <SiteLayout>
      <section className="bg-background py-24">
        <div className="container max-w-xl">
          <h1 className="text-3xl font-semibold md:text-4xl">Uitschrijven</h1>

          {status === "loading" && (
            <p className="mt-6 text-muted-foreground">Bezig met laden...</p>
          )}

          {status === "ready" && (
            <>
              <p className="mt-6 text-muted-foreground">
                Wilt u zich uitschrijven voor e-mails van Volta Connection? Klik
                hieronder om te bevestigen.
              </p>
              <Button onClick={confirm} size="lg" className="mt-8">
                Bevestig uitschrijving
              </Button>
            </>
          )}

          {status === "submitting" && (
            <p className="mt-6 text-muted-foreground">Bezig met uitschrijven...</p>
          )}

          {status === "done" && (
            <p className="mt-6 text-foreground">
              U bent succesvol uitgeschreven. U ontvangt geen e-mails meer van ons.
            </p>
          )}

          {status === "already" && (
            <p className="mt-6 text-foreground">
              U bent al uitgeschreven — er is geen verdere actie nodig.
            </p>
          )}

          {status === "invalid" && (
            <p className="mt-6 text-destructive">
              Deze uitschrijflink is ongeldig of verlopen.
            </p>
          )}

          {status === "error" && (
            <p className="mt-6 text-destructive">
              Er ging iets mis. Probeer het later opnieuw of neem contact op via{" "}
              <a href="mailto:info@voltaconnection.nl" className="underline">
                info@voltaconnection.nl
              </a>
              .
            </p>
          )}
        </div>
      </section>
    </SiteLayout>
  );
};

export default Unsubscribe;