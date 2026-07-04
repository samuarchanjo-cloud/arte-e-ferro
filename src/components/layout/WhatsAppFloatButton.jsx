import { MessageCircle } from "lucide-react";
import { whatsappLink } from "../../data/contact";

export default function WhatsAppFloatButton() {
  return (
    <a
      href={whatsappLink}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Falar pelo WhatsApp"
      className="animate-whatsapp-pulse fixed z-50 bottom-5 right-5 sm:bottom-8 sm:right-8 w-14 h-14 rounded-full bg-gradient-to-br from-gold-400 to-gold-600 text-graphite-950 flex items-center justify-center shadow-xl shadow-black/40 hover:scale-105 transition-transform"
      style={{ paddingBottom: "env(safe-area-inset-bottom)" }}
    >
      <MessageCircle size={28} strokeWidth={1.75} />
    </a>
  );
}
