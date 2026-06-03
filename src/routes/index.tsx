import { createFileRoute, Link } from "@tanstack/react-router";
import { motion } from "framer-motion";
import { ChefHat, Flame, UtensilsCrossed, Wine, Star, Phone, Clock, MapPin, ArrowRight } from "lucide-react";
import { PageTransition } from "../components/PageTransition";
import { Mandala, MysorePalace, Elephant } from "../components/MysorePattern";
import { FEATURED } from "../data/menu";
import { useCart } from "../store/cartStore";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "MAHARAJA Lomé — Restaurant Indien Gastronomique" },
      { name: "description", content: "Voyagez par vos papilles. Cuisine indienne authentique au coeur de Lomé. Tandoor, biryani, vins et champagnes." },
    ],
  }),
  component: HomePage,
});

const HIGHLIGHTS = [
  { Icon: ChefHat, label: "Cuisine Indienne Authentique" },
  { Icon: Flame, label: "Cuisine au Tandoor" },
  { Icon: UtensilsCrossed, label: "Biryani Royal" },
  { Icon: Wine, label: "Vins & Champagnes" },
];

const CATEGORIES = [
  { id: "entrees-veg", label: "Entrées & Tandoor", Icon: Flame },
  { id: "plats-veg", label: "Plats Végétariens", Icon: ChefHat },
  { id: "viandes-mer", label: "Viandes & Fruits de Mer", Icon: UtensilsCrossed },
  { id: "biryani", label: "Riz & Biryani", Icon: UtensilsCrossed },
  { id: "pains", label: "Pains Faits Maison", Icon: ChefHat },
  { id: "desserts", label: "Desserts Indiens", Icon: Wine },
];

const TESTIMONIALS = [
  { name: "Aïcha K.", text: "Une expérience digne d'un palais. Le butter chicken est divin, et le service impeccable.", role: "Expat — Lomé" },
  { name: "Jean-Marc R.", text: "Le meilleur biryani d'Afrique de l'Ouest. La carte des vins est à la hauteur de la cuisine.", role: "Critique culinaire" },
  { name: "Priya S.", text: "Comme à la maison, à Mumbai. Les épices, les pains au tandoor, tout est authentique.", role: "Diaspora indienne" },
];

function HomePage() {
  const addItem = useCart((s) => s.add);

  return (
    <PageTransition>
      {/* HERO */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-deep">
        <Mandala className="absolute inset-0 w-full h-full text-gold opacity-20 animate-spin-slow pointer-events-none" />
        <div className="absolute inset-0 bg-gradient-to-b from-deep via-deep/80 to-deep" />

        <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 1 }}
          className="relative z-10 text-center px-5 max-w-4xl">
          <Elephant className="w-20 h-20 text-gold mx-auto animate-float" />
          <div className="diamond-divider mt-6 mb-4">◇</div>
          <h1 className="font-display text-6xl md:text-8xl tracking-[0.2em] text-gold leading-none">MAHARAJA</h1>
          <p className="font-display text-sm md:text-base tracking-[0.5em] text-champagne mt-4">LOUNGE &amp; FINE DINING</p>
          <div className="diamond-divider mt-6 mb-6 text-gold">◇ ◆ ◇</div>
          <p className="font-serif-elegant italic text-2xl md:text-3xl text-champagne/90">Voyagez par vos papilles</p>
          <div className="mt-10 flex flex-col sm:flex-row gap-4 justify-center">
            <Link to="/menu" className="btn-gold">Voir le Menu</Link>
            <Link to="/reserve" className="btn-gold-outline">Réserver une Table</Link>
          </div>
        </motion.div>

        <div className="absolute bottom-8 left-1/2 -translate-x-1/2">
          <motion.div animate={{ height: ["20px", "50px", "20px"] }} transition={{ duration: 2, repeat: Infinity }}
            className="w-px bg-gold" />
        </div>
      </section>

      {/* HIGHLIGHTS */}
      <section className="py-20 bg-deep-soft border-y border-gold-soft">
        <div className="mx-auto max-w-7xl px-5 grid grid-cols-2 md:grid-cols-4 gap-5">
          {HIGHLIGHTS.map((h, i) => (
            <motion.div key={h.label} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }} viewport={{ once: true }}
              className="glass-gold rounded-xl p-6 text-center">
              <h.Icon className="w-8 h-8 text-gold mx-auto" />
              <p className="font-display text-xs tracking-widest text-champagne mt-3 uppercase">{h.label}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* MENU SPOTLIGHT */}
      <section className="relative py-24 bg-deep overflow-hidden">
        <MysorePalace className="absolute bottom-0 inset-x-0 w-full text-gold/10 pointer-events-none" />
        <div className="relative mx-auto max-w-7xl px-5">
          <div className="text-center mb-14">
            <p className="font-display text-xs tracking-[0.4em] text-gold-dark">SIGNATURE</p>
            <h2 className="font-display text-4xl md:text-5xl text-gold tracking-widest mt-2">NOS COUPS DE COEUR</h2>
            <div className="diamond-divider mt-4">◆</div>
          </div>
          <div className="grid md:grid-cols-3 gap-6">
            {FEATURED.map((f, i) => (
              <motion.div key={f.item.id} initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.15 }} viewport={{ once: true }}
                className="glass-gold rounded-xl overflow-hidden group">
                <div className="h-56 overflow-hidden relative">
                  <img src={f.image} alt={f.item.name} loading="lazy"
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" />
                  <div className="absolute inset-0 bg-gradient-to-t from-deep to-transparent" />
                </div>
                <div className="p-6">
                  <h3 className="font-serif-elegant text-2xl text-gold">{f.item.name}</h3>
                  <p className="text-sm text-champagne/70 mt-2 line-clamp-2">{f.item.desc}</p>
                  <div className="flex items-center justify-between mt-5">
                    <span className="font-display text-lg text-gold">{f.item.price.toLocaleString()} FCFA</span>
                    <button onClick={() => addItem({ id: f.item.id, name: f.item.name, price: f.item.price })}
                      className="btn-gold-outline !py-1.5 !px-3 !text-[10px]">Ajouter</button>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
          <div className="text-center mt-12">
            <Link to="/menu" className="btn-gold">Voir tout le menu <ArrowRight className="w-4 h-4" /></Link>
          </div>
        </div>
      </section>

      {/* ABOUT TEASER */}
      <section className="py-24 bg-deep-soft">
        <div className="mx-auto max-w-7xl px-5 grid md:grid-cols-2 gap-12 items-center">
          <motion.div initial={{ opacity: 0, x: -30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}>
            <p className="font-display text-xs tracking-[0.4em] text-gold-dark">L'EXPÉRIENCE</p>
            <h2 className="font-display text-4xl md:text-5xl text-gold mt-2 tracking-wider">MAHARAJA</h2>
            <div className="diamond-divider mt-4 mb-6 justify-start" style={{ justifyContent: "flex-start" }}>◇</div>
            <p className="font-serif-elegant text-xl text-champagne/85 leading-relaxed">
              Depuis notre cuisine Tandoor jusqu'à votre table, chaque plat est une invitation au voyage.
              MAHARAJA vous transporte au cœur de l'Inde royale, ici à Lomé.
            </p>
            <Link to="/about" className="btn-gold-outline mt-8">Notre Histoire <ArrowRight className="w-4 h-4" /></Link>
          </motion.div>
          <motion.div initial={{ opacity: 0, x: 30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}
            className="rounded-2xl overflow-hidden border border-gold-soft h-[500px]">
            <img src="https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=1200&q=80" alt="Restaurant candlelit"
              className="w-full h-full object-cover" loading="lazy" />
          </motion.div>
        </div>
      </section>

      {/* CATEGORIES */}
      <section className="py-24 bg-deep">
        <div className="mx-auto max-w-7xl px-5">
          <div className="text-center mb-14">
            <p className="font-display text-xs tracking-[0.4em] text-gold-dark">EXPLORER</p>
            <h2 className="font-display text-4xl md:text-5xl text-gold tracking-widest mt-2">NOS UNIVERS CULINAIRES</h2>
            <div className="diamond-divider mt-4">◆</div>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-3 gap-5">
            {CATEGORIES.map((c, i) => (
              <motion.div key={c.id} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.08 }} viewport={{ once: true }}>
                <Link to="/menu" hash={c.id}
                  className="glass-gold rounded-xl p-8 text-center block transition hover:scale-[1.02]">
                  <c.Icon className="w-10 h-10 text-gold mx-auto" />
                  <p className="font-display text-sm tracking-widest text-champagne mt-4 uppercase">{c.label}</p>
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* TESTIMONIALS */}
      <section className="py-24 bg-deep-soft">
        <div className="mx-auto max-w-7xl px-5">
          <div className="text-center mb-14">
            <div className="diamond-divider">◆ ◇ ◆</div>
            <h2 className="font-display text-4xl md:text-5xl text-gold tracking-widest mt-4">TÉMOIGNAGES</h2>
          </div>
          <div className="grid md:grid-cols-3 gap-6">
            {TESTIMONIALS.map((t, i) => (
              <motion.div key={i} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.1 }} viewport={{ once: true }}
                className="glass-gold rounded-xl p-8">
                <div className="flex gap-1 text-gold">{Array.from({ length: 5 }).map((_, j) => <Star key={j} className="w-4 h-4 fill-current" />)}</div>
                <p className="font-serif-elegant italic text-lg text-champagne/85 mt-4">"{t.text}"</p>
                <div className="mt-6 pt-4 border-t border-gold-soft">
                  <p className="font-display text-sm tracking-widest text-gold">{t.name}</p>
                  <p className="text-xs text-champagne/60">{t.role}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CONTACT BANNER */}
      <section className="py-16 bg-gradient-to-r from-gold-dark via-gold to-gold-dark text-deep">
        <div className="mx-auto max-w-7xl px-5 grid md:grid-cols-4 gap-6 items-center">
          <div className="flex items-center gap-3">
            <Phone className="w-6 h-6" />
            <div><div className="text-xs font-display tracking-widest">RÉSERVATIONS</div><div className="font-display text-lg font-bold">+228 91 91 01 01</div></div>
          </div>
          <div className="flex items-center gap-3">
            <Clock className="w-6 h-6" />
            <div><div className="text-xs font-display tracking-widest">OUVERT 7J/7</div><div className="font-display text-sm font-bold">11h-15h &amp; 18h-23h</div></div>
          </div>
          <div className="flex items-center gap-3">
            <MapPin className="w-6 h-6" />
            <div><div className="text-xs font-display tracking-widest">LOCALISATION</div><div className="font-display text-sm font-bold">Immeuble RAMCO Assivito</div></div>
          </div>
          <Link to="/reserve" className="bg-deep text-gold px-6 py-3 rounded-full font-display tracking-widest text-xs hover:bg-deep-soft border border-deep text-center">RÉSERVER</Link>
        </div>
      </section>
    </PageTransition>
  );
}
