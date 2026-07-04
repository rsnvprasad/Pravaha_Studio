import SectionTitle from "@/components/SectionTitle";
import { homeContent } from "@/content/home";

export default function Mission() {
  return (
    <section className="bg-white px-6 py-24">
      <div className="mx-auto max-w-5xl text-center">
        <SectionTitle
          eyebrow={homeContent.mission.eyebrow}
          title={homeContent.mission.title}
        />

        <div className="mt-10 space-y-8 text-lg leading-8 text-[#52616b]">
          {homeContent.mission.paragraphs.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
        </div>

        <blockquote className="mt-16 border-l-2 border-[#315b72] pl-8 text-left text-2xl italic leading-relaxed text-[#315b72]">
          {homeContent.mission.quote}
        </blockquote>

        <p className="mt-4 text-left text-sm text-[#7d8b94]">
          — {homeContent.mission.author}
        </p>
      </div>
    </section>
  );
}