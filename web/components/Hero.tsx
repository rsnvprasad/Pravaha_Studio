export default function Hero() {
  return (
    <section className="flex min-h-screen flex-col items-center justify-center px-6 text-center">
        <p className="mb-6 text-sm uppercase tracking-[0.35em] text-[#486b5c]">
          Developed by Sri Naga Vara Prasad Reddi
        </p>

        <h1 className="text-5xl font-semibold tracking-tight sm:text-7xl">
          Pravaha Studio
        </h1>

        <div className="mt-8 space-y-2 text-2xl font-medium text-[#315b72] sm:text-3xl">
          <p>Learn Deeply.</p>
          <p>Build Purposefully.</p>
          <p>Share Openly.</p>
        </div>

        <p className="mt-10 max-w-2xl text-lg leading-8 text-[#52616b]">
          A place where curiosity becomes understanding, understanding becomes
          creation, and creation becomes contribution.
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