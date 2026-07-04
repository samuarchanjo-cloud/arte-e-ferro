import SectionHeading from "../ui/SectionHeading";
import Reveal from "../ui/Reveal";
import { galleryItems } from "../../data/gallery";

export default function Gallery() {
  return (
    <section id="projetos" className="bg-graphite-950 py-20 sm:py-28">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <Reveal>
          <SectionHeading
            eyebrow="Projetos"
            title="Projetos que valorizam o ambiente"
            subtitle="Corrimãos, móveis metálicos, quiosques, pergolados, contêineres e estruturas comerciais."
          />
        </Reveal>

        <div className="mt-14 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5">
          {galleryItems.map((item, idx) => (
            <Reveal key={item.id} delayMs={idx * 60}>
              <div className="group relative aspect-[4/3] rounded-xl overflow-hidden border-gold-thin">
                <img
                  src={item.src}
                  alt={item.alt}
                  loading="lazy"
                  className="w-full h-full object-cover transition-all duration-500 group-hover:scale-110 group-hover:brightness-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                <div className="absolute inset-0 ring-1 ring-inset ring-gold-400/0 group-hover:ring-gold-400/50 transition-all duration-300 rounded-xl" />
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
