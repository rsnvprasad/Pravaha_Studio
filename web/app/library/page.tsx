import SectionTitle from "@/components/SectionTitle";
import { knowledgeRiver } from "@/content/knowledgeRiver";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Knowledge River",
  description:
    "Pravaha Studio — a continuous journey of curiosity, engineering, artificial intelligence, learning, service, and natural farming.",
};

export default function LibraryPage() {
  return (
    <main className="min-h-screen bg-[#f8f5ef] px-6 py-24">
      <section className="mx-auto max-w-6xl">
        <div className="text-center">
          <SectionTitle
            eyebrow={knowledgeRiver.eyebrow}
            title={knowledgeRiver.title}
          />

          <p className="mx-auto mt-6 max-w-3xl text-lg leading-8 text-[#52616b]">
            {knowledgeRiver.introduction}
          </p>

          <div className="mx-auto mt-10 max-w-5xl rounded-[2rem] border border-[#e5ded4] bg-white p-6 shadow-sm">

            <h3 className="text-center text-lg font-semibold text-[#1f2d3a]">
              Learning Guide
            </h3>

            <div className="mt-6 flex flex-wrap justify-center gap-3">

              <span className="rounded-full bg-[#edf5f4] px-4 py-2 text-sm font-medium text-[#315b72]">
                📖 Foundational
              </span>

              <span className="rounded-full bg-[#edf5f4] px-4 py-2 text-sm font-medium text-[#315b72]">
                ⭐ Must Read
              </span>

              <span className="rounded-full bg-[#edf5f4] px-4 py-2 text-sm font-medium text-[#315b72]">
                🧠 Deep Dive
              </span>

              <span className="rounded-full bg-[#edf5f4] px-4 py-2 text-sm font-medium text-[#315b72]">
                🚀 Project Inspiration
              </span>

              <span className="rounded-full bg-[#edf5f4] px-4 py-2 text-sm font-medium text-[#315b72]">
                🔬 Research
              </span>

              <span className="rounded-full bg-[#edf5f4] px-4 py-2 text-sm font-medium text-[#315b72]">
                💡 Personal Favorite
              </span>

            </div>

            <p className="mx-auto mt-6 max-w-3xl text-center leading-7 text-[#52616b]">
              Every journey begins somewhere. These badges represent the learning path
              that shaped my own understanding—from building strong fundamentals to
              exploring research and developing practical engineering projects.
            </p>

          </div>


        </div>

        <div className="mt-16 grid gap-8 md:grid-cols-2">
          {knowledgeRiver.categories.map((category) => (
            <div
              key={category.title}
              className="rounded-[2rem] border border-[#e5ded4] bg-white p-8 shadow-sm"
            >
              <h2 className="text-2xl font-semibold text-[#1f2d3a]">
                {category.title}
              </h2>

              <p className="mt-4 leading-7 text-[#52616b]">
                {category.description}
              </p>

              <div className="mt-8 space-y-5">
                {category.resources.length > 0 ? (
                  category.resources.map((resource) => (
                    <article
                      key={resource.title}
                      className="rounded-2xl bg-[#f8f5ef] p-5"
                    >
                      <div className="flex items-start justify-between gap-4">
                        <div>
                          <div className="flex flex-wrap items-center gap-2">

                            <span className="text-xs font-semibold uppercase tracking-[0.2em] text-[#315b72]">
                              {resource.type}
                            </span>

                            {resource.learningStage && (
                              <span className="rounded-full bg-[#edf5f4] px-3 py-1 text-xs font-medium text-[#315b72]">
                                {resource.learningStage}
                              </span>
                            )}

                          </div>

                          <h3 className="mt-2 text-xl font-semibold text-[#1f2d3a]">
                            {resource.title}
                          </h3>

                          {resource.author && (
                            <p className="mt-1 text-sm text-[#52616b]">
                              By {resource.author}
                            </p>
                          )}
                        </div>

                        {resource.featured && (
                          <span className="rounded-full bg-white px-3 py-1 text-xs font-semibold text-[#315b72]">
                            Featured
                          </span>
                        )}
                      </div>

                      <p className="mt-4 leading-7 text-[#52616b]">
                        {resource.description}
                      </p>

                      <div className="mt-4 flex flex-wrap gap-2">
                        {resource.tags.map((tag) => (
                          <span
                            key={tag}
                            className="rounded-full bg-white px-3 py-1 text-xs font-medium text-[#315b72]"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>

                      <div className="mt-5 flex flex-wrap gap-3">
                        {resource.links?.youtube && (
                          <a
                            href={resource.links.youtube}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="rounded-full border border-[#d8cec2] bg-white px-4 py-2 text-sm font-semibold text-[#315b72] transition hover:border-[#315b72]"
                          >
                            YouTube
                          </a>
                        )}

                        {resource.links?.website && (
                          <a
                            href={resource.links.website}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="rounded-full border border-[#d8cec2] bg-white px-4 py-2 text-sm font-semibold text-[#315b72] transition hover:border-[#315b72]"
                          >
                            Website
                          </a>
                        )}

                        {resource.links?.github && (
                          <a
                            href={resource.links.github}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="rounded-full border border-[#d8cec2] bg-white px-4 py-2 text-sm font-semibold text-[#315b72] transition hover:border-[#315b72]"
                          >
                            GitHub
                          </a>
                        )}

                        {resource.links?.huggingface && (
                          <a
                            href={resource.links.huggingface}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="rounded-full border border-[#d8cec2] bg-white px-4 py-2 text-sm font-semibold text-[#315b72] transition hover:border-[#315b72]"
                          >
                            Hugging Face
                          </a>
                        )}

                        {resource.links?.paper && (
                          <a
                            href={resource.links.paper}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="rounded-full border border-[#d8cec2] bg-white px-4 py-2 text-sm font-semibold text-[#315b72] transition hover:border-[#315b72]"
                          >
                            Paper
                          </a>
                        )}

                        {resource.links?.linkedin && (
                          <a
                            href={resource.links.linkedin}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="rounded-full border border-[#d8cec2] bg-white px-4 py-2 text-sm font-semibold text-[#315b72] transition hover:border-[#315b72]"
                          >
                            LinkedIn
                          </a>
                        )}

                        {resource.notes && (
                          <a
                            href={resource.notes}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="rounded-full border border-[#d8cec2] bg-white px-4 py-2 text-sm font-semibold text-[#315b72] transition hover:border-[#315b72]"
                          >
                            Notes
                          </a>
                        )}
                      </div>
                    </article>
                  ))
                ) : (
                  <p className="rounded-2xl bg-[#f8f5ef] p-5 text-[#52616b]">
                    Curated resources will be added here soon.
                  </p>
                )}
              </div>
            </div>
          ))}
        </div>
      </section>
    </main>
  );
}

<section className="mx-auto mt-24 max-w-4xl rounded-[2rem] bg-white p-10 text-center shadow-sm">

  <blockquote className="text-2xl italic leading-10 text-[#315b72]">

    "Every river is fed by countless streams.
    Every learner is shaped by countless teachers."

  </blockquote>

  <p className="mt-6 text-[#52616b]">

    Knowledge River is my way of expressing gratitude to the people,
    books, communities, and open-source contributors that continue to
    inspire my lifelong learning journey.

  </p>

</section>