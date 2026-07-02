export default function Home() {
  return (
    <main className="min-h-screen bg-[#f8f5ef] text-[#1f2933]">
      <section className="flex min-h-screen flex-col items-center justify-center px-6 text-center">
        <p className="mb-6 text-sm uppercase tracking-[0.35em] text-[#486b5c]">
          Founded by Sri Naga Vara Prasad Reddi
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

      <section id="paths" className="px-6 pb-24">
        <div className="mx-auto max-w-5xl">
          <h2 className="text-center text-3xl font-semibold">
            What would you like to explore today?
          </h2>

          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {[
              "Learn",
              "Engineering",
              "Artificial Intelligence",
              "Engineering Lab",
              "Beyond Engineering",
              "Community",
            ].map((item) => (
              <div
                key={item}
                className="rounded-2xl border border-[#ded7ca] bg-white/70 p-6 shadow-sm"
              >
                <h3 className="text-xl font-semibold text-[#315b72]">
                  {item}
                </h3>
                <p className="mt-3 text-sm leading-6 text-[#52616b]">
                  A space to explore, understand, and continue the flow of
                  learning.
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}