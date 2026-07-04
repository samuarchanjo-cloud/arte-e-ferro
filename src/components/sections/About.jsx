import { ArrowRight } from "lucide-react";
import GoldButton from "../ui/GoldButton";
import Reveal from "../ui/Reveal";

export default function About() {
  return (
    <section id="sobre" className="bg-graphite-950 py-20 sm:py-28">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">
        <Reveal className="order-2 lg:order-1">
          <div className="flex items-center gap-3 mb-5">
            <span className="h-px w-8 bg-gold-400/60" />
            <span className="text-gold-400 text-xs sm:text-sm font-semibold tracking-[0.3em] uppercase">
              Sobre nós
            </span>
          </div>
          <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl text-white leading-tight max-w-lg">
            Arte, resistência e acabamento em cada projeto
          </h2>
          <p className="mt-6 text-neutral-400 text-base sm:text-lg leading-relaxed max-w-lg">
            A Artes &amp; Ferros Serralheria é especialista em soluções sob medida que
            unem estética, segurança e durabilidade. Atuamos em Goiânia e região com
            compromisso, precisão e atenção a cada detalhe, do projeto à instalação.
          </p>
          <GoldButton href="#servicos" variant="outline" className="mt-8">
            Saiba mais sobre nós
            <ArrowRight size={18} strokeWidth={1.75} />
          </GoldButton>
        </Reveal>

        <Reveal delayMs={150} className="order-1 lg:order-2">
          <div className="relative aspect-square sm:aspect-[4/3] lg:aspect-square rounded-2xl border-gold-thin overflow-hidden bg-gradient-to-br from-graphite-900 via-graphite-950 to-black flex items-center justify-center">
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_70%_30%,rgba(212,175,55,0.12),transparent_60%)]" />
            <div className="absolute bottom-0 w-2/3 h-1/4 bg-gradient-to-t from-gold-400/10 to-transparent blur-2xl" />
            <span className="relative font-serif text-gradient-gold text-[8rem] sm:text-[10rem] leading-none select-none drop-shadow-[0_0_35px_rgba(212,175,55,0.35)]">
              AF
            </span>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
