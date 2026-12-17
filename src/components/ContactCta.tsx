import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";

const ContactCta = () => (
  <section className="bg-[hsl(var(--brand-black))] py-20 text-white">
    <div className="container flex flex-col items-start gap-8 md:flex-row md:items-center md:justify-between">
      <div className="max-w-2xl">
        <h2 className="text-3xl font-semibold leading-tight md:text-4xl">
          Plan een vrijblijvend gesprek met onze specialisten
        </h2>
        <p className="mt-4 text-white/70">
          Of het nu gaat om een nieuwbouwproject, een verbouwing of structureel onderhoud — we denken graag mee.
        </p>
      </div>
      <Button asChild size="lg" className="group">
        <Link to="/contact">
          Neem contact op
          <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
        </Link>
      </Button>
    </div>
  </section>
);

export default ContactCta;