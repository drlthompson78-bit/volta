import { Link } from "react-router-dom";
import { ArrowRight, Award, HeartHandshake, Leaf, ShieldCheck, Building2, Home as HomeIcon } from "lucide-react";
import SiteLayout from "@/components/SiteLayout";
import ContactCta from "@/components/ContactCta";
import { Button } from "@/components/ui/button";
import heroAsset from "@/assets/hero-volta-monteur.jpeg.asset.json";
import elektroImg from "@/assets/expertise-elektro.jpg";
import dataImg from "@/assets/expertise-data.jpg";
import project1 from "@/assets/project-1.jpg";
import project2 from "@/assets/project-2.jpg";
import project3 from "@/assets/project-3.jpg";

const expertises = [
  {
    title: "Elektrotechniek",
    text: "Van groepenkasten en bekabeling tot complete installaties voor nieuwbouw en renovatie.",
    image: elektroImg,
    href: "/diensten/elektrotechniek",
  },
  {
    title: "Gebouwautomatisering",
    text: "UTP, WiFi, domotica en slimme gebouwsystemen die naadloos samenwerken.",
    image: dataImg,
    href: "/diensten/data-smart-building",
  },
];

const usps = [
  { icon: Award, title: "Vakmanschap", text: "Ervaren monteurs, gecertificeerd en altijd up-to-date met de laatste normen." },
  { icon: ShieldCheck, title: "Betrouwbaar", text: "Heldere afspraken, strakke planning en oplevering volgens NEN-richtlijnen." },
  { icon: Leaf, title: "Duurzaam", text: "Energiezuinige oplossingen die uw gebouw klaarmaken voor de toekomst." },
  { icon: HeartHandshake, title: "Persoonlijk", text: "Korte lijnen en één vast aanspreekpunt — van offerte tot oplevering." },
];

const projects = [
  { image: project1, title: "Kantoorrenovatie", location: "Utrecht" },
  { image: project2, title: "Smart home installatie", location: "Amersfoort" },
  { image: project3, title: "Industriële installatie", location: "Nieuwegein" },
];

const Index = () => {
  return (
    <SiteLayout>
      {/* HERO */}
      <section className="relative isolate overflow-hidden bg-[hsl(var(--brand-black))] text-white">
        <img
          src={heroAsset.url}
          alt="Volta Connection monteur installeert een groepenkast"
          className="absolute inset-0 h-full w-full object-cover object-[15%_15%] opacity-60"
          width={1920}
          height={1280}
        />
        <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/50 to-black/20" />
        <div className="container relative flex min-h-[78vh] flex-col justify-center py-24">
          <span className="mb-6 inline-flex w-fit items-center gap-2 border-l-2 border-primary pl-3 text-xs font-semibold uppercase tracking-[0.2em] text-white/80">
            Volta Connection Elektrotechniek
          </span>
          <h1 className="max-w-4xl text-4xl font-semibold leading-[1.05] sm:text-5xl md:text-6xl lg:text-7xl">
            Vakmanschap in <span className="text-primary">elektrotechniek</span> en data
          </h1>
          <p className="mt-6 max-w-2xl text-lg text-white/80">
            Wij realiseren betrouwbare elektrotechnische installaties en slimme datasystemen
            voor bedrijven, vastgoed en particulieren — door heel Nederland.
          </p>
          <div className="mt-10 flex flex-wrap gap-4">
            <Button asChild size="lg" className="group">
              <Link to="/contact">
                Neem contact op
                <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
              </Link>
            </Button>
            <Button asChild size="lg" variant="outline" className="border-white/30 bg-white/0 text-white hover:bg-white hover:text-foreground">
              <Link to="/diensten">Bekijk onze diensten</Link>
            </Button>
          </div>
        </div>
      </section>

      {/* EXPERTISES */}
      <section className="border-t border-border bg-background py-24">
        <div className="container">
          <div className="mb-14 flex flex-col items-start justify-between gap-6 md:flex-row md:items-end">
            <div>
              <span className="text-xs font-semibold uppercase tracking-[0.2em] text-primary">Onze expertises</span>
              <h2 className="mt-3 max-w-2xl text-3xl font-semibold leading-tight md:text-5xl">
                Twee disciplines, één integraal team
              </h2>
            </div>
            <p className="max-w-md text-muted-foreground">
              We verbinden elektrotechniek en data tot één oplossing die werkt — vandaag en morgen.
            </p>
          </div>

          <div className="grid gap-6 md:grid-cols-2">
            {expertises.map((e) => (
              <Link
                key={e.title}
                to={e.href}
                className="group relative block overflow-hidden rounded-sm bg-secondary"
              >
                <div className="aspect-[4/3] overflow-hidden">
                  <img
                    src={e.image}
                    alt={e.title}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                </div>
                <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/85 via-black/40 to-transparent p-8">
                  <h3 className="text-2xl font-semibold text-white md:text-3xl">{e.title}</h3>
                  <p className="mt-2 max-w-md text-white/80">{e.text}</p>
                  <span className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-primary">
                    Meer weten <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* USPs */}
      <section className="bg-secondary py-24">
        <div className="container">
          <div className="mb-14 max-w-2xl">
            <span className="text-xs font-semibold uppercase tracking-[0.2em] text-primary">Waarom Volta Connection</span>
            <h2 className="mt-3 text-3xl font-semibold leading-tight md:text-5xl">
              Eén partner voor uw complete installatie
            </h2>
          </div>
          <div className="grid gap-px overflow-hidden rounded-sm border border-border bg-border md:grid-cols-2 lg:grid-cols-4">
            {usps.map((u) => (
              <div key={u.title} className="flex flex-col gap-4 bg-background p-8">
                <span className="flex h-12 w-12 items-center justify-center rounded-sm bg-primary/10 text-primary">
                  <u.icon className="h-6 w-6" />
                </span>
                <h3 className="text-lg font-semibold">{u.title}</h3>
                <p className="text-sm leading-relaxed text-muted-foreground">{u.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* DOELGROEP */}
      <section className="bg-background py-24">
        <div className="container grid gap-6 md:grid-cols-2">
          <div className="rounded-sm border border-border p-10 transition-shadow hover:shadow-[var(--shadow-card)]">
            <Building2 className="h-10 w-10 text-primary" />
            <h3 className="mt-6 text-2xl font-semibold">Voor bedrijven</h3>
            <p className="mt-3 text-muted-foreground">
              Aannemers, vastgoedeigenaren, kantoren en industrie. Van engineering tot oplevering en beheer.
            </p>
            <Link to="/diensten" className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-primary hover:gap-3 transition-all">
              Zakelijke oplossingen <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
          <div className="rounded-sm border border-border p-10 transition-shadow hover:shadow-[var(--shadow-card)]">
            <HomeIcon className="h-10 w-10 text-primary" />
            <h3 className="mt-6 text-2xl font-semibold">Voor particulieren</h3>
            <p className="mt-3 text-muted-foreground">
              Verbouwing, nieuwbouw, slimme verlichting of een nieuwe groepenkast — vakkundig en netjes uitgevoerd.
            </p>
            <Link to="/contact" className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-primary hover:gap-3 transition-all">
              Vraag een offerte aan <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* PROJECTEN */}
      <section className="border-t border-border bg-background py-24">
        <div className="container">
          <div className="mb-14 flex items-end justify-between gap-6">
            <div>
              <span className="text-xs font-semibold uppercase tracking-[0.2em] text-primary">Recente projecten</span>
              <h2 className="mt-3 text-3xl font-semibold md:text-5xl">Een greep uit ons werk</h2>
            </div>
          </div>
          <div className="grid gap-6 md:grid-cols-3">
            {projects.map((p) => (
              <article key={p.title} className="group cursor-pointer overflow-hidden rounded-sm">
                <div className="aspect-[4/3] overflow-hidden bg-secondary">
                  <img
                    src={p.image}
                    alt={p.title}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                </div>
                <div className="pt-5">
                  <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">{p.location}</p>
                  <h3 className="mt-1 text-lg font-semibold group-hover:text-primary">{p.title}</h3>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <ContactCta />
    </SiteLayout>
  );
};

export default Index;
