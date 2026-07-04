import SectionHeading from "../ui/SectionHeading";
import IconCard from "../ui/IconCard";
import Reveal from "../ui/Reveal";
import { whyChooseUs } from "../../data/whyChooseUs";

export default function WhyChooseUs() {
  return (
    <section id="por-que-escolher" className="bg-graphite-900 py-20 sm:py-28">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <Reveal>
          <SectionHeading eyebrow="" title="Por que escolher a Artes & Ferros" />
        </Reveal>

        <div className="mt-14 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-5 sm:gap-6">
          {whyChooseUs.map((item, idx) => (
            <Reveal key={item.title} delayMs={idx * 80}>
              <IconCard icon={item.icon} title={item.title} description={item.description} />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
