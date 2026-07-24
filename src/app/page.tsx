import Hero from "@/components/home/Hero";
import TrustBand from "@/components/home/TrustBand";
import Services from "@/components/home/Services";
import FsaBand from "@/components/home/FsaBand";
import FirstVisit from "@/components/home/FirstVisit";
import Reviews from "@/components/home/Reviews";
import Memberships from "@/components/home/Memberships";
import PlanVisit from "@/components/home/PlanVisit";
import FAQ from "@/components/home/FAQ";
import FinalCTA from "@/components/home/FinalCTA";

export default function Home() {
  return (
    <>
      <Hero />
      <TrustBand />
      <Services />
      <FsaBand />
      <FirstVisit />
      <Reviews />
      <Memberships />
      <PlanVisit />
      <FAQ />
      <FinalCTA />
    </>
  );
}
