import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import SiteLayout from "@/components/SiteLayout";
import ContactCta from "@/components/ContactCta";
import elektroImg from "@/assets/expertise-elektro.jpg";
import dataImg from "@/assets/expertise-data.jpg";

const services = [
  {
    title: "Elektrotechniek",
    text: "Complete elektrotechnische installaties voor nieuwbouw, renovatie en onderhoud. Groepenkasten, bekabeling, verlichting en onderhoud.",
    image: elektroImg,
    href: "/diensten/elektrotechniek",
    items: ["Groepenkasten", "Bekabeling", "Verlichting", "Nieuwbouw & renovatie", "Onderhoud"],
  },
  {
    title: "Gebouwautomatisering",
    text: "Datacommunicatie en gebouwautomatisering die schaalbaar, veilig en toekomstbestendig is. Van datapunten tot complete domoticasystemen.",
    image: dataImg,
    href: "/diensten/data-smart-building",
    items: ["UTP-bekabeling", "Netwerk & WiFi", "Domotica", "Audio/video"],
  },
];

const Diensten = () => {
  return (
    <SiteLayout>
      <section className="border-b border-border bg-secondary py-20">
        <div className="container">
          <span className="text-xs font-semibold uppercase tracking-[0.2em] text-primary">Diensten</span>
          <h1 className="mt-4 max-w-3xl text-4xl font-semibold leading-tight md:text-6xl">
            Wat we voor u kunnen betekenen
          </h1>
          <p className="mt-6 max-w-2xl text-lg text-muted-foreground">
            Volta Connection biedt twee complementaire disciplines: elektrotechniek en data & smart building.
            Samen vormen ze een complete installatie waar u jaren plezier van heeft.
          </p>
        </div>
      </section>

      <section className="bg-background py-24">
        <div className="container space-y-24">
          {services.map((s, idx) => (
            <div
              key={s.title}
              className={`grid items-center gap-10 md:grid-cols-2 md:gap-16 ${idx % 2 ? "md:[&>*:first-child]:order-2" : ""}`}
            >
              <div className="overflow-hidden rounded-sm">
                <img src={s.image} alt={s.title} loading="lazy" className="h-full w-full object-cover" />
              </div>
              <div>
                <span className="text-xs font-semibold uppercase tracking-[0.2em] text-primary">0{idx + 1}</span>
                <h2 className="mt-3 text-3xl font-semibold md:text-4xl">{s.title}</h2>
                <p className="mt-4 text-muted-foreground">{s.text}</p>
                <ul className="mt-6 grid grid-cols-2 gap-y-2 text-sm">
                  {s.items.map((i) => (
                    <li key={i} className="flex items-center gap-2">
                      <span className="h-1.5 w-1.5 rounded-full bg-primary" />
                      {i}
                    </li>
                  ))}
                </ul>
                <Link
                  to={s.href}
                  className="mt-8 inline-flex items-center gap-2 text-sm font-semibold text-primary hover:gap-3 transition-all"
                >
                  Meer over {s.title} <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </div>
          ))}
        </div>
      </section>

      <ContactCta />
    </SiteLayout>
  );
};

export default Diensten;