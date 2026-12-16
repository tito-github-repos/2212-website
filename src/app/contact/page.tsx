import GetInTouch from "../components/contact/get-in-touch";
import ContactHero from "../components/contact/hero";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Contact Us",
  description:
    "Questions about practice tests, worksheets or books? Get in touch with the 2212 team.",
  alternates: { canonical: "/contact" },
  openGraph: {
    title: "Contact 2212",
    description: "Get in touch with the 2212 team.",
    url: "/contact",
  },
};

export default function ContactPage() {
  return (
    <>
      <ContactHero />
      <GetInTouch />
    </>
  );
}
