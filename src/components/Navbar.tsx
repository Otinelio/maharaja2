import { Link, useRouterState } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { Menu, X, MessageCircle, ShoppingCart } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { Elephant } from "./MysorePattern";
import { useCart } from "../store/cartStore";
import { WHATSAPP_NUMBER } from "../data/menu";

const LINKS = [
  { to: "/", label: "Accueil" },
  { to: "/menu", label: "Menu" },
  { to: "/about", label: "À Propos" },
  { to: "/gallery", label: "Galerie" },
  { to: "/contact", label: "Contact" },
  { to: "/reserve", label: "Réserver" },
] as const;

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const pathname = useRouterState({ select: (s) => s.location.pathname });
  const count = useCart((s) => s.count());
  const setCartOpen = useCart((s) => s.setOpen);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 30);
    onScroll();
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => { setOpen(false); }, [pathname]);

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-500 ${
        scrolled ? "backdrop-blur-md border-b border-gold-soft" : ""
      }`}
      style={{ background: scrolled ? "rgba(26,20,0,0.92)" : "transparent" }}
    >
      <div className="mx-auto max-w-7xl px-5 lg:px-8 h-20 flex items-center justify-between">
        <Link to="/" className="flex items-center gap-3 group">
          <Elephant className="w-10 h-10 text-gold animate-float" />
          <div className="leading-tight">
            <div className="font-display text-xl tracking-[0.3em] text-gold">MAHARAJA</div>
            <div className="font-display text-[10px] tracking-[0.4em] text-champagne/70">LOUNGE &amp; FINE DINING</div>
          </div>
        </Link>

        <nav className="hidden lg:flex items-center gap-8">
          {LINKS.map((l) => (
            <Link
              key={l.to}
              to={l.to}
              className="font-display text-[12px] tracking-[0.2em] uppercase text-champagne hover:text-gold transition relative py-2"
              activeProps={{ className: "text-gold" }}
              activeOptions={{ exact: l.to === "/" }}
            >
              {({ isActive }) => (
                <>
                  {l.label}
                  {isActive && (
                    <motion.span layoutId="nav-underline" className="absolute -bottom-0.5 left-0 right-0 h-px bg-gold" />
                  )}
                </>
              )}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <button
            onClick={() => setCartOpen(true)}
            className="relative p-2 text-champagne hover:text-gold transition"
            aria-label="Panier"
          >
            <ShoppingCart className="w-5 h-5" />
            {count > 0 && (
              <span className="absolute -top-1 -right-1 bg-gold text-deep text-[10px] font-bold rounded-full w-5 h-5 flex items-center justify-center">
                {count}
              </span>
            )}
          </button>
          <a
            href={`https://wa.me/${WHATSAPP_NUMBER}`}
            target="_blank"
            rel="noreferrer"
            className="hidden md:inline-flex btn-gold !py-2 !px-4 !text-[10px]"
          >
            <MessageCircle className="w-4 h-4" />
            Commander
          </a>
          <button className="lg:hidden text-gold p-2" onClick={() => setOpen(!open)} aria-label="Menu">
            {open ? <X /> : <Menu />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {open && (
          <motion.nav
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="lg:hidden overflow-hidden border-t border-gold-soft"
            style={{ background: "rgba(26,20,0,0.98)" }}
          >
            <div className="px-5 py-6 flex flex-col gap-4">
              {LINKS.map((l) => (
                <Link
                  key={l.to}
                  to={l.to}
                  className="font-display text-sm tracking-[0.25em] uppercase text-champagne hover:text-gold py-2 border-b border-gold-soft"
                  activeProps={{ className: "text-gold" }}
                >
                  {l.label}
                </Link>
              ))}
              <a href={`https://wa.me/${WHATSAPP_NUMBER}`} target="_blank" rel="noreferrer" className="btn-gold justify-center mt-2">
                <MessageCircle className="w-4 h-4" /> Commander
              </a>
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
