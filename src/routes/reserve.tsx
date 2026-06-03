import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { motion } from "framer-motion";
import { Calendar, Clock, Users, MessageCircle, Minus, Plus } from "lucide-react";
import { PageTransition } from "../components/PageTransition";
import { WHATSAPP_NUMBER } from "../data/menu";

export const Route = createFileRoute("/reserve")({
  head: () => ({
    meta: [
      { title: "Réserver une Table — MAHARAJA Lomé" },
      { name: "description", content: "Réservez votre table chez MAHARAJA Lomé. Confirmation immédiate via WhatsApp." },
    ],
  }),
  component: ReservePage,
});

const TIMES: string[] = (() => {
  const slots: string[] = [];
  for (let h = 11; h <= 14; h++) { slots.push(`${h}h00`); slots.push(`${h}h30`); }
  for (let h = 18; h <= 22; h++) { slots.push(`${h}h00`); slots.push(`${h}h30`); }
  return slots;
})();

function ReservePage() {
  const today = new Date().toISOString().split("T")[0];
  const [first, setFirst] = useState("");
  const [last, setLast] = useState("");
  const [phone, setPhone] = useState("");
  const [date, setDate] = useState(today);
  const [time, setTime] = useState("19h00");
  const [guests, setGuests] = useState(2);
  const [notes, setNotes] = useState("");

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    const msg = `Bonjour MAHARAJA Lome,\nJe souhaite réserver une table :\n\nNom: ${first} ${last}\nDate: ${date}\nHeure: ${time}\nCouverts: ${guests} personnes\nDemandes spéciales: ${notes || "Aucune"}\nTéléphone: ${phone}\n\nMerci de confirmer ma réservation.`;
    window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(msg)}`, "_blank");
  };

  return (
    <PageTransition>
      <section className="relative min-h-screen pt-32 pb-20 bg-deep overflow-hidden">
        <img src="https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=1600&q=80" alt=""
          className="absolute inset-0 w-full h-full object-cover opacity-20" />
        <div className="absolute inset-0 bg-gradient-to-b from-deep via-deep/85 to-deep" />

        <div className="relative mx-auto max-w-3xl px-5">
          <div className="text-center mb-10">
            <p className="font-display text-xs tracking-[0.4em] text-gold-dark">UNE SOIRÉE D'EXCEPTION</p>
            <h1 className="font-display text-5xl md:text-6xl text-gold tracking-widest mt-3">RÉSERVEZ VOTRE TABLE</h1>
            <div className="diamond-divider mt-4">◇ ◆ ◇</div>
            <p className="font-serif-elegant italic text-champagne/80 mt-4">Nous vous confirmons votre table sous 1h via WhatsApp.</p>
          </div>

          <motion.form onSubmit={submit} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}
            className="glass-gold rounded-2xl p-6 sm:p-10 space-y-5">

            <div className="grid sm:grid-cols-2 gap-4">
              <Field label="Prénom"><input required value={first} onChange={(e) => setFirst(e.target.value)} className={inputCls} /></Field>
              <Field label="Nom"><input required value={last} onChange={(e) => setLast(e.target.value)} className={inputCls} /></Field>
            </div>
            <Field label="Téléphone"><input required type="tel" value={phone} onChange={(e) => setPhone(e.target.value)} placeholder="+228 ..." className={inputCls} /></Field>

            <div className="grid sm:grid-cols-2 gap-4">
              <Field label="Date" Icon={Calendar}>
                <input required type="date" min={today} value={date} onChange={(e) => setDate(e.target.value)} className={inputCls} />
              </Field>
              <Field label="Heure" Icon={Clock}>
                <select required value={time} onChange={(e) => setTime(e.target.value)} className={inputCls}>
                  {TIMES.map((t) => <option key={t} value={t}>{t}</option>)}
                </select>
              </Field>
            </div>

            <Field label="Couverts" Icon={Users}>
              <div className="flex items-center gap-3">
                <button type="button" onClick={() => setGuests(Math.max(1, guests - 1))}
                  className="w-10 h-10 rounded-full border border-gold-soft text-gold flex items-center justify-center hover:bg-gold/10"><Minus className="w-4 h-4" /></button>
                <div className="flex-1 text-center font-display text-2xl text-gold">{guests} {guests === 1 ? "personne" : "personnes"}</div>
                <button type="button" onClick={() => setGuests(Math.min(20, guests + 1))}
                  className="w-10 h-10 rounded-full border border-gold-soft text-gold flex items-center justify-center hover:bg-gold/10"><Plus className="w-4 h-4" /></button>
              </div>
            </Field>

            <Field label="Demandes spéciales (facultatif)">
              <textarea value={notes} onChange={(e) => setNotes(e.target.value)} rows={3}
                placeholder="Anniversaire, allergies, table en terrasse..." className={inputCls} />
            </Field>

            <button type="submit" className="btn-gold w-full justify-center !py-4">
              <MessageCircle className="w-4 h-4" /> Confirmer via WhatsApp
            </button>
          </motion.form>
        </div>
      </section>
    </PageTransition>
  );
}

const inputCls = "w-full bg-deep border border-gold-soft rounded-md px-4 py-3 text-champagne placeholder:text-champagne/40 focus:border-gold outline-none";

function Field({ label, Icon, children }: { label: string; Icon?: React.ComponentType<{ className?: string }>; children: React.ReactNode }) {
  return (
    <label className="block">
      <span className="font-display text-[10px] tracking-widest text-gold-dark uppercase flex items-center gap-2 mb-2">
        {Icon && <Icon className="w-3 h-3" />}{label}
      </span>
      {children}
    </label>
  );
}
