import { Phone, AtSign, MapPin, Clock } from "lucide-react";
import Logo from "../ui/Logo";
import { contact } from "../../data/contact";

export default function Footer() {
  return (
    <footer className="bg-graphite-950 border-t border-gold-400/15">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 py-14 grid grid-cols-1 md:grid-cols-4 gap-10">
        <div className="flex flex-col gap-4 md:col-span-1">
          <Logo variant="footer" />
          <p className="text-neutral-400 text-sm leading-relaxed max-w-xs">
            Serralheria sob medida com design, resistência e acabamento premium.
          </p>
          <p className="text-neutral-500 text-sm">Desde 2020.</p>
        </div>

        <div className="flex flex-col gap-3">
          <h4 className="text-gold-400 text-sm font-semibold tracking-[0.2em] uppercase mb-1">
            Atendimento
          </h4>
          <a
            href="tel:+5562992506072"
            className="flex items-center gap-2 text-neutral-300 hover:text-gold-400 transition-colors text-sm"
          >
            <Phone size={16} strokeWidth={1.5} className="text-gold-400 shrink-0" />
            {contact.phoneDisplay}
          </a>
          <a
            href={contact.instagramUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 text-neutral-300 hover:text-gold-400 transition-colors text-sm"
          >
            <AtSign size={16} strokeWidth={1.5} className="text-gold-400 shrink-0" />
            {contact.instagramHandle}
          </a>
          <span className="flex items-center gap-2 text-neutral-300 text-sm">
            <MapPin size={16} strokeWidth={1.5} className="text-gold-400 shrink-0" />
            {contact.city}
          </span>
        </div>

        <div className="flex flex-col gap-3">
          <h4 className="text-gold-400 text-sm font-semibold tracking-[0.2em] uppercase mb-1 flex items-center gap-2">
            <Clock size={16} strokeWidth={1.5} />
            Horário de Funcionamento
          </h4>
          {contact.hours.map((h) => (
            <p key={h.label} className="text-neutral-300 text-sm">
              {h.label}: <span className="text-neutral-400">{h.value}</span>
            </p>
          ))}
        </div>

        <div className="flex flex-col gap-3">
          <h4 className="text-gold-400 text-sm font-semibold tracking-[0.2em] uppercase mb-1">
            Endereço
          </h4>
          <p className="text-neutral-400 text-sm leading-relaxed">{contact.address}</p>
        </div>
      </div>

      <div className="border-t border-white/5">
        <p className="max-w-7xl mx-auto px-5 sm:px-8 py-6 text-neutral-600 text-xs">
          © {new Date().getFullYear()} Artes &amp; Ferros Serralheria. Todos os direitos reservados.
        </p>
      </div>
    </footer>
  );
}
