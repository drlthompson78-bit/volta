import { useState } from "react";
import { Mail, Phone, Clock, Send } from "lucide-react";
import SiteLayout from "@/components/SiteLayout";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { toast } from "@/hooks/use-toast";
import { supabase } from "@/integrations/supabase/client";
import { z } from "zod";

const contactSchema = z.object({
  name: z.string().trim().min(1, "Naam is verplicht").max(100),
  company: z.string().trim().max(150).optional(),
  email: z.string().trim().email("Ongeldig e-mailadres").max(255),
  phone: z.string().trim().max(40).optional(),
  service: z.string().trim().max(60).optional(),
  message: z.string().trim().min(1, "Bericht is verplicht").max(2000, "Maximaal 2000 tekens"),
  website: z.string().max(0).optional(),
});

const Contact = () => {
  const [submitting, setSubmitting] = useState(false);

  const onSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    const fd = new FormData(form);
    const raw = {
      name: String(fd.get("name") ?? ""),
      company: String(fd.get("company") ?? ""),
      email: String(fd.get("email") ?? ""),
      phone: String(fd.get("phone") ?? ""),
      service: String(fd.get("service") ?? ""),
      message: String(fd.get("message") ?? ""),
      website: String(fd.get("website") ?? ""),
    };

    const parsed = contactSchema.safeParse(raw);
    if (!parsed.success) {
      const first = Object.values(parsed.error.flatten().fieldErrors).flat()[0];
      toast({
        title: "Controleer het formulier",
        description: first ?? "Er ontbreekt of klopt iets niet.",
        variant: "destructive",
      });
      return;
    }

    setSubmitting(true);
    try {
      const { data, error } = await supabase.functions.invoke("send-contact", {
        body: parsed.data,
      });
      if (error || (data && (data as { error?: string }).error)) {
        throw new Error(error?.message ?? "Versturen mislukt");
      }
      toast({
        title: "Bedankt voor uw bericht!",
        description: "We nemen zo snel mogelijk contact met u op.",
      });
      form.reset();
    } catch (err) {
      console.error(err);
      toast({
        title: "Versturen mislukt",
        description: "Probeer het later opnieuw of bel ons direct op +31 6 12278070.",
        variant: "destructive",
      });
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <SiteLayout>
      <section className="border-b border-border bg-secondary py-20">
        <div className="container max-w-4xl">
          <span className="text-xs font-semibold uppercase tracking-[0.2em] text-primary">Contact</span>
          <h1 className="mt-4 text-4xl font-semibold leading-tight md:text-6xl">
            Laten we iets <span className="text-primary">moois</span> bouwen
          </h1>
          <p className="mt-6 max-w-2xl text-lg text-muted-foreground">
            Neem contact op voor een vrijblijvende offerte of een gesprek met een van onze specialisten.
            We reageren doorgaans binnen één werkdag.
          </p>
        </div>
      </section>

      <section className="bg-background py-20">
        <div className="container grid gap-12 lg:grid-cols-[1.4fr,1fr]">
          <form onSubmit={onSubmit} className="rounded-sm border border-border bg-background p-8 md:p-10">
            <h2 className="text-2xl font-semibold">Stuur ons een bericht</h2>
            <p className="mt-2 text-sm text-muted-foreground">Velden met * zijn verplicht.</p>

            <div className="mt-8 grid gap-5 md:grid-cols-2">
              {/* Honeypot — hidden from real users, often filled by bots */}
              <div className="hidden" aria-hidden="true">
                <label htmlFor="website">Website</label>
                <input id="website" name="website" type="text" tabIndex={-1} autoComplete="off" />
              </div>
              <div className="space-y-2">
                <Label htmlFor="name">Naam *</Label>
                <Input id="name" name="name" required placeholder="Uw naam" />
              </div>
              <div className="space-y-2">
                <Label htmlFor="company">Bedrijf</Label>
                <Input id="company" name="company" placeholder="Bedrijfsnaam" />
              </div>
              <div className="space-y-2">
                <Label htmlFor="email">E-mail *</Label>
                <Input id="email" name="email" type="email" required placeholder="naam@bedrijf.nl" />
              </div>
              <div className="space-y-2">
                <Label htmlFor="phone">Telefoon</Label>
                <Input id="phone" name="phone" type="tel" placeholder="+31 6 ..." />
              </div>
              <div className="space-y-2 md:col-span-2">
                <Label htmlFor="service">Onderwerp</Label>
                <Select name="service">
                  <SelectTrigger id="service">
                    <SelectValue placeholder="Kies een dienst" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="elektrotechniek">Elektrotechniek</SelectItem>
                    <SelectItem value="data-smart-building">Data & Smart Building</SelectItem>
                    <SelectItem value="storing">Storing / spoed</SelectItem>
                    <SelectItem value="overig">Overig</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-2 md:col-span-2">
                <Label htmlFor="message">Bericht *</Label>
                <Textarea id="message" name="message" required rows={6} placeholder="Vertel ons over uw project..." />
              </div>
            </div>

            <Button type="submit" size="lg" className="mt-8 w-full md:w-auto" disabled={submitting}>
              {submitting ? "Versturen..." : (<>Verstuur bericht <Send className="ml-2 h-4 w-4" /></>)}
            </Button>
          </form>

          <aside className="space-y-8">
            <div className="rounded-sm bg-[hsl(var(--brand-black))] p-8 text-white">
              <h2 className="text-xl font-semibold">Direct contact</h2>
              <ul className="mt-6 space-y-5 text-sm">
                <li className="flex items-start gap-4">
                  <Phone className="mt-0.5 h-5 w-5 text-primary" />
                  <div>
                    <p className="font-semibold">Telefoon</p>
                    <a href="tel:+31612278070" className="text-white/70 hover:text-primary">+31 6 12278070</a>
                  </div>
                </li>
                <li className="flex items-start gap-4">
                  <Mail className="mt-0.5 h-5 w-5 text-primary" />
                  <div>
                    <p className="font-semibold">E-mail</p>
                    <a href="mailto:info@voltaconnection.nl" className="text-white/70 hover:text-primary">info@voltaconnection.nl</a>
                  </div>
                </li>
                <li className="flex items-start gap-4">
                  <Clock className="mt-0.5 h-5 w-5 text-primary" />
                  <div>
                    <p className="font-semibold">Openingstijden</p>
                    <p className="text-white/70">Ma–vr 08:00 – 17:00</p>
                  </div>
                </li>
              </ul>
            </div>
          </aside>
        </div>
      </section>
    </SiteLayout>
  );
};

export default Contact;