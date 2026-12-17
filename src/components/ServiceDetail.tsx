import { Link } from "react-router-dom";
import { ArrowRight, CheckCircle2, type LucideIcon } from "lucide-react";
import SiteLayout from "@/components/SiteLayout";
import ContactCta from "@/components/ContactCta";
import { Button } from "@/components/ui/button";

export interface ServiceDetailProps {
  eyebrow: string;
  title: string;
  intro: string;
  heroImage: string;
  works: { icon: LucideIcon; title: string; text: string }[];
  steps: { title: string; text: string }[];
  projects: { image: string; title: string; location: string }[];
}

const ServiceDetail = ({ eyebrow, title, intro, heroImage, works, steps, projects }: ServiceDetailProps) => {
  return (
    <SiteLayout>
      <section className="relative isolate overflow-hidden bg-[hsl(var(--brand-black))] text-white">
        <img
          src={heroImage}
          alt={title}
          className="absolute inset-0 h-full w-full object-cover opacity-50"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/50 to-black/30" />
        <div className="container relative flex min-h-[55vh] flex-col justify-center py-20">
          <Link to="/diensten" className="mb-6 inline-flex w-fit items-center gap-2 text-xs font-semibold uppercase tracking-[0.2em] text-white/70 hover:text-primary">
            ← {eyebrow}
          </Link>
          <h1 className="max-w-3xl text-4xl font-semibold leading-tight md:text-6xl">{title}</h1>
          <p className="mt-6 max-w-2xl text-lg text-white/80">{intro}</p>
        </div>
      </section>

      <section className="bg-background py-24">
        <div className="container">
          <div className="mb-12 max-w-2xl">
            <span className="text-xs font-semibold uppercase tracking-[0.2em] text-primary">Onze werkzaamheden</span>
            <h2 className="mt-3 text-3xl font-semibold md:text-4xl">Wat we leveren</h2>
          </div>
          <div className="grid gap-px overflow-hidden rounded-sm border border-border bg-border md:grid-cols-2 lg:grid-cols-3">
            {works.map((w) => (
              <div key={w.title} className="flex flex-col gap-4 bg-background p-8">
                <span className="flex h-12 w-12 items-center justify-center rounded-sm bg-primary/10 text-primary">
                  <w.icon className="h-6 w-6" />
                </span>
                <h3 className="text-lg font-semibold">{w.title}</h3>
                <p className="text-sm leading-relaxed text-muted-foreground">{w.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-secondary py-24">
        <div className="container">
          <div className="mb-12 max-w-2xl">
            <span className="text-xs font-semibold uppercase tracking-[0.2em] text-primary">Onze werkwijze</span>
            <h2 className="mt-3 text-3xl font-semibold md:text-4xl">Helder proces, geen verrassingen</h2>
          </div>
          <ol className="grid gap-6 md:grid-cols-4">
            {steps.map((s, i) => (
              <li key={s.title} className="rounded-sm border border-border bg-background p-6">
                <span className="text-3xl font-semibold text-primary">0{i + 1}</span>
                <h3 className="mt-3 text-base font-semibold">{s.title}</h3>
                <p className="mt-2 text-sm text-muted-foreground">{s.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="bg-background py-24">
        <div className="container">
          <div className="mb-12">
            <span className="text-xs font-semibold uppercase tracking-[0.2em] text-primary">Projecten</span>
            <h2 className="mt-3 text-3xl font-semibold md:text-4xl">Voorbeelden uit de praktijk</h2>
          </div>
          <div className="grid gap-6 md:grid-cols-3">
            {projects.map((p) => (
              <article key={p.title} className="group overflow-hidden rounded-sm">
                <div className="aspect-[4/3] overflow-hidden bg-secondary">
                  <img src={p.image} alt={p.title} loading="lazy" className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105" />
                </div>
                <div className="pt-5">
                  <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">{p.location}</p>
                  <h3 className="mt-1 text-lg font-semibold">{p.title}</h3>
                </div>
              </article>
            ))}
          </div>
          <div className="mt-12">
            <Button asChild size="lg" variant="outline">
              <Link to="/contact">
                Bespreek uw project <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
            </Button>
          </div>
        </div>
      </section>

      <ContactCta />
    </SiteLayout>
  );
};

export default ServiceDetail;
export { CheckCircle2 };