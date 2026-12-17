import { About, Contact, Curiosity, Footer, Header, Hero, Work } from "@/components/Portfolio";
import { PortfolioMotion } from "@/components/PortfolioMotion";
import { Toolkit } from "@/components/Toolkit";
import { PortfolioStack } from "@/components/PortfolioStack";
import { Shoreline } from "@/components/Island";
import { Opening } from "@/components/Opening";
import { PortfolioChat } from "@/components/PortfolioChat";

export default function Home() {
  return (
    <>
      <div className="scroll-progress" aria-hidden="true" />
      <a className="skip-link" href="#main">Skip to content</a>
      <Opening />
      <Header />
      <PortfolioChat />
      <main id="main">
        <Hero />
        <Shoreline />
        <Curiosity />
        <Work />
        <About />
        <Toolkit />
        <PortfolioStack />
        <Contact />
      </main>
      <Footer />
      <PortfolioMotion />
    </>
  );
}
