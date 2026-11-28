import { Hero } from "@/components/sections/Hero";
import { ServicesOverview } from "@/components/sections/ServicesOverview";
import { About } from "@/components/sections/About";
import { PortfolioPreview } from "@/components/sections/PortfolioPreview";
import { CTA } from "@/components/sections/CTA";
import { Contact } from "@/components/sections/Contact";

export default function Home() {
  return (
    <>
      <Hero />
      <ServicesOverview />
      <About />
      <PortfolioPreview />
      <CTA />
      <Contact />
    </>
  );
}
