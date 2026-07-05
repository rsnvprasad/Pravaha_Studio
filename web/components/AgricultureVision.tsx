import { agricultureVision } from "@/content/agricultureVision";

export default function AgricultureVision() {
  return (
    <section className="bg-[#f8f5ef] px-6 py-24">
      <div className="mx-auto max-w-6xl">

        <div className="text-center">

          <p className="text-sm font-semibold uppercase tracking-[0.35em] text-[#315b72]">
            {agricultureVision.eyebrow}
          </p>

          <h2 className="mt-4 text-4xl font-bold text-[#1f2d3a]">
            {agricultureVision.title}
          </h2>

          <p className="mx-auto mt-6 max-w-3xl text-lg leading-8 text-[#52616b]">
            {agricultureVision.introduction}
          </p>

        </div>

        <div className="mx-auto mt-14 max-w-4xl space-y-6 text-lg leading-8 text-[#52616b]">

          {agricultureVision.story.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}

        </div>

        <div className="mt-16 grid gap-6 md:grid-cols-3">

          {agricultureVision.areas.map((area) => (

            <div
              key={area.title}
              className="rounded-[2rem] border border-[#e5ded4] bg-white p-8 shadow-sm transition hover:-translate-y-1"
            >

              <div className="text-4xl">
                {area.icon}
              </div>

              <h3 className="mt-5 text-xl font-semibold text-[#1f2d3a]">
                {area.title}
              </h3>

              <p className="mt-4 leading-7 text-[#52616b]">
                {area.description}
              </p>

            </div>

          ))}

        </div>

        <div className="mt-20 rounded-[2rem] bg-white p-10 text-center shadow-sm">

          <blockquote className="mx-auto max-w-3xl text-2xl italic leading-10 text-[#315b72]">

            "Technology becomes truly meaningful when it improves everyday lives."

          </blockquote>

        </div>

      </div>
    </section>
  );
}