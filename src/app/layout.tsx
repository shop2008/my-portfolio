import type { Metadata } from "next";
import { Orbitron, Space_Mono } from "next/font/google";
import "./globals.css";
import StructuredData from "../components/StructuredData";
import { Analytics } from "@vercel/analytics/react";
import Script from "next/script";

const orbitron = Orbitron({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-orbitron",
});

const spaceMono = Space_Mono({
  weight: ["400", "700"],
  subsets: ["latin"],
  display: "swap",
  variable: "--font-space-mono",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://gigitech.ca"),
  title: "GiGiTech | Gigi Wang – Full-Stack & Mobile Developer",
  alternates: {
    canonical: "https://gigitech.ca",
  },
  icons: {
    icon: "/logo.svg",
  },
  description:
    "Explore Gigi Wang’s web and mobile projects, from Android apps to AI-powered movie recommendations, and her work with AI-assisted development tools.",
  keywords:
    "GiGiTech, Gigi Wang, Gigi Developer, GigiWang, GigiWang Developer, Full Stack Developer, Mobile Developer, Web Developer, React, Next.js, Flutter, Android, iOS, AI-assisted development, OpenAI Codex, Gemini API",
  authors: [{ name: "Gigi Wang", url: "https://gigitech.ca" }],
  creator: "Gigi Wang",
  openGraph: {
    title: "GiGiTech | Gigi Wang – Full-Stack & Mobile Developer",
    description:
      "Explore Gigi Wang’s web and mobile projects, from Android apps to AI-powered movie recommendations, and her work with AI-assisted development tools.",
    type: "website",
    url: "https://gigitech.ca",
    siteName: "GiGiTech",
    locale: "en_US",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "GiGiTech - Gigi Wang's Developer Portfolio",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    site: "@gigitech",
    creator: "@gigitech",
    title: "GiGiTech | Gigi Wang – Full-Stack & Mobile Developer",
    description:
      "Explore Gigi Wang’s web and mobile projects, from Android apps to AI-powered movie recommendations, and her work with AI-assisted development tools.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${orbitron.variable} ${spaceMono.variable}`}>
      <head>
        <StructuredData />
        {/* Google tag (gtag.js) */}
        <Script
          id="google-analytics"
          strategy="afterInteractive"
          src="https://www.googletagmanager.com/gtag/js?id=G-8LZ9MEJ5LV"
        />
        <Script id="google-analytics-init" strategy="afterInteractive">
          {`
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            gtag('js', new Date());
            gtag('config', 'G-8LZ9MEJ5LV');
          `}
        </Script>
        <Script
          id="microsoft-clarity"
          strategy="afterInteractive"
          dangerouslySetInnerHTML={{
            __html: `
              (function(c,l,a,r,i,t,y){
                  if(c[a])return;
                  c[a]=c[a]||function(){(c[a].q=c[a].q||[]).push(arguments)};
                  t=l.createElement(r);t.async=1;t.src="https://www.clarity.ms/tag/"+i+"?ref=bwt";
                  y=l.getElementsByTagName(r)[0];y.parentNode.insertBefore(t,y);
              })(window, document, "clarity", "script", "otuifs0ewo");
            `,
          }}
        />
      </head>
      <body className="font-mono">
        {children}
        <Analytics />
      </body>
    </html>
  );
}
