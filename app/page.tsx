import { Header } from "@/components/Header";
import { Hero } from "@/components/Hero";
import { TrustBar } from "@/components/TrustBar";
import { PropertyGrid } from "@/components/PropertyGrid";
import { HowItWorks } from "@/components/HowItWorks";

export default function Home() {
  return (
    <main>
      <Header />
      <Hero />
      <TrustBar />
      <PropertyGrid />
      <HowItWorks />
    </main>
  );
}
