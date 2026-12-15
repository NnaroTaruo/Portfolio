import { About, Contact, Curiosity, Footer, Header, Hero, Work } from "@/components/Portfolio";
import { PortfolioMotion } from "@/components/PortfolioMotion";
import { Toolkit } from "@/components/Toolkit";
import { Rhythm, Shoreline, Tides, Vinyl } from "@/components/Island";
import { WaveMotion } from "@/components/WaveControl";

export default function Home() {
  return (
    <>
      <div className="portfolio-intro" aria-hidden="true">
        <div className="intro-mark"><Vinyl /><p>Ronan Antoque</p><Rhythm /></div>
        <Tides />
      </div>
      <div className="scroll-progress" aria-hidden="true" />
      <a className="skip-link" href="#main">Skip to content</a>
      <Header />
      <WaveMotion>
        <main id="main">
          <Hero />
          <Shoreline />
          <Curiosity />
          <Work />
          <About />
          <Toolkit />
          <Contact />
        </main>
        <Footer />
      </WaveMotion>
      <PortfolioMotion />
    </>
  );
}
