import Link from "next/link";

export default function NotFound() {
  return (
    <main className="flex min-h-[80vh] items-center justify-center px-6">
      <div className="max-w-2xl text-center">

        <p className="text-sm font-semibold uppercase tracking-[0.4em] text-[#315b72]">
          Oops... 404
        </p>

        <div className="mt-6 text-6xl">🌊</div>

        <h1 className="mt-8 text-5xl font-bold text-[#1f2937]">
          The River Keeps Flowing
        </h1>

        <p className="mt-8 text-lg leading-8 text-[#52616b]">
          The page you're looking for isn't here.
        </p>

        <p className="mt-2 text-lg leading-8 text-[#52616b]">
          But every journey discovers new paths.
        </p>

        <Link
          href="/"
          className="mt-10 inline-flex rounded-full bg-[#315b72] px-8 py-4 font-medium text-white transition hover:bg-[#27495d]"
        >
          ← Return Home
        </Link>

        <div className="mt-16 border-t border-[#d8d2c7] pt-8">
          <p className="italic text-[#315b72] text-xl">
            "The river never flows for itself."
          </p>

          <p className="mt-3 text-sm uppercase tracking-[0.3em] text-[#6b7280]">
            — Pravaha
          </p>
        </div>

      </div>
    </main>
  );
}