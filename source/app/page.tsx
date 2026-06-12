import { HeroIntro } from "@/components/HeroIntro";
import { ProblemSection } from "@/components/ProblemSection";
import { CaseStudySection } from "@/components/CaseStudySection";
import { OldEraNewEra } from "@/components/OldEraNewEra";
import { BGSProductSection } from "@/components/BGSProductSection";
import { ProblemSolutionSection } from "@/components/ProblemSolutionSection";
import { ServicesGrid } from "@/components/ServicesGrid";
import { BusinessChaosSection } from "@/components/BusinessChaosSection";
import { IndustriesSection } from "@/components/IndustriesSection";
import { SavingsSection } from "@/components/SavingsSection";
import { PortalPreview } from "@/components/PortalPreview";
import { FinalCTA } from "@/components/FinalCTA";

export default function HomePage() {
  return (
    <main className="relative">
      <HeroIntro />
      <ProblemSection />
      <BusinessChaosSection />
      <OldEraNewEra />
      <BGSProductSection />
      <ProblemSolutionSection />
      <CaseStudySection />
      <IndustriesSection />
      <ServicesGrid />
      <SavingsSection />
      <PortalPreview />
      <FinalCTA />
    </main>
  );
}
