import type { Metadata, Viewport } from "next";
import { siteUrl } from "@/lib/site";
import "./globals.css";

export const metadata: Metadata = {
  applicationName: "Thuto Maoeng Portfolio",
  title: "Thuto Maoeng | AI Engineer & IT Professional",
  description: "Thuto Maoeng is an AI Engineer and IT professional working across RAG applications, Python APIs, software development, and system integration.",
  metadataBase: siteUrl,
  alternates: { canonical: "/" },
  openGraph: { siteName: "Thuto Maoeng", title: "Thuto Maoeng | AI Engineer", description: "Building thoughtful AI applications and dependable software.", type: "website", url: "/", images: [{ url: "/opengraph-image", width: 1200, height: 630, alt: "Thuto Maoeng — AI Engineer and IT Professional" }] },
  twitter: { card: "summary_large_image", title: "Thuto Maoeng | AI Engineer", description: "Building thoughtful AI applications and dependable software.", images: ["/opengraph-image"] },
};
export const viewport: Viewport = { themeColor: "#f5f3ee", colorScheme: "light dark" };

const structuredData = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: "Thuto Maoeng",
  jobTitle: "AI Engineer",
  description: "IT graduate working across AI engineering, software development, and IT.",
  email: "mailto:maoengthuto@gmail.com",
  telephone: "+27621038075",
  url: siteUrl.toString(),
  alumniOf: { "@type": "CollegeOrUniversity", name: "Central University of Technology" },
  sameAs: ["https://www.linkedin.com/in/thuto-maoeng-10354531a", "https://github.com/maoengt"],
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en" data-theme="light"><body><script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData).replace(/</g, "\\u003c") }} />{children}</body></html>;
}
