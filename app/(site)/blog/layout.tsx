import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Insights",
  description:
    "Practical hiring advice for small businesses, plus health & safety and construction insight from Neura Recruitment Consultancy.",
};

export default function BlogLayout({ children }: { children: React.ReactNode }) {
  return children;
}
