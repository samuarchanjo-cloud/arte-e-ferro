import { useEffect, useState } from "react";
import { Menu, X, Phone } from "lucide-react";
import Logo from "../ui/Logo";
import { navLinks } from "../../data/navLinks";
import { contact } from "../../data/contact";

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 10);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.documentElement.style.overflow = menuOpen ? "hidden" : "";
    return () => {
      document.documentElement.style.overflow = "";
    };
  }, [menuOpen]);

  return (
    <>
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-colors duration-300 ${
        scrolled ? "bg-graphite-950/95 backdrop-blur-sm border-b border-gold-400/20" : "bg-graphite-950/70 backdrop-blur-sm"
      }`}
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8 h-[72px] md:h-[88px] flex items-center justify-between">
        <a href="#inicio" className="shrink-0">
          <Logo />
        </a>

        <nav className="hidden lg:flex items-center gap-8">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-sm tracking-wide text-neutral-300 hover:text-gold-400 transition-colors"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <a
          href={`tel:+5562992506072`}
          className="hidden lg:inline-flex items-center gap-2 border-gold-thin rounded-full px-5 py-2.5 text-gold-400 hover:bg-gold-400/10 transition-colors text-sm font-medium"
        >
          <Phone size={16} strokeWidth={1.5} />
          {contact.phoneDisplay}
        </a>

        <button
          type="button"
          aria-label={menuOpen ? "Fechar menu" : "Abrir menu"}
          className="lg:hidden text-gold-400 p-2"
          onClick={() => setMenuOpen((open) => !open)}
        >
          {menuOpen ? <X size={28} /> : <Menu size={28} />}
        </button>
      </div>
    </header>

    <div
      className={`lg:hidden fixed inset-0 top-[72px] z-40 bg-graphite-950 border-l border-gold-400/20 transition-transform duration-300 ${
        menuOpen ? "translate-x-0" : "translate-x-full"
      }`}
    >
      <nav className="flex flex-col p-6 gap-2">
        {navLinks.map((link) => (
          <a
            key={link.href}
            href={link.href}
            onClick={() => setMenuOpen(false)}
            className="text-lg text-neutral-200 hover:text-gold-400 py-4 border-b border-white/5 transition-colors"
          >
            {link.label}
          </a>
        ))}
        <a
          href="tel:+5562992506072"
          className="mt-6 inline-flex items-center justify-center gap-2 border-gold-thin rounded-full px-5 py-4 text-gold-400 text-base font-medium"
        >
          <Phone size={18} strokeWidth={1.5} />
          {contact.phoneDisplay}
        </a>
      </nav>
    </div>
    </>
  );
}
