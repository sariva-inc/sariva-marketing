import "./home.css";
import "./site.css";
import { ProblemSection, SupportedTodaySection } from "./_components/home-sections";
import { LegacyAnchorRedirect } from "./_components/legacy-anchor-redirect";
import { ControlsSection, HeroSection, UseCasesSection, WorkflowSection } from "./_components/sections";
import { SitePage } from "./_components/site-shell";

export default function Home() {
  return (
    <SitePage>
      <LegacyAnchorRedirect />
      {/* 1 · Hero and the two core capabilities */}
      <HeroSection />
      {/* 2 · The problem, next to the development demo video */}
      <ProblemSection />
      {/* 3 · How it works */}
      <WorkflowSection />
      {/* 4 · Use cases (each opens its example on the product pages) */}
      <UseCasesSection />
      {/* 5 · Supported today */}
      <SupportedTodaySection />
      {/* 6 · Security and enterprise controls */}
      <ControlsSection />
    </SitePage>
  );
}
