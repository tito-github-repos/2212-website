import type { Metadata } from "next";
import AppDownloadSection from "./components/home/appdownloadsection";
import CompetitionsSection from "./components/home/competitionssection";
import DailyPracticeSection from "./components/home/dailypracticesection";
import HeroSection from "./components/home/herosection";
import PremiumResourcesSection from "./components/home/Premiumresourcessection";
import PromoPopup from "./components/home/PromoPopup";
import RegisterSection from "./components/home/registerform";

export const metadata: Metadata = {
  title: "2212 | Expands Attention Span",
  description:
    "Practise mental maths daily, download premium worksheets and join competitions. Mental calisthenics for a sharper mind and stronger memory.",
  alternates: { canonical: "/" },
  openGraph: {
    title: "2212 | Expands Attention Span",
    description:
      "Practise mental maths daily, download premium worksheets and join competitions.",
    url: "/",
  },
};

export default function Home() {
  return (
    <>
      <PromoPopup />
      <HeroSection />
      <AppDownloadSection />
      <PremiumResourcesSection />
      <CompetitionsSection />
      {/* <DailyPracticeSection /> */}
      <RegisterSection />
    </>
  );
}
