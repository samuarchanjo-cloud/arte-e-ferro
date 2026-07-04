import SectionHeading from "../ui/SectionHeading";
import IconCard from "../ui/IconCard";
import Reveal from "../ui/Reveal";
import { services } from "../../data/services";

export default function Services() {
  return (
    <section id="servicos" className="bg-graphite-900 py-20 sm:py-28">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <Reveal>
          <SectionHeading
            eyebrow="Serviços"
            title="Soluções em serralheria para valorizar e transformar espaços"
          />
        </Reveal>

        <div className="mt-14 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 sm:gap-6">
          {services.map((service, idx) => (
            <Reveal key={service.title} delayMs={idx * 70}>
              <IconCard
                icon={service.icon}
                title={service.title}
                description={service.description}
              />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
