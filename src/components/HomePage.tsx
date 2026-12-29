
"use client";

import { SECTIONS } from "@/lib/content";
import HomeHero from "./HomeHero";
import IntroBand from "./IntroBand";
import PortfolioGallery from "./PortfolioGallery";
import Reveal from "./Reveal";
import SplitSection from "./SplitSection";

export default function HomePage() {
  return (
    <>
      {/* Hero Slider */}
      <HomeHero />

      {/* Intro Section */}
      <Reveal slideUp>
        <IntroBand />
      </Reveal>

      {/* Main Sections */}
      {SECTIONS.slice(0, 3).map((id, i) => (
        <Reveal key={id} slideUp>
          <SplitSection id={id} index={i} />
        </Reveal>
      ))}

      {/* Portfolio Stories Gallery */}
      <Reveal slideUp>
        <PortfolioGallery />
      </Reveal>
    </>
  );
}
