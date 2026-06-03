import { createFileRoute } from "@tanstack/react-router";
import { motion } from "framer-motion";
import { Flame, Sparkles, Heart, MapPin, Phone } from "lucide-react";
import { PageTransition } from "../components/PageTransition";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "Notre Histoire — MAHARAJA Lomé" },
      { name: "description", content: "L'âme de MAHARAJA, restaurant indien gastronomique à Lomé : tandoor, héritage royal, hospitalité indienne." },
    ],
  }),
  component: AboutPage,
});

function AboutPage() {
  return (
    <PageTransition>
      <section className="relative pt-32 pb-20 bg-deep mandala-bg">
        <div className="mx-auto max-w-4xl px-5 text-center">
          <p className="font-display text-xs tracking-[0.4em] text-gold-dark">HÉRITAGE</p>
          <h1 className="font-display text-5xl md:text-7xl text-gold tracking-widest mt-3">NOTRE HISTOIRE</h1>
          <div className="diamond-divider mt-4">◇ ◆ ◇</div>
        </div>
      </section>

      <section className="py-20 bg-deep-soft">
        <div className="mx-auto max-w-6xl px-5 grid md:grid-cols-2 gap-12 items-center">
          <motion.div initial={{ opacity: 0, x: -20 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}>
            <h2 className="font-display text-3xl text-gold tracking-wider">L'ÂME DE MAHARAJA</h2>
            <div className="diamond-divider justify-start mt-3 mb-5" style={{ justifyContent: "flex-start" }}>◇</div>
            <p className="font-serif-elegant text-lg text-champagne/85 leading-relaxed">
              MAHARAJA est né d'un rêve : transporter Lomé au cœur de l'Inde royale. La cuisine des maharajas,
              la chaleur de l'hospitalité indienne, l'élégance d'un lounge feutré — tout ici raconte une histoire
              de voyage, de saveurs et de raffinement.
            </p>
            <p className="font-serif-elegant text-lg text-champagne/85 leading-relaxed mt-4">
              Notre brigade prépare chaque plat avec les techniques traditionnelles du sous-continent, des marinades
              du Punjab aux currys du Goa, en passant par les snacks de l'Inde du Sud.
            </p>
          </motion.div>
          <motion.img initial={{ opacity: 0, x: 20 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}
            src="https://images.unsplash.com/photo-1596797038530-2c107229654b?w=1000&q=80" alt="Indian spices"
            className="rounded-2xl border border-gold-soft h-[500px] w-full object-cover" loading="lazy" />
        </div>
      </section>

      <section className="py-20 bg-deep">
        <div className="mx-auto max-w-6xl px-5 grid md:grid-cols-2 gap-12 items-center">
          <motion.img initial={{ opacity: 0, x: -20 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}
            src="https://images.unsplash.com/photo-1567337710282-00832b415979?w=1000&q=80" alt="Tandoor oven"
            className="order-2 md:order-1 rounded-2xl border border-gold-soft h-[500px] w-full object-cover" loading="lazy" />
          <motion.div initial={{ opacity: 0, x: 20 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}
            className="order-1 md:order-2">
            <h2 className="font-display text-3xl text-gold tracking-wider">NOTRE CUISINE TANDOOR</h2>
            <div className="diamond-divider justify-start mt-3 mb-5" style={{ justifyContent: "flex-start" }}>◆</div>
            <p className="font-serif-elegant text-lg text-champagne/85 leading-relaxed">
              Le Tandoor — ce four traditionnel en terre cuite — atteint plus de 480°C. C'est dans cette
              chaleur intense que naissent nos pains soufflés, nos brochettes fumées et nos poulets marinés
              au yaourt épicé.
            </p>
            <p className="font-serif-elegant text-lg text-champagne/85 leading-relaxed mt-4">
              Cette technique millénaire est l'âme de notre cuisine. Chaque morceau emporte avec lui le parfum
              du charbon de bois et la magie d'un savoir-faire transmis de génération en génération.
            </p>
          </motion.div>
        </div>
      </section>

      <section className="py-20 bg-deep-soft">
        <div className="mx-auto max-w-4xl px-5 text-center">
          <h2 className="font-display text-3xl text-gold tracking-wider">DE L'INDE À LOMÉ</h2>
          <div className="diamond-divider mt-3 mb-6">◇</div>
          <p className="font-serif-elegant text-xl text-champagne/85 leading-relaxed">
            L'Afrique de l'Ouest et l'Inde partagent une histoire de commerce d'épices, de routes maritimes et
            de saveurs partagées. MAHARAJA célèbre ce pont culinaire, ici, au cœur de Lomé.
          </p>
        </div>
      </section>

      <section className="py-20 bg-deep">
        <div className="mx-auto max-w-6xl px-5">
          <div className="text-center mb-12">
            <h2 className="font-display text-3xl text-gold tracking-wider">NOS ENGAGEMENTS</h2>
            <div className="diamond-divider mt-3">◆</div>
          </div>
          <div className="grid md:grid-cols-3 gap-6">
            {[
              { Icon: Sparkles, title: "Authenticité", text: "Des recettes fidèles aux traditions régionales indiennes." },
              { Icon: Flame, title: "Fraîcheur des Ingrédients", text: "Épices importées, produits du marché, herbes du jour." },
              { Icon: Heart, title: "Hospitalité Royale", text: "Un service attentif, comme dans un palais." },
            ].map((c, i) => (
              <motion.div key={i} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.1 }} viewport={{ once: true }}
                className="glass-gold rounded-2xl p-8 text-center">
                <c.Icon className="w-10 h-10 text-gold mx-auto" />
                <h3 className="font-display text-lg tracking-widest text-gold mt-4">{c.title.toUpperCase()}</h3>
                <p className="font-serif-elegant text-champagne/75 mt-3">{c.text}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-12 bg-gradient-to-r from-gold-dark to-gold text-deep">
        <div className="mx-auto max-w-5xl px-5 grid sm:grid-cols-2 gap-4 text-center sm:text-left">
          <div className="flex items-center justify-center sm:justify-start gap-3"><MapPin className="w-6 h-6" /><span className="font-display text-sm">Immeuble RAMCO Assivito, Lomé</span></div>
          <div className="flex items-center justify-center sm:justify-start gap-3"><Phone className="w-6 h-6" /><span className="font-display text-sm">+228 91 91 01 01</span></div>
        </div>
      </section>
    </PageTransition>
  );
}
