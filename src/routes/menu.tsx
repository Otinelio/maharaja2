import { createFileRoute } from "@tanstack/react-router";
import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { Plus, ShoppingCart, Leaf } from "lucide-react";
import { PageTransition } from "../components/PageTransition";
import { MENU, FOOD_CATEGORIES, DRINK_CATEGORIES, type MenuItem } from "../data/menu";
import { useCart } from "../store/cartStore";
import { Mandala } from "../components/MysorePattern";

export const Route = createFileRoute("/menu")({
  head: () => ({
    meta: [
      { title: "Menu — MAHARAJA Lomé" },
      { name: "description", content: "Découvrez notre carte complète : entrées tandoor, biryani, plats végétariens, viandes, vins et champagnes." },
    ],
  }),
  component: MenuPage,
});

function MenuPage() {
  const [tab, setTab] = useState<"food" | "drinks">("food");
  const [active, setActive] = useState<string>(FOOD_CATEGORIES[0].id);
  const addItem = useCart((s) => s.add);
  const cartCount = useCart((s) => s.count());
  const setCartOpen = useCart((s) => s.setOpen);

  const categories = tab === "food" ? FOOD_CATEGORIES : DRINK_CATEGORIES;

  useEffect(() => {
    setActive(categories[0].id);
  }, [tab]); // eslint-disable-line

  useEffect(() => {
    const hash = window.location.hash.slice(1);
    if (hash && MENU.find((c) => c.id === hash)) {
      const cat = MENU.find((c) => c.id === hash)!;
      setTab(cat.group);
      setTimeout(() => {
        setActive(hash);
        document.getElementById(hash)?.scrollIntoView({ behavior: "smooth", block: "start" });
      }, 300);
    }
  }, []);

  return (
    <PageTransition>
      {/* HERO */}
      <section className="relative pt-32 pb-16 bg-deep mandala-bg overflow-hidden">
        <Mandala className="absolute -top-20 right-0 w-[500px] text-gold opacity-10 animate-spin-slow pointer-events-none" />
        <div className="relative mx-auto max-w-7xl px-5 text-center">
          <p className="font-display text-xs tracking-[0.4em] text-gold-dark">LA CARTE</p>
          <h1 className="font-display text-5xl md:text-7xl text-gold tracking-widest mt-3">NOTRE MENU</h1>
          <div className="diamond-divider mt-4">◇ ◆ ◇</div>
          <p className="font-serif-elegant italic text-xl text-champagne/80 mt-4">Une cuisine authentique préparée avec passion</p>
        </div>
      </section>

      {/* FOOD/DRINKS TOGGLE */}
      <div className="sticky top-20 z-30 bg-deep/95 backdrop-blur border-b border-gold-soft">
        <div className="mx-auto max-w-7xl px-5 py-4 flex gap-3 justify-center">
          <button onClick={() => setTab("food")}
            className={`px-6 py-2 rounded-full font-display text-xs tracking-widest border transition ${tab === "food" ? "bg-gold text-deep border-gold" : "border-gold-soft text-champagne"}`}>
            CUISINE
          </button>
          <button onClick={() => setTab("drinks")}
            className={`px-6 py-2 rounded-full font-display text-xs tracking-widest border transition ${tab === "drinks" ? "bg-gold text-deep border-gold" : "border-gold-soft text-champagne"}`}>
            BOISSONS &amp; CAVE
          </button>
        </div>
        {/* Category tabs */}
        <div className="border-t border-gold-soft overflow-x-auto">
          <div className="mx-auto max-w-7xl px-5 py-3 flex gap-1 whitespace-nowrap">
            {categories.map((c) => (
              <button key={c.id} onClick={() => {
                setActive(c.id);
                document.getElementById(c.id)?.scrollIntoView({ behavior: "smooth", block: "start" });
              }}
                className={`px-4 py-1.5 text-xs font-display tracking-widest uppercase transition relative ${active === c.id ? "text-gold" : "text-champagne/60 hover:text-champagne"}`}>
                {c.label}
                {active === c.id && <span className="absolute -bottom-0.5 left-2 right-2 h-px bg-gold" />}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* SECTIONS */}
      <section className="py-12 bg-deep">
        <div className="mx-auto max-w-5xl px-5 space-y-16">
          {categories.map((cat) => (
            <div key={cat.id} id={cat.id} className="scroll-mt-48">
              <div className="text-center mb-8">
                <div className="diamond-divider">◇ ◆ ◇</div>
                <h2 className="font-display text-3xl md:text-4xl text-gold tracking-widest mt-4 uppercase">{cat.label}</h2>
                {cat.subtitle && <p className="font-serif-elegant italic text-champagne/70 mt-3 max-w-2xl mx-auto">{cat.subtitle}</p>}
              </div>
              <div className="grid sm:grid-cols-2 gap-4">
                {cat.items.map((item) => (
                  <DishCard key={item.id} item={item} onAdd={addItem} />
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Floating cart */}
      {cartCount > 0 && (
        <motion.button initial={{ y: 100 }} animate={{ y: 0 }}
          onClick={() => setCartOpen(true)}
          className="fixed bottom-6 right-6 z-40 btn-gold shadow-2xl">
          <ShoppingCart className="w-4 h-4" />
          Panier ({cartCount})
        </motion.button>
      )}
    </PageTransition>
  );
}

function DishCard({ item, onAdd }: { item: MenuItem; onAdd: (l: { id: string; name: string; price: number }) => void }) {
  return (
    <motion.div initial={{ opacity: 0, y: 10 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
      className="glass-gold rounded-lg p-5 flex flex-col">
      <div className="flex items-start justify-between gap-3">
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2">
            <h3 className="font-serif-elegant text-xl text-champagne">{item.name}</h3>
            {item.veg && <Leaf className="w-3.5 h-3.5 text-green-400" />}
          </div>
          {item.desc && <p className="text-sm text-champagne/65 mt-1.5 leading-relaxed">{item.desc}</p>}
        </div>
        <div className="text-right shrink-0">
          <div className="font-display text-gold text-base">{item.price.toLocaleString()}</div>
          <div className="font-display text-[10px] text-gold/70 tracking-widest">FCFA</div>
        </div>
      </div>
      <div className="flex items-center justify-between mt-4 pt-3 border-t border-gold-soft">
        {item.priceAlt && item.altLabel ? (
          <div className="flex gap-2">
            <button onClick={() => onAdd({ id: item.id, name: item.name, price: item.price })}
              className="text-[10px] font-display tracking-widest text-champagne border border-gold-soft rounded-full px-3 py-1 hover:bg-gold/10">VEG</button>
            <button onClick={() => onAdd({ id: item.id + "-alt", name: `${item.name} (${item.altLabel})`, price: item.priceAlt! })}
              className="text-[10px] font-display tracking-widest text-champagne border border-gold-soft rounded-full px-3 py-1 hover:bg-gold/10">{item.altLabel.toUpperCase()} • {item.priceAlt}</button>
          </div>
        ) : <span />}
        <button onClick={() => onAdd({ id: item.id, name: item.name, price: item.price })}
          className="ml-auto text-gold hover:text-gold-bright flex items-center gap-1 text-xs font-display tracking-widest">
          <Plus className="w-4 h-4" /> AJOUTER
        </button>
      </div>
    </motion.div>
  );
}
