import ExploreCards from "@/components/ExploreCards";
import Footer from "@/components/Footer";
import Hero from "@/components/Hero";
import Navigation from "@/components/Navigation";
import Mission from "@/components/Mission";

export default function Home() {
  return (
    <main className="min-h-screen bg-[#f8f5ef] text-[#1f2933]">
      <Navigation />
      <Hero />
      <Mission />
      <ExploreCards />
      <Footer />
    </main>
  );
}