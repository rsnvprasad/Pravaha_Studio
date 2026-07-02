import Hero from "@/components/Hero";

export default function Home() {
  return (
    <main className="min-h-screen bg-[#f8f5ef] text-[#1f2933]">
      <Hero />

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