import { Link } from "@tanstack/react-router";
import { Instagram, MapPin, Phone, Mail, Clock } from "lucide-react";
import { Elephant, MysorePalace } from "./MysorePattern";

export function Footer() {
  return (
    <footer className="relative bg-deep border-t border-gold-soft mt-20 pt-16 overflow-hidden">
      <div className="mx-auto max-w-7xl px-5 lg:px-8 grid md:grid-cols-4 gap-10 pb-12">
        <div className="md:col-span-1">
          <div className="flex items-center gap-3">
            <Elephant className="w-12 h-12 text-gold" />
            <div>
              <div className="font-display text-xl tracking-[0.3em] text-gold">MAHARAJA</div>
              <div className="font-display text-[9px] tracking-[0.4em] text-champagne/60">LOUNGE &amp; FINE DINING</div>
            </div>
          </div>
          <p className="mt-4 font-serif-elegant italic text-champagne/80">Voyagez par vos papilles</p>
          <div className="mt-4 flex items-center gap-2 text-gold">
            <span className="inline-block w-2 h-3 rounded-full bg-gold-bright animate-flicker" style={{ filter: "blur(1px)" }} />
            <span className="text-xs tracking-widest uppercase font-display">Ouvert ce soir</span>
          </div>
        </div>

        <div>
          <h4 className="font-display text-xs tracking-[0.3em] text-gold uppercase mb-4">Navigation</h4>
          <ul className="space-y-2 text-sm text-champagne/80">
            <li><Link to="/" className="hover:text-gold">Accueil</Link></li>
            <li><Link to="/menu" className="hover:text-gold">Menu</Link></li>
            <li><Link to="/about" className="hover:text-gold">À Propos</Link></li>
            <li><Link to="/gallery" className="hover:text-gold">Galerie</Link></li>
            <li><Link to="/contact" className="hover:text-gold">Contact</Link></li>
            <li><Link to="/reserve" className="hover:text-gold">Réserver</Link></li>
          </ul>
        </div>

        <div>
          <h4 className="font-display text-xs tracking-[0.3em] text-gold uppercase mb-4">Contact</h4>
          <ul className="space-y-3 text-sm text-champagne/80">
            <li className="flex gap-2"><MapPin className="w-4 h-4 text-gold shrink-0 mt-0.5" /><span>1er étage, Immeuble RAMCO Assivito, Lomé, Togo</span></li>
            <li className="flex gap-2"><Phone className="w-4 h-4 text-gold shrink-0 mt-0.5" /><a href="tel:+22891910101" className="hover:text-gold">+228 91 91 01 01</a></li>
            <li className="flex gap-2"><Mail className="w-4 h-4 text-gold shrink-0 mt-0.5" /><a href="mailto:maharaja@ramco.tg" className="hover:text-gold">maharaja@ramco.tg</a></li>
            <li className="flex gap-2"><Instagram className="w-4 h-4 text-gold shrink-0 mt-0.5" /><a href="https://instagram.com/MAHARAJA_LOME" className="hover:text-gold">@MAHARAJA_LOME</a></li>
          </ul>
        </div>

        <div>
          <h4 className="font-display text-xs tracking-[0.3em] text-gold uppercase mb-4">Horaires</h4>
          <ul className="space-y-2 text-sm text-champagne/80">
            <li className="flex gap-2"><Clock className="w-4 h-4 text-gold shrink-0 mt-0.5" /><div><div>7j/7</div><div>11h00 — 15h00</div><div>18h00 — 23h00</div></div></li>
          </ul>
        </div>
      </div>

      <div className="border-t border-gold-soft px-5 lg:px-8 py-6 text-center text-xs text-champagne/50">
        © {new Date().getFullYear()} MAHARAJA Lomé. Tous droits réservés.
      </div>

      <MysorePalace className="absolute -bottom-2 left-0 right-0 w-full text-gold/30 pointer-events-none" />
    </footer>
  );
}
