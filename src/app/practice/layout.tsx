import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Practice Login",
  description:
    "Sign in with Google to take timed or own-pace mental maths tests and track your scores.",
  alternates: { canonical: "/practice" },
  openGraph: {
    title: "Practice Login | 2212",
    description: "Sign in to take mental maths tests and track your scores.",
    url: "/practice",
  },
};

export default function PracticeLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}