import Nav from "@/components/Nav";
import Loader from "@/components/Loader";
import Hero from "@/components/Hero";
import About from "@/components/About";
import Ecosystem from "@/components/Ecosystem";
import TokenSection from "@/components/TokenSection";
import Roadmap from "@/components/Roadmap";
import Tokenomics from "@/components/Tokenomics";
import AISection from "@/components/AISection";
import Security from "@/components/Security";
import CTA from "@/components/CTA";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <main className="overflow-x-clip">
      <Loader />
      <Nav />
      <Hero />
      <About />
      <Ecosystem />
      <TokenSection />
      <Roadmap />
      <Tokenomics />
      <AISection />
      <Security />
      <CTA />
      <Footer />
    </main>
  );
}
