export default function Mission() {
  return (
    <section className="bg-white px-6 py-24">
      <div className="mx-auto max-w-4xl text-center">

        {/* <p className="text-sm uppercase tracking-[0.35em] text-[#6b7c86]">
          My Philosophy
        </p> */}

        <h2 className="mt-4 text-4xl font-bold text-[#1f2933]">
          Why Pravaha?
        </h2>

        <div className="mt-10 space-y-6 text-lg leading-8 text-[#52616b]">

          <p>
            Rooted in Sanskrit, <strong>Pravaha</strong> signifies an
            <span className="font-semibold text-[#315b72]">
              {" "}uninterrupted, continuous flow.
            </span>
          </p>

          <p>
            Learning is a life long journey without any destination,
            filled with curiosity,
            experimentation, reflection,
            and purposeful creation.
          </p>

          <p>
            Pravaha Studio exists to explore ideas,
            build practical solutions,
            and openly share knowledge across
            engineering, artificial intelligence,
            education, endurance sports,
            farming, and lifelong learning.
          </p>

        </div>

        <blockquote className="mt-14 border-l-4 border-[#315b72] pl-6 italic text-xl text-[#315b72] text-left">
          "Knowledge is divine and grows when it flows."
        </blockquote>

        <p className="mt-3 text-left text-sm text-[#7d8b94]">
          — The Pravaha Philosophy
        </p>

      </div>
    </section>
  );
}