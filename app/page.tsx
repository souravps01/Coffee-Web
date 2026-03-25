import SmoothScroll from "@/components/SmoothScroll";
import Navbar from "@/components/Navbar";
import HeroSequence from "@/components/HeroSequence";
import CoffeeSelector from "@/components/CoffeeSelector";
import FooterMenu from "@/components/FooterMenu";

export default function Home() {
  return (
    <SmoothScroll>
      <main className="min-h-screen bg-brand-espresso text-brand-cream">
        <Navbar />
        <HeroSequence />
        <CoffeeSelector />
        <FooterMenu />
      </main>
    </SmoothScroll>
  );
}
