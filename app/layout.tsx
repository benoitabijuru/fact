import type { Metadata } from "next";
import "./globals.css";
import TopBar from "@/components/TopBar";
import Footer from "@/components/Footer";
import {
  ClerkProvider,
} from '@clerk/nextjs'
import { Analytics } from '@vercel/analytics/next';
import Script from 'next/script';

export const metadata: Metadata = {
  metadataBase: new URL("https://www.fact.rw"),

  title: {
    default: "FACT Ltd",
    template: "%s | FACT Ltd Rwanda",
  },

  robots: {
    index: true,
    follow: true,
  },
};

// JSON-LD Structured Data

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "GeneralContractor",
  "@id": "https://www.fact.rw/#business",

  "name": "FACT Ltd",
  "alternateName": "Fact Architecture and Construction",
  "url": "https://www.fact.rw/",

  "description":
    "FACT Ltd is a Rwanda-based architecture and construction company headquartered in Kigali. The company studies, designs and constructs affordable luxury residential, social and commercial building projects, combining architectural innovation, functional design and quality construction.",

  "logo": {
    "@type": "ImageObject",
    "url": "https://www.fact.rw/assets/logo.jpg"
  },

  "telephone": "+250781885103",
  "email": "factcustom1@gmail.com",

  "address": {
    "@type": "PostalAddress",
    "streetAddress": "KK 579 Main Street",
    "addressLocality": "Kigali",
    "addressRegion": "Kigali",
    "addressCountry": "RW"
  },

  "geo": {
    "@type": "GeoCoordinates",
    "latitude": -1.9536,
    "longitude": 30.0605
  },

  "openingHoursSpecification": [
    {
      "@type": "OpeningHoursSpecification",
      "dayOfWeek": [
        "Monday",
        "Tuesday",
        "Wednesday",
        "Thursday",
        "Friday",
        "Saturday"
      ],
      "opens": "08:00",
      "closes": "17:00"
    }
  ],

  "areaServed": [
    {
      "@type": "City",
      "name": "Kigali"
    },
    {
      "@type": "City",
      "name": "Musanze"
    },
    {
      "@type": "Country",
      "name": "Rwanda"
    }
  ],

  "knowsAbout": [
    "Architecture",
    "Architectural Design",
    "Building Construction",
    "Residential Architecture",
    "Commercial Architecture",
    "Social Infrastructure",
    "Sustainable Architecture",
    "Construction Planning",
    "Construction Management",
    "Building Design"
  ],

  "hasOfferCatalog": {
    "@type": "OfferCatalog",
    "name": "FACT Ltd Architecture and Construction Services",
    "itemListElement": [
      {
        "@type": "Offer",
        "itemOffered": {
          "@type": "Service",
          "name": "Project Studies and Planning",
          "description": "Study, assessment and planning of residential, social and commercial building projects."
        }
      },
      {
        "@type": "Offer",
        "itemOffered": {
          "@type": "Service",
          "name": "Architectural Design",
          "description": "Architectural planning and design for residential, social and commercial buildings."
        }
      },
      {
        "@type": "Offer",
        "itemOffered": {
          "@type": "Service",
          "name": "Building Construction",
          "description": "Construction of residential, social and commercial building projects."
        }
      }
    ]
  },

  "sameAs": [
    "https://www.facebook.com/profile.php?id=100091942292303",
    "https://www.instagram.com/factltd/",
    "https://www.linkedin.com/in/fact-ltd-09a569272/",
    "https://x.com/factcustom",
    "https://www.youtube.com/@FACTLTD-v6x/videos"
  ]
};


export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <ClerkProvider>
      <html lang="en">
        <head>
          {/* JSON-LD Structured Data */}
          <Script
            id="json-ld"
            type="application/ld+json"
            dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
            strategy="beforeInteractive"
          />
          
          {/* Favicon and app icons */}
          <link rel="icon" href="/favicon.ico" sizes="any" />
          <link rel="icon" href="/icon.svg" type="image/svg+xml" />
          <link rel="apple-touch-icon" href="/apple-touch-icon.png" />
          <link rel="manifest" href="/manifest.json" />
          
          {/* Theme color for mobile browsers */}
          <meta name="theme-color" content="#000000" />
          
          {/* Geo tags for local SEO */}
          <meta name="geo.region" content="RW-01" />
          <meta name="geo.placename" content="Kigali" />
          <meta name="geo.position" content="-1.9536;30.0605" />
          <meta name="ICBM" content="-1.9536, 30.0605" />
        </head>
        <body
          className="antialiased flex flex-col font-sf-pro"
          style={{
            fontFamily: '-apple-system, BlinkMacSystemFont, "SF Pro Display", "SF Pro Text", system-ui, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif'
          }}
        >
          {/* Skip to main content for accessibility */}
          <a href="#main-content" className="sr-only focus:not-sr-only focus:absolute focus:z-50 focus:p-4 focus:bg-white">
            Skip to main content
          </a>
          
          {/* Fixed TopBar */}
          <TopBar />
          
          {/* Main content area that grows to fill available space */}
          <main id="main-content" className="flex-1 overflow-auto">
            {children}
            <Analytics />
          </main>
          
          {/* Footer always at bottom */}
          <Footer />
        </body>
      </html>
    </ClerkProvider>
  );
}