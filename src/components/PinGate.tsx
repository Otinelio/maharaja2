import { useState } from "react";
import { motion } from "framer-motion";
import { Lock } from "lucide-react";
import { Elephant } from "./MysorePattern";

export function PinGate({ pin, title, onUnlock }: { pin: string; title: string; onUnlock: () => void }) {
  const [value, setValue] = useState("");
  const [err, setErr] = useState(false);

  const press = (n: string) => {
    setErr(false);
    if (value.length >= pin.length) return;
    const next = value + n;
    setValue(next);
    if (next.length === pin.length) {
      setTimeout(() => {
        if (next === pin) onUnlock();
        else { setErr(true); setValue(""); }
      }, 200);
    }
  };

  return (
    <div className="min-h-screen bg-deep flex items-center justify-center p-5 mandala-bg">
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}
        className="w-full max-w-sm glass-gold rounded-2xl p-8 text-center">
        <Elephant className="w-16 h-16 text-gold mx-auto" />
        <h1 className="font-display text-2xl tracking-[0.25em] text-gold mt-4">{title}</h1>
        <div className="diamond-divider my-5">◇</div>
        <p className="text-xs text-champagne/60 font-display tracking-widest uppercase flex items-center justify-center gap-2 mb-6">
          <Lock className="w-3 h-3" /> Code d'accès
        </p>
        <div className="flex justify-center gap-3 mb-6">
          {Array.from({ length: pin.length }).map((_, i) => (
            <div key={i} className={`w-4 h-4 rounded-full border ${value.length > i ? "bg-gold border-gold" : "border-gold-soft"} ${err ? "border-red-500" : ""}`} />
          ))}
        </div>
        <div className="grid grid-cols-3 gap-2">
          {["1","2","3","4","5","6","7","8","9"].map((n) => (
            <button key={n} onClick={() => press(n)} className="aspect-square rounded-lg bg-deep-soft border border-gold-soft text-gold font-display text-xl hover:bg-gold/10">{n}</button>
          ))}
          <div />
          <button onClick={() => press("0")} className="aspect-square rounded-lg bg-deep-soft border border-gold-soft text-gold font-display text-xl hover:bg-gold/10">0</button>
          <button onClick={() => setValue(value.slice(0, -1))} className="aspect-square rounded-lg border border-gold-soft text-champagne/70 text-xs">EFF.</button>
        </div>
        {err && <p className="text-red-400 text-xs mt-4">Code incorrect</p>}
      </motion.div>
    </div>
  );
}
