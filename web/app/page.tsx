import ExploreCards from "@/components/ExploreCards";
import Hero from "@/components/Hero";
import Navigation from "@/components/Navigation";

export default function Home() {
  return (
    <main className="min-h-screen bg-[#f8f5ef] text-[#1f2933]">
      <Navigation />
      <Hero />
      <ExploreCards />
    </main>
  );
}