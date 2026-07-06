import { experienceContent } from "@/content/experience";
import { credentials } from "@/content/experience";
import Image from "next/image";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Experience",
  description:
    "Pravaha Studio — a continuous journey of curiosity, engineering, artificial intelligence, learning, service, and natural farming.",
};

function PillGrid({ items }: { items: string[] }) {
  return (
    <div className="mt-8 flex flex-wrap justify-center gap-3">
      {items.map((item) => (
        <span
          key={item}
          className="rounded-full border border-[#ded7ca] bg-white px-5 py-2 text-sm font-medium text-[#315b72] shadow-sm"
        >
          {item}
        </span>
      ))}
    </div>
  );
}

export default function ExperiencePage() {
  return (
    <main className="min-h-screen bg-[#f8f5ef] px-6 py-32 text-[#1f2933]">
      <section className="mx-auto max-w-5xl text-center">
        <p className="text-sm uppercase tracking-[0.35em] text-[#486b5c]">
          {experienceContent.hero.eyebrow}
        </p>

        <h1 className="mt-6 text-5xl font-semibold tracking-tight">
          {experienceContent.hero.title}
        </h1>

        <p className="mx-auto mt-8 max-w-3xl text-lg leading-8 text-[#52616b]">
          {experienceContent.hero.description}
        </p>
      </section>

      <section className="mx-auto mt-24 max-w-6xl">
        <h2 className="text-center text-3xl font-semibold">
          Engineering Across the Ecosystem
        </h2>

        <div className="mt-10 grid gap-6 md:grid-cols-3">
          {experienceContent.ecosystem.map((group) => (
            <article
              key={group.category}
              className="rounded-3xl border border-[#ded7ca] bg-white p-8 shadow-sm"
            >
              <h3 className="text-xl font-semibold text-[#315b72]">
                {group.category}
              </h3>

              <p className="mt-4 text-sm leading-7 text-[#52616b]">
                {group.description}
              </p>

              <div className="mt-6 space-y-3">
                {group.companies.map((company) => (
                  <p
                    key={company}
                    className="rounded-2xl bg-[#f8f5ef] px-4 py-3 text-sm font-medium text-[#1f2933]"
                  >
                    {company}
                  </p>
                ))}
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="mx-auto mt-24 max-w-5xl text-center">
        <h2 className="text-3xl font-semibold">Engineering Domains</h2>
        <PillGrid items={experienceContent.domains} />
      </section>

      <section className="mx-auto mt-24 max-w-5xl text-center">
        <h2 className="text-3xl font-semibold">Products Handled</h2>
        <PillGrid items={experienceContent.products} />
      </section>

      <section className="mx-auto mt-24 max-w-5xl text-center">
        <h2 className="text-3xl font-semibold">Technical Capabilities</h2>
        <PillGrid items={experienceContent.expertise} />
      </section>

      <section className="mx-auto mt-24 max-w-5xl text-center">
        <h2 className="text-3xl font-semibold">Software Ecosystem</h2>
        <PillGrid items={experienceContent.software} />
      </section>

      <section className="mx-auto mt-24 max-w-6xl px-6">
        <div className="text-center">

          <h2 className="mt-4 text-3xl font-bold text-[#1f2d3a]">
            Certifications & Credentials
          </h2>

          <p className="mx-auto mt-4 max-w-2xl leading-7 text-[#52616b]">
            Professional certifications and learning milestones that support my work
            across engineering delivery, agile execution, quality, and continuous learning.
          </p>
        </div>


  <div className="mt-12 grid gap-8 md:grid-cols-2">
    {credentials.map((credential) => (
      <article
        key={credential.title}
        className="rounded-[2rem] border border-[#e5ded4] bg-white p-6 shadow-sm"
      >
        <div className="overflow-hidden rounded-2xl bg-[#f8f5ef]">
          <Image
            src={credential.image}
            alt={credential.title}
            width={700}
            height={450}
            className="h-56 w-full object-cover"
          />
        </div>

        <h3 className="mt-6 text-xl font-semibold text-[#1f2d3a]">
          {credential.title}
        </h3>

        <p className="mt-2 text-[#52616b]">{credential.issuer}</p>
        <p className="mt-1 text-sm text-[#52616b]">
          Issued: {credential.issued}
        </p>

        <div className="mt-4 flex flex-wrap gap-2">
          {credential.tags.map((tag) => (
            <span
              key={tag}
              className="rounded-full bg-[#f5f1eb] px-3 py-1 text-xs font-medium text-[#315b72]"
            >
              {tag}
            </span>
          ))}
        </div>

        <a
          href={credential.certificateUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-6 inline-flex rounded-full border border-[#315b72] px-5 py-2 text-sm font-semibold text-[#315b72] transition hover:bg-[#315b72] hover:text-white"
        >
          View Certificate
        </a>
      </article>
    ))}
  </div>
</section>

      <section className="mx-auto mt-24 max-w-6xl">
        <h2 className="text-center text-3xl font-semibold">
          Principles That Guide My Work
        </h2>

        <div className="mt-10 grid gap-6 md:grid-cols-2">
          {experienceContent.principles.map((principle) => (
            <article
              key={principle.title}
              className="rounded-3xl border border-[#ded7ca] bg-white p-8 shadow-sm"
            >
              <h3 className="text-xl font-semibold text-[#315b72]">
                {principle.title}
              </h3>

              <p className="mt-4 leading-8 text-[#52616b]">
                {principle.description}
              </p>
            </article>
          ))}
        </div>
      </section>
    </main>
  );
}

