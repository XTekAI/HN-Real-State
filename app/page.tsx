import { Header } from "@/components/Header";
import { Hero } from "@/components/Hero";
import { TrustBar } from "@/components/TrustBar";
import { PropertyGrid } from "@/components/PropertyGrid";

export default function Home() {
  return (
    <main>
      <Header />
      <Hero />
      <TrustBar />
      <PropertyGrid />
    </main>
  );
}
