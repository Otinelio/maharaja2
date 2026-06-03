import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X } from "lucide-react";
import { PageTransition } from "../components/PageTransition";

export const Route = createFileRoute("/gallery")({
  head: () => ({
    meta: [
      { title: "Galerie — MAHARAJA Lomé" },
      { name: "description", content: "Galerie photos : cuisine indienne, ambiance, vins et plats signature de MAHARAJA Lomé." },
    ],
  }),
  component: GalleryPage,
});

type Photo = { url: string; alt: string; cat: "cuisine" | "ambiance" | "boissons" };

const PHOTOS: Photo[] = [
  { url: "https://images.unsplash.com/photo-1599487488170-d11ec9c172f0?w=900&q=80", alt: "Chicken tikka tandoor", cat: "cuisine" },
  { url: "https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?w=900&q=80", alt: "Biryani saffron", cat: "cuisine" },
  { url: "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=900&q=80", alt: "Restaurant candlelit", cat: "ambiance" },
  { url: "https://images.unsplash.com/photo-1567337710282-00832b415979?w=900&q=80", alt: "Naan tandoor", cat: "cuisine" },
  { url: "https://images.unsplash.com/photo-1668236543090-82eba5ee5976?w=900&q=80", alt: "Masala dosa", cat: "cuisine" },
  { url: "https://images.unsplash.com/photo-1601050690597-df0568f70950?w=900&q=80", alt: "Gulab jamun", cat: "cuisine" },
  { url: "https://images.unsplash.com/photo-1510812431401-41d2bd2722f3?w=900&q=80", alt: "Wine glasses", cat: "boissons" },
  { url: "https://images.unsplash.com/photo-1596797038530-2c107229654b?w=900&q=80", alt: "Indian spices", cat: "ambiance" },
  { url: "https://images.unsplash.com/photo-1631452180519-c014fe946bc7?w=900&q=80", alt: "Paneer curry", cat: "cuisine" },
  { url: "https://images.unsplash.com/photo-1571805341302-f857530daf41?w=900&q=80", alt: "Mango lassi", cat: "boissons" },
  { url: "https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=900&q=80", alt: "Restaurant interior", cat: "ambiance" },
  { url: "https://images.unsplash.com/photo-1551024709-8f23befc6f87?w=900&q=80", alt: "Dessert plating", cat: "cuisine" },
];

const FILTERS: { id: Photo["cat"] | "all"; label: string }[] = [
  { id: "all", label: "Tout" },
  { id: "cuisine", label: "Cuisine" },
  { id: "boissons", label: "Boissons" },
  { id: "ambiance", label: "Ambiance" },
];

function GalleryPage() {
  const [filter, setFilter] = useState<Photo["cat"] | "all">("all");
  const [lightbox, setLightbox] = useState<Photo | null>(null);
  const visible = filter === "all" ? PHOTOS : PHOTOS.filter((p) => p.cat === filter);

  return (
    <PageTransition>
      <section className="relative pt-32 pb-12 bg-deep mandala-bg">
        <div className="mx-auto max-w-7xl px-5 text-center">
          <p className="font-display text-xs tracking-[0.4em] text-gold-dark">L'ATELIER</p>
          <h1 className="font-display text-5xl md:text-7xl text-gold tracking-widest mt-3">GALERIE</h1>
          <div className="diamond-divider mt-4">◇ ◆ ◇</div>
        </div>
      </section>

      <section className="py-8 bg-deep border-y border-gold-soft sticky top-20 z-30 backdrop-blur" style={{ background: "rgba(26,20,0,0.92)" }}>
        <div className="mx-auto max-w-7xl px-5 flex gap-2 justify-center flex-wrap">
          {FILTERS.map((f) => (
            <button key={f.id} onClick={() => setFilter(f.id)}
              className={`px-5 py-2 rounded-full font-display text-xs tracking-widest border transition ${filter === f.id ? "bg-gold text-deep border-gold" : "border-gold-soft text-champagne hover:border-gold"}`}>
              {f.label.toUpperCase()}
            </button>
          ))}
        </div>
      </section>

      <section className="py-12 bg-deep">
        <div className="mx-auto max-w-7xl px-5 columns-1 sm:columns-2 lg:columns-3 gap-4 space-y-4">
          {visible.map((p, i) => (
            <motion.button key={p.url} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: (i % 6) * 0.05 }} viewport={{ once: true }}
              onClick={() => setLightbox(p)}
              className="block w-full break-inside-avoid rounded-xl overflow-hidden border border-gold-soft hover:border-gold transition group">
              <img src={p.url} alt={p.alt} loading="lazy"
                className="w-full h-auto group-hover:scale-105 transition-transform duration-700" />
            </motion.button>
          ))}
        </div>
      </section>

      <AnimatePresence>
        {lightbox && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            onClick={() => setLightbox(null)}
            className="fixed inset-0 bg-black/90 z-[80] flex items-center justify-center p-5">
            <button className="absolute top-5 right-5 text-gold p-2"><X /></button>
            <motion.img initial={{ scale: 0.9 }} animate={{ scale: 1 }} src={lightbox.url} alt={lightbox.alt}
              className="max-w-full max-h-full rounded-2xl border border-gold" />
          </motion.div>
        )}
      </AnimatePresence>
    </PageTransition>
  );
}
