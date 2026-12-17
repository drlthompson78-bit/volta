import { Link } from "react-router-dom";
import { Mail, Phone } from "lucide-react";
import logo from "@/assets/logo-volta-light.png";

const SiteFooter = () => {
  return (
    <footer className="border-t border-border bg-[hsl(var(--brand-black))] text-white">
      <div className="container grid gap-12 py-16 md:grid-cols-4">
        <div className="md:col-span-1">
          <img
            src={logo}
            alt="Volta Connection Elektrotechniek"
            className="h-14 w-auto"
            width={717}
            height={327}
          />
          <p className="mt-6 text-sm leading-relaxed text-white/70">
            Vakmanschap in elektrotechniek, data en smart building voor zakelijk en particulier.
          </p>
        </div>

        <div>
          <h3 className="text-xs font-semibold uppercase tracking-wider text-white/60">Diensten</h3>
          <ul className="mt-5 space-y-3 text-sm">
            <li><Link to="/diensten/elektrotechniek" className="text-white/90 hover:text-primary">Elektrotechniek</Link></li>
            <li><Link to="/diensten/data-smart-building" className="text-white/90 hover:text-primary">Gebouwautomatisering</Link></li>
            <li><Link to="/diensten" className="text-white/90 hover:text-primary">Alle diensten</Link></li>
          </ul>
        </div>

        <div>
          <h3 className="text-xs font-semibold uppercase tracking-wider text-white/60">Bedrijf</h3>
          <ul className="mt-5 space-y-3 text-sm">
            <li><Link to="/" className="text-white/90 hover:text-primary">Home</Link></li>
            <li><Link to="/contact" className="text-white/90 hover:text-primary">Contact</Link></li>
          </ul>
        </div>

        <div>
          <h3 className="text-xs font-semibold uppercase tracking-wider text-white/60">Contact</h3>
          <ul className="mt-5 space-y-3 text-sm text-white/90">
            <li className="flex items-start gap-3"><Phone className="mt-0.5 h-4 w-4 text-primary" /> <a href="tel:+31612278070" className="hover:text-primary">+31 6 12278070</a></li>
            <li className="flex items-start gap-3"><Mail className="mt-0.5 h-4 w-4 text-primary" /> <a href="mailto:info@voltaconnection.nl" className="hover:text-primary">info@voltaconnection.nl</a></li>
          </ul>
        </div>
      </div>
      <div className="border-t border-white/10">
        <div className="container flex flex-col items-start justify-between gap-2 py-6 text-xs text-white/50 md:flex-row md:items-center">
          <p>© {new Date().getFullYear()} Volta Connection Elektrotechniek. Alle rechten voorbehouden.</p>
          <p>KvK 75403803 · BTW NL002239470B85 · IBAN NL56ABNA0849829356</p>
        </div>
      </div>
    </footer>
  );
};

export default SiteFooter;