import { Header } from "@/components/Header";
import { Hero } from "@/components/Hero";
import { Problem } from "@/components/Problem";
import { HowItWorks } from "@/components/HowItWorks";
import { Qualified } from "@/components/Qualified";
import { Pricing } from "@/components/Pricing";
import { Film } from "@/components/Film";
import { Pilot } from "@/components/Pilot";
import { Faq } from "@/components/Faq";
import { FinalCta } from "@/components/FinalCta";
import { Footer } from "@/components/Footer";
import { MobileCtaBar } from "@/components/MobileCtaBar";
import { RevealObserver } from "@/components/RevealObserver";

export default function Home() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <Problem />
        <HowItWorks />
        <Qualified />
        <Pricing />
        <Film />
        <Pilot />
        <Faq />
        <FinalCta />
      </main>
      <Footer />
      <MobileCtaBar />
      <RevealObserver />
    </>
  );
}
