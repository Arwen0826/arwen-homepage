import { AIPerspective } from "@/components/AIPerspective";
import { CapabilitySystem } from "@/components/CapabilitySystem";
import { Contact } from "@/components/Contact";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { Hero } from "@/components/Hero";
import { SelectedImpact } from "@/components/SelectedImpact";

export default function Home() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <CapabilitySystem />
        <SelectedImpact />
        <AIPerspective />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
