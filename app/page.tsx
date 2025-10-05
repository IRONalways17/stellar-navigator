import { Suspense } from "react";
import { HeroSection } from "@/components/sections/HeroSection";
import { MissionOverview } from "@/components/sections/MissionOverview";
import { ChallengeToggle } from "@/components/sections/ChallengeToggle";
import { DataIntegration } from "@/components/sections/DataIntegration";
import { TechOrbit } from "@/components/sections/TechOrbit";
import { DemoSection } from "@/components/sections/DemoSection";
import { TeamSection } from "@/components/sections/TeamSection";
import { ImpactSection } from "@/components/sections/ImpactSection";
import { DashboardSection } from "@/components/sections/DashboardSection";
import { FooterSection } from "@/components/sections/FooterSection";
import { fetchApodImage, fetchDonkiSummary } from "@/lib/nasa";

async function loadNasaData() {
  const today = new Date();
  const startDate = new Date(today.getTime() - 1000 * 60 * 60 * 24 * 7);

  const [apod, summary] = await Promise.all([
    fetchApodImage(),
    fetchDonkiSummary(startDate.toISOString().split("T")[0], today.toISOString().split("T")[0])
  ]);

  return { apod, summary };
}

export default async function HomePage() {
  const nasaData = await loadNasaData().catch((error) => {
    console.error("NASA API fallback", error);
    return null;
  });

  return (
    <main className="relative z-10 flex w-full flex-col gap-32 pb-32">
      <HeroSection apod={nasaData?.apod ?? null} />
      <MissionOverview />
      <ChallengeToggle />
      <DataIntegration />
      <TechOrbit />
      <Suspense fallback={null}>
        <DashboardSection summary={nasaData?.summary ?? null} />
      </Suspense>
      <DemoSection />
      <TeamSection />
      <ImpactSection />
      <FooterSection apod={nasaData?.apod ?? null} />
    </main>
  );
}
