import { journeyContent } from "@/content/journey";
import BeyondEngineering from "@/components/BeyondEngineering";
import AgricultureVision from "@/components/AgricultureVision";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Journey",
  description:
    "Pravaha Studio — a continuous journey of curiosity, engineering, artificial intelligence, learning, service, and natural farming.",
};

export default function JourneyPage() {
  return (
    <main className="min-h-screen bg-[#f8f5ef] px-6 py-32 text-[#1f2933]">
      <section className="mx-auto max-w-4xl text-center">
        <p className="text-sm uppercase tracking-[0.35em] text-[#486b5c]">
          {journeyContent.hero.eyebrow}
        </p>

        <h1 className="mt-6 text-5xl font-semibold tracking-tight">
          {journeyContent.hero.title}
        </h1>

        <p className="mt-8 text-lg leading-8 text-[#52616b]">
          {journeyContent.hero.description}
        </p>
      </section>
      
      <section className="mx-auto mt-24 max-w-4xl">
        <div className="space-y-10">
          {journeyContent.timeline.map((item) => (
            <article
              key={item.title}
              className="rounded-3xl border border-[#ded7ca] bg-white px-8 py-8 shadow-sm"
            >
              <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                <p className="text-xs font-semibold uppercase tracking-[0.3em] text-[#486b5c]">
                  {item.phase}
                </p>

                <p className="text-sm font-medium text-[#7d8b94]">
                  {item.period}
                </p>
              </div>

              <h2 className="mt-5 text-2xl font-semibold text-[#1f2933]">
                {item.title}
              </h2>

              <p className="mt-4 text-base leading-8 text-[#52616b]">
                {item.description}
              </p>
            </article>
          ))}
        </div>
      </section>
      <AgricultureVision />
      <BeyondEngineering />
    </main>
  );
}