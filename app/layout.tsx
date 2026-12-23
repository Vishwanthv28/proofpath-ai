import type { Metadata } from "next";
import "./globals.css";

const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL ??
  (process.env.VERCEL_PROJECT_PRODUCTION_URL ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}` : "http://localhost:3000");

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: "ProofPath AI",
  description: "An explainable AI career evidence coach that maps job requirements to grounded resume proof without fabricating experience.",
  authors: [{ name: "Vishwanth Vulli", url: "mailto:vullivishwanth@gmail.com" }],
  creator: "Vishwanth Vulli",
  publisher: "Vishwanth Vulli",
  openGraph: {
    title: "ProofPath AI",
    description: "Know what your resume proves—before a recruiter decides.",
    type: "website",
    images: [{ url: "/og.webp", width: 1731, height: 909, alt: "ProofPath AI — Know what your resume proves." }],
  },
  twitter: {
    card: "summary_large_image",
    title: "ProofPath AI",
    description: "Evidence-grounded career intelligence for students.",
    images: ["/og.webp"],
  },
  icons: {
    icon: "/favicon.svg",
    shortcut: "/favicon.svg",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className="antialiased">{children}</body>
    </html>
  );
}
