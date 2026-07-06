import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Pravaha Studio — a continuous journey of curiosity, engineering, artificial intelligence, learning, service, and natural farming.",
};

const collaborationAreas = [
  {
    title: "Professional Collaboration",
    description:
      "Engineering, CAE, simulation, AI, digital engineering, research, and innovation.",
    tags: ["Engineering", "CAE", "AI", "Simulation", "Digital Engineering"],
  },
  {
    title: "Agriculture & Learning",
    description:
      "Natural farming, AI for agriculture, rural innovation, education, and practical knowledge sharing.",
    tags: ["Natural Farming", "AI for Agriculture", "Education", "Rural Innovation"],
  },
  {
    title: "Knowledge Sharing",
    description:
      "Conversations with learners, educators, students, and professionals who believe in lifelong learning.",
    tags: ["Learning", "Mentoring", "Community", "Open Knowledge"],
  },
];

const links = [
  {
    label: "LinkedIn",
    href: "https://www.linkedin.com/in/rsnvprasad/",
  },
  {
    label: "GitHub",
    href: "https://github.com/rsnvprasad",
  },
  {
    label: "Hugging Face",
    href: "https://huggingface.co/rsnvprasad",
  },
  {
    label: "Email",
    href: "mailto:rsnvprasad@gmail.com",
  },
];

export default function ContactPage() {
  return (
    <main className="min-h-screen bg-[#f8f5ef] px-6 py-24">
      <section className="mx-auto max-w-6xl">
        <div className="text-center">
          <p className="text-sm font-semibold uppercase tracking-[0.35em] text-[#315b72]">
            The Confluence
          </p>

          <h1 className="mt-4 text-4xl font-bold text-[#1f2d3a] md:text-5xl">
            Let&apos;s Build Something Meaningful Together
          </h1>

          <p className="mx-auto mt-6 max-w-3xl text-lg leading-8 text-[#52616b]">
            Whether it is engineering, artificial intelligence, natural farming,
            education, or simply exchanging ideas, I always enjoy meaningful
            conversations and collaborative learning.
          </p>
        </div>

        <div className="mt-16 grid gap-8 md:grid-cols-3">
          {collaborationAreas.map((area) => (
            <article
              key={area.title}
              className="rounded-[2rem] border border-[#e5ded4] bg-white p-8 shadow-sm"
            >
              <h2 className="text-xl font-semibold text-[#1f2d3a]">
                {area.title}
              </h2>

              <p className="mt-4 leading-7 text-[#52616b]">
                {area.description}
              </p>

              <div className="mt-6 flex flex-wrap gap-2">
                {area.tags.map((tag) => (
                  <span
                    key={tag}
                    className="rounded-full bg-[#f5f1eb] px-3 py-1 text-xs font-medium text-[#315b72]"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </article>
          ))}
        </div>

        <section className="mt-16 rounded-[2rem] border border-[#e5ded4] bg-white p-8 text-center shadow-sm md:p-12">
          <h2 className="text-3xl font-bold text-[#1f2d3a]">Connect</h2>

          <div className="mt-8 flex flex-wrap justify-center gap-4">
            {links.map((link) => (
              <a
                key={link.label}
                href={link.href}
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-full border border-[#315b72] px-6 py-3 text-sm font-semibold text-[#315b72] transition hover:bg-[#315b72] hover:text-white"
              >
                {link.label}
              </a>
            ))}
          </div>

          <p className="mt-10 text-[#52616b]">
            📍 Ohio, USA · Originally from Andhra Pradesh, India
          </p>
        </section>

        <section className="mt-16 rounded-[2rem] bg-white p-10 text-center shadow-sm">
          <p className="mx-auto max-w-3xl text-xl leading-9 text-[#315b72]">
            I believe knowledge grows when it is shared, technology matters when
            it serves people, and learning never truly ends.
          </p>
          
          <blockquote className="mx-auto mt-10 max-w-3xl text-3xl font-semibold italic leading-10 text-[#1f2d3a]">
            &quot;The river never flows for itself.&quot;
          </blockquote>

          <p className="mt-4 text-sm font-semibold uppercase tracking-[0.3em] text-[#315b72]">
            Pravaha
          </p>
          
          <p className="mt-10 text-[#52616b]">
            If curiosity brought you here,
            perhaps it is the beginning of a meaningful conversation.
          </p>

          <p className="mx-auto max-w-3xl text-xl leading-9 text-[#315b72]">
            Thank you for being part of my journey.
          </p>
        </section>
      </section>
    </main>
  );
}