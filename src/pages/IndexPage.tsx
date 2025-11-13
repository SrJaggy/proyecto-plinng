import BenefitsSection from "../components/BenefitsSection";
import StatisticsSection from "../components/StatisticsSection";
import HeroBanner from "../components/HeroBanner";
import TopReviews from "../components/TopReviews";
import ClientReiviewSection from "../components/ClientReiviewSection";
import AgentsSection from "../components/AgentsSection";

export default function IndexPage() {
  return (
    <>
      <HeroBanner />
      <div className="px-5 max-w-[1360px] mx-auto">
        <TopReviews />
        <BenefitsSection />
        <StatisticsSection />
        <ClientReiviewSection />
        <AgentsSection />
      </div>
      
    </>
  );
}
