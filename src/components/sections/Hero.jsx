import { MessageCircle, ArrowRight, PenTool, Gem, Sparkles } from "lucide-react";
import GoldButton from "../ui/GoldButton";
import Reveal from "../ui/Reveal";
import heroImg from "../../assets/gallery/corrimao-inox-fachada.jpg";
import { whatsappLink } from "../../data/contact";

const highlights = [
  { icon: PenTool, label: "Projetos Personalizados" },
  { icon: Gem, label: "Materiais de Alta Qualidade" },
  { icon: Sparkles, label: "Acabamento Premium" },
];

export default function Hero() {
  return (
    <section
      id="inicio"
      className="relative min-h-[100svh] flex flex-col justify-end pt-[72px] md:pt-[88px] overflow-hidden"
    >
      <img
        src={heroImg}
        alt=""
        aria-hidden="true"
        className="absolute inset-0 w-full h-full object-cover object-[75%_40%]"
      />
      <div className="absolute inset-0 bg-gradient-to-r from-graphite-950 via-graphite-950/85 to-graphite-950/40" />
      <div className="absolute inset-0 bg-gradient-to-t from-graphite-950 via-transparent to-graphite-950/60" />

      <div className="relative z-10 max-w-7xl mx-auto w-full px-5 sm:px-8 pb-16 sm:pb-20">
        <Reveal>
          <h1 className="font-serif text-4xl sm:text-5xl md:text-6xl lg:text-7xl text-white leading-[1.08] max-w-3xl">
            Serralheria sob medida em Goiânia
          </h1>
        </Reveal>

        <Reveal delayMs={120}>
          <p className="mt-6 text-neutral-300 text-base sm:text-lg max-w-xl leading-relaxed">
            Projetos em ferro, metalon, inox, vidro e madeira com design, segurança e
            acabamento premium.
          </p>
        </Reveal>

        <Reveal delayMs={220}>
          <div className="mt-9 flex flex-col sm:flex-row gap-4">
            <GoldButton href={whatsappLink} target="_blank" rel="noopener noreferrer" variant="solid">
              <MessageCircle size={20} strokeWidth={1.75} />
              Fale pelo WhatsApp
            </GoldButton>
            <GoldButton href="#projetos" variant="outline">
              Ver projetos
              <ArrowRight size={20} strokeWidth={1.75} />
            </GoldButton>
          </div>
        </Reveal>

        <Reveal delayMs={320}>
          <div className="mt-12 flex flex-col sm:flex-row sm:items-center gap-6 sm:gap-0">
            {highlights.map((item, idx) => (
              <div
                key={item.label}
                className={`flex items-center gap-3 sm:px-6 first:pl-0 ${
                  idx !== 0 ? "sm:border-l border-gold-400/25 border-t sm:border-t-0 pt-6 sm:pt-0" : ""
                }`}
              >
                <item.icon size={22} strokeWidth={1.5} className="text-gold-400 shrink-0" />
                <span className="text-white text-sm sm:text-[13px] font-semibold tracking-wide uppercase">
                  {item.label}
                </span>
              </div>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
