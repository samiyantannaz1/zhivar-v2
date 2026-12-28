
"use client";

import { SECTIONS } from "@/lib/content";
import HomeHero from "./HomeHero";
import IntroBand from "./IntroBand";
import PortfolioGallery from "./PortfolioGallery";
import SplitSection from "./SplitSection";

export default function HomePage() {
  return (
    <>
      {/* Hero Slider */}
      <HomeHero />

      {/* Intro Section */}
      <IntroBand />

      {/* Main Sections */}
      {SECTIONS.slice(0, 3).map((id, i) => (
        <SplitSection
          key={id}
          id={id}
          index={i}
        />
      ))}

      {/* Portfolio Stories Gallery */}
      <PortfolioGallery />
    </>
  );
}
