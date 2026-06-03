import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { motion } from "framer-motion";
import { MapPin, Phone, Mail, Instagram, Clock, MessageCircle } from "lucide-react";
import { PageTransition } from "../components/PageTransition";
import { WHATSAPP_NUMBER } from "../data/menu";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: "Contact — MAHARAJA Lomé" },
      { name: "description", content: "Nous contacter : Immeuble RAMCO Assivito, Lomé. +228 91 91 01 01. Ouvert 7j/7." },
    ],
  }),
  component: ContactPage,
});

function ContactPage() {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [message, setMessage] = useState("");

  const send = (e: React.FormEvent) => {
    e.preventDefault();
    const msg = `Bonjour MAHARAJA, je m'appelle ${name}, ${message}. Mon numéro: ${phone}`;
    window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(msg)}`, "_blank");
  };

  return (
    <PageTransition>
      <section className="relative pt-32 pb-12 bg-deep mandala-bg text-center">
        <div className="mx-auto max-w-7xl px-5">
          <p className="font-display text-xs tracking-[0.4em] text-gold-dark">DIALOGUE</p>
          <h1 className="font-display text-5xl md:text-7xl text-gold tracking-widest mt-3">NOUS CONTACTER</h1>
          <div className="diamond-divider mt-4">◇ ◆ ◇</div>
        </div>
      </section>

      <section className="py-16 bg-deep">
        <div className="mx-auto max-w-6xl px-5 grid md:grid-cols-2 gap-8">
          <motion.div initial={{ opacity: 0, x: -20 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}
            className="glass-gold rounded-2xl p-8 space-y-6">
            <h2 className="font-display text-2xl text-gold tracking-widest">COORDONNÉES</h2>
            <div className="space-y-5">
              <Row Icon={MapPin} label="Adresse"><span>1er étage, Immeuble RAMCO Assivito,<br />Lomé, Togo</span></Row>
              <Row Icon={Phone} label="Téléphone"><a href="tel:+22891910101" className="hover:text-gold">+228 91 91 01 01</a></Row>
              <Row Icon={Mail} label="Email"><a href="mailto:maharaja@ramco.tg" className="hover:text-gold">maharaja@ramco.tg</a></Row>
              <Row Icon={Instagram} label="Instagram"><a href="https://instagram.com/MAHARAJA_LOME" target="_blank" rel="noreferrer" className="hover:text-gold">@MAHARAJA_LOME</a></Row>
              <Row Icon={Clock} label="Horaires"><span>7j/7 — 11h00 à 15h00<br />18h00 à 23h00</span></Row>
            </div>
          </motion.div>

          <motion.form onSubmit={send} initial={{ opacity: 0, x: 20 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}
            className="glass-gold rounded-2xl p-8 space-y-4">
            <h2 className="font-display text-2xl text-gold tracking-widest">MESSAGE RAPIDE</h2>
            <Input value={name} onChange={setName} placeholder="Votre nom" />
            <Input value={phone} onChange={setPhone} placeholder="Téléphone" />
            <textarea required value={message} onChange={(e) => setMessage(e.target.value)} rows={5} placeholder="Votre message"
              className="w-full bg-deep border border-gold-soft rounded-md px-4 py-3 text-champagne placeholder:text-champagne/40 focus:border-gold outline-none" />
            <button type="submit" className="btn-gold w-full justify-center">
              <MessageCircle className="w-4 h-4" /> Envoyer via WhatsApp
            </button>
          </motion.form>
        </div>
      </section>

      <section className="bg-deep-soft border-t border-gold-soft">
        <div className="mx-auto max-w-7xl">
          <div className="relative h-[400px] rounded-2xl overflow-hidden border border-gold-soft m-5">
            <iframe
              title="Plan"
              className="w-full h-full grayscale-[0.4] contrast-110"
              src="https://www.openstreetmap.org/export/embed.html?bbox=1.20%2C6.13%2C1.24%2C6.17&layer=mapnik&marker=6.15,1.22"
              loading="lazy"
            />
            <div className="absolute bottom-5 left-5 glass-gold rounded-lg p-4 max-w-xs">
              <div className="font-display text-xs tracking-widest text-gold">MAHARAJA LOMÉ</div>
              <div className="text-sm text-champagne mt-1">Immeuble RAMCO Assivito</div>
            </div>
          </div>
        </div>
      </section>
    </PageTransition>
  );
}

function Row({ Icon, label, children }: { Icon: React.ComponentType<{ className?: string }>; label: string; children: React.ReactNode }) {
  return (
    <div className="flex gap-4">
      <div className="w-10 h-10 rounded-full bg-gold/15 border border-gold-soft flex items-center justify-center shrink-0">
        <Icon className="w-5 h-5 text-gold" />
      </div>
      <div>
        <div className="font-display text-[10px] tracking-widest text-gold-dark uppercase">{label}</div>
        <div className="text-champagne mt-0.5 font-serif-elegant text-lg">{children}</div>
      </div>
    </div>
  );
}

function Input({ value, onChange, placeholder }: { value: string; onChange: (v: string) => void; placeholder: string }) {
  return (
    <input required value={value} onChange={(e) => onChange(e.target.value)} placeholder={placeholder}
      className="w-full bg-deep border border-gold-soft rounded-md px-4 py-3 text-champagne placeholder:text-champagne/40 focus:border-gold outline-none" />
  );
}
