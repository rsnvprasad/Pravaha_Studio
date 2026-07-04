import { homeContent } from "@/content/home";

export default function Hero() {
  return (
    <section className="flex min-h-[88vh] flex-col items-center justify-center px-6 pt-16 text-center">

      <p className="mb-8 text-sm uppercase tracking-[0.35em] text-[#486b5c]">
        {homeContent.hero.founder}
      </p>

      <h1 className="text-5xl font-semibold tracking-tight text-[#1f2933] sm:text-7xl">
        {homeContent.hero.title}
      </h1>

      <div className="mt-10 space-y-3 text-2xl font-medium leading-relaxed text-[#315b72] sm:text-3xl">
        {homeContent.hero.tagline.map((line) => (
          <p key={line}>{line}</p>
        ))}
      </div>

      <p className="mt-12 max-w-2xl text-lg leading-8 text-[#52616b]">
        {homeContent.hero.purpose}
      </p>

      <a
        href="#paths"
        className="mt-14 rounded-full bg-[#315b72] px-8 py-3 text-sm font-semibold tracking-wide text-white transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#24485b] hover:shadow-lg"
      >
        Begin the Journey
      </a>

    </section>
  );
}