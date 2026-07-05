import Image from "next/image";
export default function MeetBuilder() {
  return (
    <section className="bg-[#f8f5ef] px-6 py-24">
      <div className="mx-auto grid max-w-6xl items-center gap-12 rounded-[2rem] border border-[#e5ded4] bg-white p-8 shadow-sm md:grid-cols-[320px_1fr] md:p-12">
        <div className="flex justify-center">
          <div className="overflow-hidden rounded-full border-4 border-[#f5f1eb] shadow-md">
          <Image
            src="/images/prasad-profile.jpg"
            alt="Sri Naga Vara Prasad Reddi"
            width={420}
            height={420}
            priority
            className="rounded-3xl object-cover shadow-xl"
          />
          </div>
        </div>

        <div>
          <p className="text-sm font-semibold uppercase tracking-[0.35em] text-[#315b72]">
            Meet the Creator
          </p>

          <h2 className="mt-4 text-3xl font-bold text-[#1f2d3a]">
            Sri Naga Vara Prasad Reddi, aka Prasad
          </h2>

          <p className="mt-6 leading-8 text-[#52616b]">
            I am a Mechanical Engineer passionate about combining Engineering,
            Artificial Intelligence, and lifelong learning to solve real-world
            problems while giving back to the community in whatever it is possible.
            
          </p>

          <p className="mt-4 leading-8 text-[#52616b]">
            I believe engineering is ultimately about improving lives through thoughtful problem solving. Whether building finite element models, developing AI-driven engineering solutions, or mentoring students, the purpose remains the same: to learn deeply, build purposefully, and contribute openly.
          </p>

          <p className="mt-4 leading-8 text-[#52616b]">
            Curiosity has been the quiet force behind every stage of my journey, from engineering and artificial intelligence to endurance sports, education, and natural farming.
          </p>

          <p className="mt-4 leading-8 text-[#52616b]">
            Pravaha Studio reflects that philosophy. It is a place where engineering, artificial intelligence, lifelong learning, and service flow together.
          </p>

          <div className="mt-8 grid gap-4 sm:grid-cols-3">
            <div className="rounded-2xl bg-[#f8f5ef] p-4 text-center">
              <p className="text-2xl font-bold text-[#315b72]">20+</p>
              <p className="mt-1 text-sm text-[#52616b]">Years Engineering</p>
            </div>

            <div className="rounded-2xl bg-[#f8f5ef] p-4 text-center">
              <p className="text-2xl font-bold text-[#315b72]">58,000+</p>
              <p className="mt-1 text-sm text-[#52616b]">km Cycling</p>
            </div>

            <div className="rounded-2xl bg-[#f8f5ef] p-4 text-center">
              <p className="text-2xl font-bold text-[#315b72]">5,700+</p>
              <p className="mt-1 text-sm text-[#52616b]">km Running</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}