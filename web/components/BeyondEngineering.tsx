import { beyondEngineering } from "@/content/beyondEngineering";
import Image from "next/image";

export default function BeyondEngineering() {
  return (
    <section className="bg-[#f8f5ef] px-6 py-24">
      <div className="mx-auto max-w-6xl">
        <div className="text-center">
          <p className="text-sm font-semibold uppercase tracking-[0.35em] text-[#315b72]">
            {beyondEngineering.eyebrow}
          </p>

          <h2 className="mt-4 text-3xl font-bold text-[#1f2d3a]">
            {beyondEngineering.title}
          </h2>

          <p className="mx-auto mt-6 max-w-3xl leading-8 text-[#52616b]">
            {beyondEngineering.introduction}
          </p>
        </div>

        <div className="mt-14 grid gap-8 md:grid-cols-3">
          {beyondEngineering.contributions.map((item) => (
            <article
              key={item.title}
              className="overflow-hidden rounded-[2rem] border border-[#e5ded4] bg-white shadow-sm"
            >
            <div className="relative h-80 w-full bg-white">
              <Image
                src={item.image}
                alt={item.title}
                fill
                sizes="(max-width: 768px) 100vw, 33vw"
                className="object-contain p-3"
              />
            </div>

              <div className="p-6">
                <p className="text-xs font-semibold uppercase tracking-[0.25em] text-[#315b72]">
                  {item.subtitle}
                </p>

                <h3 className="mt-3 text-xl font-semibold text-[#1f2d3a]">
                  {item.title}
                </h3>

                <p className="mt-4 leading-7 text-[#52616b]">
                  {item.description}
                </p>

                <div className="mt-5 flex flex-wrap gap-2">
                  {item.tags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-full bg-[#f5f1eb] px-3 py-1 text-xs font-medium text-[#315b72]"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </article>
          ))}
        </div>

        <p className="mx-auto mt-14 max-w-3xl text-center text-xl leading-9 text-[#315b72]">
          Engineering builds solutions. Education builds people. Service builds
          communities. Together, they build a meaningful life.
        </p>
      </div>
    </section>
  );
}