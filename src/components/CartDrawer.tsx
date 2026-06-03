import { AnimatePresence, motion } from "framer-motion";
import { X, Minus, Plus, MessageCircle, Trash2 } from "lucide-react";
import { useState } from "react";
import { useCart } from "../store/cartStore";
import { WHATSAPP_NUMBER } from "../data/menu";

export function CartDrawer() {
  const { items, open, setOpen, setQty, remove, total, clear } = useCart();
  const [name, setName] = useState("");
  const [mode, setMode] = useState<"table" | "emporter">("table");
  const [tableNo, setTableNo] = useState("");

  const subtotal = total();

  const sendWhatsapp = () => {
    if (!items.length) return;
    const lines = items.map((i) => `${i.name} x${i.qty} - ${i.price * i.qty} FCFA`).join("\n");
    const placement = mode === "table" ? `Table: ${tableNo || "à confirmer"}` : "À emporter";
    const msg = `Bonjour MAHARAJA Lome,\nJe souhaite passer une commande :\n\n${lines}\n\nTOTAL: ${subtotal} FCFA\n\nNom: ${name || "non précisé"}\n${placement}`;
    window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(msg)}`, "_blank");
  };

  return (
    <AnimatePresence>
      {open && (
        <>
          <motion.div
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/70 z-[60]" onClick={() => setOpen(false)}
          />
          <motion.aside
            initial={{ x: "100%" }} animate={{ x: 0 }} exit={{ x: "100%" }}
            transition={{ type: "tween", duration: 0.35 }}
            className="fixed right-0 top-0 bottom-0 w-full max-w-md z-[70] bg-deep-soft border-l border-gold-soft flex flex-col"
          >
            <header className="flex items-center justify-between p-5 border-b border-gold-soft">
              <h3 className="font-display text-xl text-gold tracking-[0.2em]">PANIER</h3>
              <button onClick={() => setOpen(false)} className="text-champagne hover:text-gold"><X /></button>
            </header>

            <div className="flex-1 overflow-y-auto p-5 space-y-4">
              {items.length === 0 ? (
                <div className="text-center py-20 text-champagne/60">
                  <p className="font-serif-elegant italic text-lg">Votre panier est vide</p>
                  <p className="text-xs mt-2 font-display tracking-widest">PARCOUREZ NOTRE MENU</p>
                </div>
              ) : (
                items.map((i) => (
                  <div key={i.id} className="glass-gold rounded-lg p-3 flex items-center gap-3">
                    <div className="flex-1 min-w-0">
                      <div className="font-serif-elegant text-base text-champagne truncate">{i.name}</div>
                      <div className="text-xs text-gold">{i.price} FCFA</div>
                    </div>
                    <div className="flex items-center gap-1">
                      <button onClick={() => setQty(i.id, i.qty - 1)} className="w-7 h-7 rounded-full border border-gold-soft text-gold flex items-center justify-center hover:bg-gold/10"><Minus className="w-3 h-3" /></button>
                      <span className="w-6 text-center text-champagne">{i.qty}</span>
                      <button onClick={() => setQty(i.id, i.qty + 1)} className="w-7 h-7 rounded-full border border-gold-soft text-gold flex items-center justify-center hover:bg-gold/10"><Plus className="w-3 h-3" /></button>
                    </div>
                    <button onClick={() => remove(i.id)} className="text-champagne/50 hover:text-red-400"><Trash2 className="w-4 h-4" /></button>
                  </div>
                ))
              )}
            </div>

            {items.length > 0 && (
              <div className="border-t border-gold-soft p-5 space-y-3">
                <input
                  value={name} onChange={(e) => setName(e.target.value)}
                  placeholder="Votre nom"
                  className="w-full bg-deep border border-gold-soft rounded-md px-3 py-2 text-champagne placeholder:text-champagne/40 focus:border-gold outline-none"
                />
                <div className="flex gap-2">
                  <button onClick={() => setMode("table")} className={`flex-1 py-2 text-xs font-display tracking-widest rounded-md border ${mode === "table" ? "border-gold text-gold bg-gold/10" : "border-gold-soft text-champagne/60"}`}>SUR PLACE</button>
                  <button onClick={() => setMode("emporter")} className={`flex-1 py-2 text-xs font-display tracking-widest rounded-md border ${mode === "emporter" ? "border-gold text-gold bg-gold/10" : "border-gold-soft text-champagne/60"}`}>À EMPORTER</button>
                </div>
                {mode === "table" && (
                  <input value={tableNo} onChange={(e) => setTableNo(e.target.value)} placeholder="Numéro de table"
                    className="w-full bg-deep border border-gold-soft rounded-md px-3 py-2 text-champagne placeholder:text-champagne/40 focus:border-gold outline-none" />
                )}
                <div className="flex items-center justify-between pt-2">
                  <span className="font-display text-xs tracking-[0.2em] text-champagne/70">TOTAL</span>
                  <span className="font-display text-2xl text-gold">{subtotal.toLocaleString()} FCFA</span>
                </div>
                <button onClick={sendWhatsapp} className="btn-gold w-full justify-center">
                  <MessageCircle className="w-4 h-4" /> Commander via WhatsApp
                </button>
                <button onClick={clear} className="w-full text-xs text-champagne/50 hover:text-red-400">Vider le panier</button>
              </div>
            )}
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  );
}
