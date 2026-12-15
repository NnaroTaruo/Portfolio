import { About, Contact, Curiosity, Footer, Header, Hero, Work } from "@/components/Portfolio";
import { PortfolioMotion } from "@/components/PortfolioMotion";
import { Toolkit } from "@/components/Toolkit";

export default function Home() {
  return (
    <>
      <div className="portfolio-intro" aria-hidden="true">
        <p>Ronan Antoque</p>
      </div>
      <div className="scroll-progress" aria-hidden="true" />
      <a className="skip-link" href="#main">Skip to content</a>
      <Header />
      <main id="main">
        <Hero />
        <Curiosity />
        <Work />
        <About />
        <Toolkit />
        <Contact />
      </main>
      <Footer />
      <PortfolioMotion />
    </>
  );
}
