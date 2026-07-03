import { homeContent } from "@/content/home";

export default function Hero() {
  return (
    <section className="flex min-h-screen flex-col items-center justify-center px-6 text-center">
      <p className="mb-6 text-sm uppercase tracking-[0.35em] text-[#486b5c]">
        {homeContent.hero.founder}
      </p>

      <h1 className="text-5xl font-semibold tracking-tight sm:text-7xl">
        {homeContent.hero.title}
      </h1>

      <div className="mt-8 space-y-2 text-2xl font-medium text-[#315b72] sm:text-3xl">
        {homeContent.hero.tagline.map((line) => (
          <p key={line}>{line}</p>
        ))}
      </div>

      <p className="mt-10 max-w-2xl text-lg leading-8 text-[#52616b]">
        {homeContent.hero.purpose}
      </p>

      <a
        href="#paths"
        className="mt-12 rounded-full bg-[#315b72] px-7 py-3 text-sm font-semibold text-white transition hover:bg-[#24485b]"
      >
        Begin the Journey
      </a>
    </section>
  );
}