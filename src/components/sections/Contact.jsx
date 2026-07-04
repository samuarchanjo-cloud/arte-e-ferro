import { MessageCircle, AtSign, MapPin, Map } from "lucide-react";
import GoldButton from "../ui/GoldButton";
import Reveal from "../ui/Reveal";
import { contact, whatsappLink } from "../../data/contact";

const rows = [
  { icon: MessageCircle, value: contact.phoneDisplay },
  { icon: AtSign, value: contact.instagramHandle },
  { icon: MapPin, value: contact.city },
  { icon: Map, value: contact.address },
];

const streetPaths = [
  "M 0 40 L 400 60 L 700 30",
  "M 50 0 L 120 400",
  "M 250 0 L 300 150 L 260 400",
  "M 0 180 L 400 200 L 700 170",
  "M 480 0 L 460 200 L 520 400",
  "M 0 300 L 700 320",
  "M 620 0 L 600 400",
  "M 100 0 L 380 260 L 700 240",
];

export default function Contact() {
  return (
    <section id="contato" className="bg-graphite-950">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 py-20 sm:py-28 grid grid-cols-1 lg:grid-cols-2 gap-14 items-center">
        <Reveal>
          <div className="flex items-center gap-3 mb-5">
            <span className="h-px w-8 bg-gold-400/60" />
            <span className="text-gold-400 text-xs sm:text-sm font-semibold tracking-[0.3em] uppercase">
              Fale conosco
            </span>
          </div>
          <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl text-white leading-tight max-w-md">
            Vamos transformar sua ideia em realidade
          </h2>

          <div className="mt-9 flex flex-col gap-5">
            {rows.map((row) => (
              <div key={row.value} className="flex items-center gap-3">
                <span className="w-10 h-10 rounded-lg border-gold-thin flex items-center justify-center text-gold-400 shrink-0">
                  <row.icon size={18} strokeWidth={1.5} />
                </span>
                <span className="text-neutral-300 text-sm sm:text-base">{row.value}</span>
              </div>
            ))}
          </div>

          <GoldButton href={whatsappLink} target="_blank" rel="noopener noreferrer" variant="solid" className="mt-9">
            <MessageCircle size={20} strokeWidth={1.75} />
            Fale pelo WhatsApp
          </GoldButton>
        </Reveal>

        <Reveal delayMs={150}>
          <div className="relative aspect-square sm:aspect-[4/3] lg:aspect-square rounded-2xl border-gold-thin overflow-hidden bg-graphite-900">
            <svg viewBox="0 0 700 400" className="absolute inset-0 w-full h-full" preserveAspectRatio="xMidYMid slice">
              <rect width="700" height="400" fill="#0a0a0a" />
              {streetPaths.map((d, i) => (
                <path
                  key={i}
                  d={d}
                  fill="none"
                  stroke="#D4AF37"
                  strokeOpacity={0.35}
                  strokeWidth={1.2}
                />
              ))}
              <text x="130" y="70" fill="#a3a3a3" fontSize="14" fontFamily="Inter, sans-serif">
                Jd. América
              </text>
              <text x="480" y="55" fill="#a3a3a3" fontSize="14" fontFamily="Inter, sans-serif">
                St. Bueno
              </text>
              <text x="90" y="220" fill="#a3a3a3" fontSize="14" fontFamily="Inter, sans-serif">
                Setor Marista
              </text>
              <text x="500" y="250" fill="#a3a3a3" fontSize="14" fontFamily="Inter, sans-serif">
                Setor Oeste
              </text>
              <text x="260" y="340" fill="#a3a3a3" fontSize="14" fontFamily="Inter, sans-serif">
                St. Aeroportuário
              </text>
            </svg>
            <div className="absolute top-[38%] left-[58%] -translate-x-1/2 -translate-y-1/2 flex flex-col items-center">
              <MapPin size={34} strokeWidth={1.75} className="text-gold-400 drop-shadow-[0_0_8px_rgba(212,175,55,0.6)]" />
              <div className="mt-1 bg-graphite-950/90 border-gold-thin rounded-md px-3 py-1.5 text-center">
                <p className="text-gold-400 text-xs font-semibold leading-tight">ARTES &amp; FERROS</p>
                <p className="text-neutral-400 text-[10px] tracking-widest uppercase">Serralheria</p>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
