import { experienceContent } from "@/content/experience";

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

      <section className="mx-auto mt-24 max-w-5xl text-center">
        <h2 className="text-3xl font-semibold">Certifications</h2>
        <PillGrid items={experienceContent.certifications} />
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