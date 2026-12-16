import type { Metadata } from "next";
import AboutHero from "@/app/components/AboutHero";
import AboutSections from "@/app/components/AboutSections";
export const metadata: Metadata = {
  title: "About Us",
  description:
    "Empowering young minds through Mental Calisthenics. Discover 2212's mission to make quality mental math training accessible to every student.",
  alternates: { canonical: "/about" },
  openGraph: {
    title: "About Us | 2212 - Mental Calisthenics",
    url: "/about",
  },
};

export default function AboutPage() {
  return (
    <main>
      <AboutHero />
      <AboutSections />
    </main>
  );
}
