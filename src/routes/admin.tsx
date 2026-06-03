import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { LogOut, Download, Plus, Trash2 } from "lucide-react";
import { PinGate } from "../components/PinGate";
import { Elephant } from "../components/MysorePattern";
import { MENU, type MenuItem } from "../data/menu";
import { useOrders, type Order } from "../store/orderStore";

export const Route = createFileRoute("/admin")({
  component: AdminPage,
});

type Reservation = { id: string; name: string; date: string; time: string; covers: number; notes: string; status: "confirmed" | "pending" | "cancelled" };

function AdminPage() {
  const [unlocked, setUnlocked] = useState(false);
  if (!unlocked) return <PinGate pin="admin2024" title="ADMINISTRATION" onUnlock={() => setUnlocked(true)} />;
  return <AdminDash onLogout={() => setUnlocked(false)} />;
}

type Tab = "menu" | "orders" | "reservations" | "settings";

function AdminDash({ onLogout }: { onLogout: () => void }) {
  const [tab, setTab] = useState<Tab>("menu");

  return (
    <div className="min-h-screen bg-deep">
      <header className="border-b border-gold-soft bg-deep-soft sticky top-0 z-20">
        <div className="px-5 py-3 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <Elephant className="w-8 h-8 text-gold" />
            <div>
              <div className="font-display text-sm tracking-[0.3em] text-gold">MAHARAJA</div>
              <div className="text-[10px] font-display tracking-widest text-champagne/60">ADMINISTRATION</div>
            </div>
          </div>
          <button onClick={onLogout} className="text-xs tracking-widest text-champagne/70 hover:text-gold flex items-center gap-2"><LogOut className="w-4 h-4" />DÉCONNEXION</button>
        </div>
        <div className="px-5 flex gap-1 overflow-x-auto border-t border-gold-soft">
          {(["menu", "orders", "reservations", "settings"] as Tab[]).map((t) => (
            <button key={t} onClick={() => setTab(t)}
              className={`px-4 py-3 text-xs font-display tracking-widest uppercase whitespace-nowrap ${tab === t ? "text-gold border-b-2 border-gold" : "text-champagne/60"}`}>
              {t === "menu" ? "Menu" : t === "orders" ? "Commandes" : t === "reservations" ? "Réservations" : "Paramètres"}
            </button>
          ))}
        </div>
      </header>

      <main className="p-5">
        {tab === "menu" && <MenuMgmt />}
        {tab === "orders" && <OrdersHistory />}
        {tab === "reservations" && <ReservationsLog />}
        {tab === "settings" && <Settings />}
      </main>
    </div>
  );
}

function MenuMgmt() {
  const [items, setItems] = useState(() => MENU.flatMap((c) => c.items.map((i) => ({ ...i, available: true }))));
  const [filter, setFilter] = useState("");
  const visible = items.filter((i) => i.name.toLowerCase().includes(filter.toLowerCase()));

  const togglee = (id: string) => setItems((arr) => arr.map((i) => (i.id === id ? { ...i, available: !i.available } : i)));
  const setPrice = (id: string, p: number) => setItems((arr) => arr.map((i) => (i.id === id ? { ...i, price: p } : i)));

  return (
    <div>
      <div className="flex items-center justify-between mb-5">
        <h2 className="font-display text-2xl text-gold tracking-widest">GESTION DU MENU</h2>
        <input value={filter} onChange={(e) => setFilter(e.target.value)} placeholder="Rechercher..." className="bg-deep-soft border border-gold-soft rounded-md px-3 py-2 text-champagne placeholder:text-champagne/40 focus:border-gold outline-none" />
      </div>
      <div className="overflow-x-auto border border-gold-soft rounded-xl">
        <table className="w-full text-sm">
          <thead className="bg-deep-soft text-gold text-xs font-display tracking-widest">
            <tr><th className="text-left p-3">Nom</th><th className="text-left p-3 hidden sm:table-cell">Catégorie</th><th className="text-right p-3">Prix (FCFA)</th><th className="text-center p-3">Disponible</th></tr>
          </thead>
          <tbody>
            {visible.map((i) => (
              <tr key={i.id} className="border-t border-gold-soft hover:bg-deep-soft/50">
                <td className="p-3 text-champagne">{i.name}</td>
                <td className="p-3 text-champagne/60 text-xs hidden sm:table-cell">{i.category}</td>
                <td className="p-3 text-right">
                  <input type="number" value={i.price} onChange={(e) => setPrice(i.id, Number(e.target.value))}
                    className="w-24 bg-deep border border-gold-soft rounded px-2 py-1 text-gold text-right focus:border-gold outline-none" />
                </td>
                <td className="p-3 text-center">
                  <button onClick={() => togglee(i.id)} className={`px-3 py-1 rounded-full text-[10px] font-display tracking-widest ${i.available ? "bg-gold text-deep" : "border border-red-500 text-red-400"}`}>
                    {i.available ? "OUI" : "RUPTURE"}
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p className="text-xs text-champagne/50 mt-3">Note : les changements ne sont pas encore synchronisés vers la carte publique. Connectez Lovable Cloud pour une persistance complète.</p>
    </div>
  );
}

function OrdersHistory() {
  const orders = useOrders((s) => s.orders);
  const clear = useOrders((s) => s.clear);
  const [status, setStatus] = useState<"all" | Order["status"]>("all");
  const filtered = orders.filter((o) => status === "all" || o.status === status);

  const exportCsv = () => {
    const rows = [["ID", "Table", "Client", "Total", "Statut", "Date"]];
    filtered.forEach((o) => rows.push([o.id, o.table, o.customerName, String(o.total), o.status, o.timestamp]));
    const csv = rows.map((r) => r.map((c) => `"${c}"`).join(",")).join("\n");
    const blob = new Blob([csv], { type: "text/csv" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a"); a.href = url; a.download = `maharaja-orders-${Date.now()}.csv`; a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div>
      <div className="flex flex-wrap items-center justify-between mb-5 gap-3">
        <h2 className="font-display text-2xl text-gold tracking-widest">HISTORIQUE</h2>
        <div className="flex gap-2">
          <select value={status} onChange={(e) => setStatus(e.target.value as any)} className="bg-deep-soft border border-gold-soft rounded-md px-3 py-2 text-champagne text-sm">
            <option value="all">Tous statuts</option><option value="pending">En attente</option><option value="preparing">En préparation</option><option value="delivered">Livré</option>
          </select>
          <button onClick={exportCsv} className="btn-gold-outline !py-2 !px-3 !text-[10px]"><Download className="w-3 h-3" />Export CSV</button>
          <button onClick={() => confirm("Effacer toutes les commandes ?") && clear()} className="btn-gold-outline !py-2 !px-3 !text-[10px] !border-red-500 !text-red-400"><Trash2 className="w-3 h-3" />Vider</button>
        </div>
      </div>
      <div className="space-y-3">
        {filtered.length === 0 && <div className="text-center text-champagne/50 py-20 font-serif-elegant italic">Aucune commande</div>}
        {filtered.map((o) => (
          <div key={o.id} className="glass-gold rounded-lg p-4">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <span className="font-display text-gold">Table {o.table}</span> — <span className="text-champagne">{o.customerName}</span>
                <div className="text-xs text-champagne/50">{new Date(o.timestamp).toLocaleString("fr-FR")}</div>
              </div>
              <div className="flex items-center gap-3">
                <StatusBadge status={o.status} />
                <span className="font-display text-gold">{o.total.toLocaleString()} FCFA</span>
              </div>
            </div>
            <ul className="text-xs text-champagne/70 mt-2 flex flex-wrap gap-2">
              {o.items.map((it, i) => <li key={i} className="bg-deep/60 px-2 py-1 rounded">{it.qty}× {it.name}</li>)}
            </ul>
          </div>
        ))}
      </div>
    </div>
  );
}

function StatusBadge({ status }: { status: Order["status"] }) {
  const map = {
    pending: { c: "bg-amber-400", l: "En attente" },
    preparing: { c: "bg-blue-400", l: "Préparation" },
    delivered: { c: "bg-green-400", l: "Livré" },
  } as const;
  const { c, l } = map[status];
  return <span className="text-[10px] font-display tracking-widest flex items-center gap-1"><span className={`w-2 h-2 rounded-full ${c}`} />{l.toUpperCase()}</span>;
}

function ReservationsLog() {
  const [list, setList] = useState<Reservation[]>(() => {
    if (typeof window === "undefined") return [];
    try { return JSON.parse(localStorage.getItem("maharaja-reservations") || "[]"); } catch { return []; }
  });
  const save = (next: Reservation[]) => { setList(next); localStorage.setItem("maharaja-reservations", JSON.stringify(next)); };

  const [draft, setDraft] = useState({ name: "", date: "", time: "19h00", covers: 2, notes: "" });

  const add = () => {
    if (!draft.name || !draft.date) return;
    save([{ id: crypto.randomUUID(), ...draft, status: "confirmed" }, ...list]);
    setDraft({ name: "", date: "", time: "19h00", covers: 2, notes: "" });
  };

  return (
    <div>
      <h2 className="font-display text-2xl text-gold tracking-widest mb-5">RÉSERVATIONS</h2>
      <div className="glass-gold rounded-xl p-5 mb-5 grid sm:grid-cols-6 gap-3">
        <input placeholder="Nom" value={draft.name} onChange={(e) => setDraft({ ...draft, name: e.target.value })} className="sm:col-span-2 bg-deep border border-gold-soft rounded px-3 py-2 text-champagne" />
        <input type="date" value={draft.date} onChange={(e) => setDraft({ ...draft, date: e.target.value })} className="bg-deep border border-gold-soft rounded px-3 py-2 text-champagne" />
        <input placeholder="19h00" value={draft.time} onChange={(e) => setDraft({ ...draft, time: e.target.value })} className="bg-deep border border-gold-soft rounded px-3 py-2 text-champagne" />
        <input type="number" min={1} value={draft.covers} onChange={(e) => setDraft({ ...draft, covers: Number(e.target.value) })} className="bg-deep border border-gold-soft rounded px-3 py-2 text-champagne" />
        <button onClick={add} className="btn-gold justify-center"><Plus className="w-4 h-4" />Ajouter</button>
      </div>
      <div className="space-y-2">
        {list.length === 0 && <div className="text-center text-champagne/50 py-10 font-serif-elegant italic">Aucune réservation</div>}
        {list.map((r) => (
          <div key={r.id} className="border border-gold-soft rounded-lg p-3 flex flex-wrap items-center justify-between gap-3">
            <div>
              <div className="font-serif-elegant text-champagne text-lg">{r.name}</div>
              <div className="text-xs text-champagne/60">{r.date} • {r.time} • {r.covers} couverts</div>
            </div>
            <div className="flex gap-2">
              <select value={r.status} onChange={(e) => save(list.map((x) => x.id === r.id ? { ...x, status: e.target.value as any } : x))} className="bg-deep border border-gold-soft rounded px-2 py-1 text-xs text-champagne">
                <option value="confirmed">Confirmée</option><option value="pending">En attente</option><option value="cancelled">Annulée</option>
              </select>
              <button onClick={() => save(list.filter((x) => x.id !== r.id))} className="text-red-400 p-1"><Trash2 className="w-4 h-4" /></button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function Settings() {
  return (
    <div className="max-w-2xl">
      <h2 className="font-display text-2xl text-gold tracking-widest mb-5">PARAMÈTRES</h2>
      <div className="glass-gold rounded-xl p-6 space-y-4 text-sm text-champagne">
        <div><div className="text-[10px] font-display tracking-widest text-gold-dark">RESTAURANT</div><div>MAHARAJA — Lounge &amp; Fine Dining</div></div>
        <div><div className="text-[10px] font-display tracking-widest text-gold-dark">ADRESSE</div><div>1er étage, Immeuble RAMCO Assivito, Lomé, Togo</div></div>
        <div><div className="text-[10px] font-display tracking-widest text-gold-dark">TÉLÉPHONE / WHATSAPP</div><div>+228 91 91 01 01</div></div>
        <div><div className="text-[10px] font-display tracking-widest text-gold-dark">HORAIRES</div><div>7j/7 — 11h00 à 15h00 &amp; 18h00 à 23h00</div></div>
        <div><div className="text-[10px] font-display tracking-widest text-gold-dark">PIN ADMIN</div><div className="font-mono">admin2024</div></div>
        <div><div className="text-[10px] font-display tracking-widest text-gold-dark">PIN RÉCEPTION</div><div className="font-mono">2024</div></div>
        <p className="text-xs text-champagne/50 pt-3 border-t border-gold-soft">Connectez Lovable Cloud pour modifier ces paramètres de manière persistante.</p>
      </div>
    </div>
  );
}
