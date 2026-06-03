import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Plus, Minus, X, Leaf, CheckCircle2 } from "lucide-react";
import { Elephant } from "../components/MysorePattern";
import { FOOD_CATEGORIES, type MenuItem } from "../data/menu";
import { useOrders } from "../store/orderStore";

export const Route = createFileRoute("/table/$tableNumber")({
  component: TablePage,
});

type Line = { id: string; name: string; price: number; qty: number };

function TablePage() {
  const { tableNumber } = Route.useParams();
  const [active, setActive] = useState(FOOD_CATEGORIES[0].id);
  const [lines, setLines] = useState<Line[]>([]);
  const [showCart, setShowCart] = useState(false);
  const [askName, setAskName] = useState(false);
  const [name, setName] = useState("");
  const [done, setDone] = useState(false);
  const addOrder = useOrders((s) => s.add);

  const add = (it: MenuItem) => {
    setLines((ls) => {
      const ex = ls.find((l) => l.id === it.id);
      if (ex) return ls.map((l) => (l.id === it.id ? { ...l, qty: l.qty + 1 } : l));
      return [...ls, { id: it.id, name: it.name, price: it.price, qty: 1 }];
    });
  };
  const setQty = (id: string, qty: number) =>
    setLines((ls) => qty <= 0 ? ls.filter((l) => l.id !== id) : ls.map((l) => (l.id === id ? { ...l, qty } : l)));

  const total = lines.reduce((s, l) => s + l.price * l.qty, 0);
  const count = lines.reduce((s, l) => s + l.qty, 0);

  const confirm = () => {
    addOrder({ table: tableNumber, customerName: name || `Table ${tableNumber}`, items: lines, total });
    setDone(true);
    setLines([]);
    setAskName(false);
    setShowCart(false);
  };

  if (done) {
    return (
      <div className="min-h-screen bg-deep flex items-center justify-center p-5 mandala-bg">
        <motion.div initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }}
          className="text-center max-w-md">
          <CheckCircle2 className="w-20 h-20 text-gold mx-auto" />
          <Elephant className="w-16 h-16 text-gold mx-auto mt-4" />
          <h2 className="font-display text-3xl text-gold tracking-widest mt-6">COMMANDE ENVOYÉE</h2>
          <div className="diamond-divider mt-4 mb-4">◇</div>
          <p className="font-serif-elegant italic text-champagne/80 text-lg">
            Votre commande a bien été envoyée. Notre équipe vous servira très bientôt.
          </p>
          <button onClick={() => setDone(false)} className="btn-gold mt-8">Commander à nouveau</button>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-deep pb-32">
      <header className="sticky top-0 z-30 bg-deep/95 backdrop-blur border-b border-gold-soft">
        <div className="px-5 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <Elephant className="w-9 h-9 text-gold" />
            <div>
              <div className="font-display text-sm tracking-[0.3em] text-gold">MAHARAJA</div>
              <div className="text-[10px] font-display tracking-widest text-champagne/60">EN SALLE</div>
            </div>
          </div>
          <div className="text-right">
            <div className="text-[10px] font-display tracking-widest text-gold-dark">TABLE</div>
            <div className="font-display text-3xl text-gold">{tableNumber}</div>
          </div>
        </div>
        <div className="overflow-x-auto border-t border-gold-soft">
          <div className="flex gap-1 px-5 py-2 whitespace-nowrap">
            {FOOD_CATEGORIES.map((c) => (
              <button key={c.id} onClick={() => { setActive(c.id); document.getElementById("cat-" + c.id)?.scrollIntoView({ behavior: "smooth", block: "start" }); }}
                className={`px-3 py-1 text-[10px] font-display tracking-widest uppercase ${active === c.id ? "text-gold border-b-2 border-gold" : "text-champagne/60"}`}>
                {c.label}
              </button>
            ))}
          </div>
        </div>
      </header>

      <main className="px-5 py-6 space-y-10 max-w-2xl mx-auto">
        {FOOD_CATEGORIES.map((c) => (
          <section key={c.id} id={"cat-" + c.id} className="scroll-mt-32">
            <h2 className="font-display text-xl text-gold tracking-widest uppercase">{c.label}</h2>
            <div className="diamond-divider justify-start my-3" style={{ justifyContent: "flex-start" }}>◇</div>
            <div className="space-y-3">
              {c.items.map((it) => {
                const ln = lines.find((l) => l.id === it.id);
                return (
                  <div key={it.id} className="glass-gold rounded-lg p-4 flex gap-3 items-start">
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2">
                        <h3 className="font-serif-elegant text-base text-champagne">{it.name}</h3>
                        {it.veg && <Leaf className="w-3 h-3 text-green-400" />}
                      </div>
                      {it.desc && <p className="text-xs text-champagne/60 mt-1">{it.desc}</p>}
                      <div className="font-display text-gold text-sm mt-2">{it.price.toLocaleString()} FCFA</div>
                    </div>
                    {ln ? (
                      <div className="flex items-center gap-1 shrink-0">
                        <button onClick={() => setQty(it.id, ln.qty - 1)} className="w-8 h-8 rounded-full border border-gold text-gold flex items-center justify-center"><Minus className="w-3 h-3" /></button>
                        <span className="w-6 text-center text-gold font-bold">{ln.qty}</span>
                        <button onClick={() => setQty(it.id, ln.qty + 1)} className="w-8 h-8 rounded-full bg-gold text-deep flex items-center justify-center"><Plus className="w-3 h-3" /></button>
                      </div>
                    ) : (
                      <button onClick={() => add(it)} className="w-9 h-9 rounded-full bg-gold text-deep flex items-center justify-center shrink-0"><Plus className="w-4 h-4" /></button>
                    )}
                  </div>
                );
              })}
            </div>
          </section>
        ))}
      </main>

      {count > 0 && !showCart && (
        <button onClick={() => setShowCart(true)}
          className="fixed bottom-4 left-4 right-4 z-30 btn-gold !py-4 justify-between shadow-2xl">
          <span>{count} article{count > 1 ? "s" : ""}</span>
          <span>{total.toLocaleString()} FCFA</span>
          <span>ENVOYER →</span>
        </button>
      )}

      <AnimatePresence>
        {showCart && (
          <motion.div initial={{ y: "100%" }} animate={{ y: 0 }} exit={{ y: "100%" }}
            className="fixed inset-x-0 bottom-0 top-20 z-40 bg-deep-soft rounded-t-3xl border-t border-gold flex flex-col">
            <header className="p-5 flex items-center justify-between border-b border-gold-soft">
              <h3 className="font-display text-xl text-gold tracking-widest">VOTRE COMMANDE</h3>
              <button onClick={() => setShowCart(false)} className="text-champagne"><X /></button>
            </header>
            <div className="flex-1 overflow-y-auto p-5 space-y-3">
              {lines.map((l) => (
                <div key={l.id} className="glass-gold rounded-lg p-3 flex items-center gap-3">
                  <div className="flex-1"><div className="font-serif-elegant text-champagne">{l.name}</div><div className="text-xs text-gold">{l.price} FCFA</div></div>
                  <div className="flex items-center gap-1">
                    <button onClick={() => setQty(l.id, l.qty - 1)} className="w-7 h-7 rounded-full border border-gold-soft text-gold flex items-center justify-center"><Minus className="w-3 h-3" /></button>
                    <span className="w-6 text-center text-champagne">{l.qty}</span>
                    <button onClick={() => setQty(l.id, l.qty + 1)} className="w-7 h-7 rounded-full border border-gold-soft text-gold flex items-center justify-center"><Plus className="w-3 h-3" /></button>
                  </div>
                </div>
              ))}
            </div>
            <div className="p-5 border-t border-gold-soft space-y-3">
              <div className="flex justify-between font-display text-gold"><span className="text-xs tracking-widest">TOTAL</span><span className="text-2xl">{total.toLocaleString()} FCFA</span></div>
              <button onClick={() => setAskName(true)} className="btn-gold w-full justify-center">Confirmer la commande</button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {askName && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-black/80 flex items-center justify-center p-5">
            <motion.div initial={{ scale: 0.95 }} animate={{ scale: 1 }} className="bg-deep-soft border border-gold rounded-2xl p-6 max-w-sm w-full">
              <h3 className="font-display text-lg text-gold tracking-widest text-center">VOTRE PRÉNOM</h3>
              <input autoFocus value={name} onChange={(e) => setName(e.target.value)} placeholder="Pour identifier votre table"
                className="w-full mt-4 bg-deep border border-gold-soft rounded-md px-4 py-3 text-champagne placeholder:text-champagne/40 focus:border-gold outline-none" />
              <div className="flex gap-2 mt-4">
                <button onClick={() => setAskName(false)} className="flex-1 btn-gold-outline justify-center">Annuler</button>
                <button onClick={confirm} className="flex-1 btn-gold justify-center">Envoyer</button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
