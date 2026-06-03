import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useMemo, useState } from "react";
import { motion } from "framer-motion";
import { LogOut, Clock, TrendingUp, Utensils, Users } from "lucide-react";
import { PinGate } from "../components/PinGate";
import { Elephant } from "../components/MysorePattern";
import { useOrders, type Order } from "../store/orderStore";

export const Route = createFileRoute("/reception")({
  component: ReceptionPage,
});

function formatElapsed(ts: string): string {
  const diff = Math.floor((Date.now() - new Date(ts).getTime()) / 1000);
  if (diff < 60) return "à l'instant";
  const m = Math.floor(diff / 60);
  if (m < 60) return `il y a ${m} min`;
  const h = Math.floor(m / 60);
  return `il y a ${h}h ${m % 60}min`;
}

function ReceptionPage() {
  const [unlocked, setUnlocked] = useState(false);
  if (!unlocked) return <PinGate pin="2024" title="RÉCEPTION" onUnlock={() => setUnlocked(true)} />;
  return <Dashboard onLogout={() => setUnlocked(false)} />;
}

function Dashboard({ onLogout }: { onLogout: () => void }) {
  const orders = useOrders((s) => s.orders);
  const setStatus = useOrders((s) => s.setStatus);
  const [now, setNow] = useState(new Date());
  const [prevPending, setPrevPending] = useState(0);

  useEffect(() => {
    const id = setInterval(() => setNow(new Date()), 1000);
    return () => clearInterval(id);
  }, []);

  const pending = orders.filter((o) => o.status === "pending");
  const preparing = orders.filter((o) => o.status === "preparing");
  const delivered = orders.filter((o) => o.status === "delivered");

  useEffect(() => {
    document.title = pending.length > 0 ? `MAHARAJA | ${pending.length} en attente` : "MAHARAJA Reception";
    if (pending.length > prevPending && prevPending !== 0) {
      try {
        const ctx = new (window.AudioContext || (window as any).webkitAudioContext)();
        const o = ctx.createOscillator(); const g = ctx.createGain();
        o.frequency.value = 880; o.connect(g); g.connect(ctx.destination);
        g.gain.setValueAtTime(0.15, ctx.currentTime); g.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.4);
        o.start(); o.stop(ctx.currentTime + 0.4);
      } catch {}
    }
    setPrevPending(pending.length);
  }, [pending.length]); // eslint-disable-line

  const todayOrders = orders.filter((o) => new Date(o.timestamp).toDateString() === now.toDateString());
  const revenue = todayOrders.reduce((s, o) => s + o.total, 0);
  const itemCounts = new Map<string, number>();
  todayOrders.forEach((o) => o.items.forEach((i) => itemCounts.set(i.name, (itemCounts.get(i.name) || 0) + i.qty)));
  const mostOrdered = [...itemCounts.entries()].sort((a, b) => b[1] - a[1])[0]?.[0] || "—";
  const activeTables = new Set(orders.filter((o) => o.status !== "delivered").map((o) => o.table)).size;

  return (
    <div className="min-h-screen bg-deep">
      <header className="border-b border-gold-soft bg-deep-soft sticky top-0 z-20">
        <div className="px-5 py-3 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <Elephant className="w-8 h-8 text-gold" />
            <div>
              <div className="font-display text-sm tracking-[0.3em] text-gold">MAHARAJA</div>
              <div className="text-[10px] font-display tracking-widest text-champagne/60">RÉCEPTION</div>
            </div>
          </div>
          <div className="text-right">
            <div className="font-display text-xl text-gold tabular-nums">{now.toLocaleTimeString("fr-FR")}</div>
            <button onClick={onLogout} className="text-[10px] tracking-widest text-champagne/60 hover:text-gold flex items-center gap-1 ml-auto"><LogOut className="w-3 h-3" />DÉCONNEXION</button>
          </div>
        </div>
      </header>

      <div className="px-5 py-5 grid grid-cols-2 md:grid-cols-4 gap-3 border-b border-gold-soft">
        <Stat Icon={Utensils} label="Commandes du jour" value={String(todayOrders.length)} />
        <Stat Icon={TrendingUp} label="Recette" value={`${revenue.toLocaleString()} FCFA`} />
        <Stat Icon={Clock} label="Plat le + commandé" value={mostOrdered} small />
        <Stat Icon={Users} label="Tables actives" value={String(activeTables)} />
      </div>

      <div className="grid lg:grid-cols-3 gap-4 p-5">
        <Column title="En attente" count={pending.length} color="amber">
          {pending.map((o) => <OrderCard key={o.id} order={o} onAction={() => setStatus(o.id, "preparing")} actionLabel="Confirmer" />)}
          {pending.length === 0 && <Empty />}
        </Column>
        <Column title="En préparation" count={preparing.length} color="blue">
          {preparing.map((o) => <OrderCard key={o.id} order={o} onAction={() => setStatus(o.id, "delivered")} actionLabel="Marquer livré" />)}
          {preparing.length === 0 && <Empty />}
        </Column>
        <Column title="Livrées" count={delivered.length} color="green">
          {delivered.slice(0, 20).map((o) => <OrderCard key={o.id} order={o} muted />)}
          {delivered.length === 0 && <Empty />}
        </Column>
      </div>
    </div>
  );
}

function Stat({ Icon, label, value, small }: { Icon: any; label: string; value: string; small?: boolean }) {
  return (
    <div className="glass-gold rounded-lg p-3 flex items-center gap-3">
      <Icon className="w-5 h-5 text-gold shrink-0" />
      <div className="min-w-0">
        <div className="text-[10px] font-display tracking-widest text-gold-dark uppercase">{label}</div>
        <div className={`font-display text-gold truncate ${small ? "text-sm" : "text-lg"}`}>{value}</div>
      </div>
    </div>
  );
}

function Column({ title, count, color, children }: { title: string; count: number; color: "amber" | "blue" | "green"; children: React.ReactNode }) {
  const dot = color === "amber" ? "bg-amber-400" : color === "blue" ? "bg-blue-400" : "bg-green-400";
  return (
    <div className="bg-deep-soft border border-gold-soft rounded-xl p-4">
      <div className="flex items-center gap-2 mb-4">
        <span className={`w-2 h-2 rounded-full ${dot}`} />
        <h3 className="font-display text-sm tracking-widest text-gold uppercase">{title}</h3>
        <span className="ml-auto text-xs text-champagne/60">{count}</span>
      </div>
      <div className="space-y-3 max-h-[70vh] overflow-y-auto">{children}</div>
    </div>
  );
}

function Empty() {
  return <div className="text-center text-xs text-champagne/40 py-10 font-serif-elegant italic">Aucune commande</div>;
}

function OrderCard({ order, onAction, actionLabel, muted }: { order: Order; onAction?: () => void; actionLabel?: string; muted?: boolean }) {
  return (
    <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}
      className={`rounded-lg p-3 border ${muted ? "border-gold-soft/40 opacity-70" : "border-gold-soft bg-deep"}`}>
      <div className="flex items-start justify-between gap-2">
        <div>
          <div className="inline-block bg-gold text-deep font-display text-sm px-2 py-0.5 rounded">Table {order.table}</div>
          <div className="text-sm text-champagne mt-1">{order.customerName}</div>
        </div>
        <div className="text-[10px] text-champagne/50">{formatElapsed(order.timestamp)}</div>
      </div>
      <ul className="mt-2 text-xs text-champagne/80 space-y-0.5">
        {order.items.map((i, idx) => <li key={idx} className="flex justify-between"><span>{i.qty}× {i.name}</span><span className="text-gold">{(i.qty * i.price).toLocaleString()}</span></li>)}
      </ul>
      <div className="flex items-center justify-between mt-3 pt-2 border-t border-gold-soft">
        <span className="font-display text-gold">{order.total.toLocaleString()} FCFA</span>
        {onAction && actionLabel && (
          <button onClick={onAction} className="btn-gold !py-1 !px-3 !text-[10px]">{actionLabel}</button>
        )}
      </div>
    </motion.div>
  );
}
