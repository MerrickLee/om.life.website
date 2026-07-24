import type { Metadata } from "next";
import { Jost, Mulish } from "next/font/google";
import "./globals.css";

const jost = Jost({
  subsets: ["latin"],
  variable: "--font-jost",
});

const mulish = Mulish({
  subsets: ["latin"],
  variable: "--font-mulish",
});

export const metadata: Metadata = {
  title: "Wellness & Recovery Spa in Jersey City, NJ | om.life",
  description: "om.life is Jersey City's modern recovery spa. Float therapy, infrared sauna, cold plunge, massage and breathwork designed to reset your nervous system. FSA/HSA accepted. Book today.",
};

import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${jost.variable} ${mulish.variable}`}>
      <head>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "HealthAndBeautyBusiness",
          "name": "om.life Wellness",
          "url": "https://www.om.life",
          "telephone": "+12013338116",
          "priceRange": "$$",
          "address": {
            "@type": "PostalAddress",
            "streetAddress": "18 Park View Avenue, Suite 2A",
            "addressLocality": "Jersey City",
            "addressRegion": "NJ",
            "postalCode": "07302",
            "addressCountry": "US"
          },
          "geo": { "@type": "GeoCoordinates", "latitude": 40.7178, "longitude": -74.0431 },
          "openingHoursSpecification": [
            { "@type": "OpeningHoursSpecification", "dayOfWeek": ["Monday","Wednesday","Thursday","Friday"], "opens": "10:30", "closes": "19:30" },
            { "@type": "OpeningHoursSpecification", "dayOfWeek": ["Saturday","Sunday"], "opens": "09:30", "closes": "18:30" }
          ],
          "sameAs": [
            "https://www.instagram.com/omlifewellness/",
            "https://www.facebook.com/omlifewellness",
            "https://www.yelp.com/biz/om-life-wellness-spa-jersey-city"
          ]
        }) }} />
      </head>
      <body>
        <Navbar />
        {children}
        <Footer />
      </body>
    </html>
  );
}
