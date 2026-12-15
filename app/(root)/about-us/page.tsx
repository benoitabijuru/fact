
import AboutUsPage from '@/components/AboutUs'
import { Metadata } from 'next';
import React from 'react'




export const metadata: Metadata = {
  title: "About FACT Ltd | Architecture & Construction Company in Rwanda",

  description:
    "Learn about FACT Ltd, a Rwanda-based architecture and construction company evolved from Architectural Studio. Discover our expertise in architectural design, project planning, residential and commercial construction, interior design, building engineering, and construction management in Kigali and across Rwanda.",

  keywords: [
    "FACT Ltd",
    "FACT Rwanda",
    "About FACT Ltd",
    "FACT Ltd Kigali",
    "FACT Ltd Rwanda",
    "architecture company in Rwanda",
    "construction company in Rwanda",
    "architecture company in Kigali",
    "construction company in Kigali",
    "architectural firms in Rwanda",
    "architectural firms in Kigali",
    "architects in Rwanda",
    "architects in Kigali",
    "building contractors in Rwanda",
    "building contractors in Kigali",
    "architectural design Rwanda",
    "architectural design Kigali",
    "building design Rwanda",
    "building engineering Rwanda",
    "residential construction Rwanda",
    "commercial construction Rwanda",
    "residential architecture Rwanda",
    "commercial architecture Rwanda",
    "interior design Rwanda",
    "interior design Kigali",
    "construction management Rwanda",
    "construction project management Rwanda",
    "project planning and development Rwanda",
    "property development Rwanda",
    "real estate development Rwanda",
    "affordable luxury construction Rwanda",
    "luxury home construction Rwanda",
    "building design and construction Rwanda",
    "architecture and engineering services Rwanda",
    "professional construction services Rwanda",
    "sustainable architecture Rwanda",
    "modern architecture Rwanda",
    "construction and architectural services East Africa",
  ],

  alternates: {
    canonical: "https://www.fact.rw/about-us",
  },

  openGraph: {
    type: "website",
    locale: "en_RW",
    url: "https://www.fact.rw/about-us",
    siteName: "FACT Ltd",
    title: "About FACT Ltd | Architecture & Construction in Rwanda",
    description:
      "Discover FACT Ltd's history, expertise, and approach to architectural design, construction, interior design, and project management across Rwanda and internationally.",
    images: [
      {
        url: "https://www.fact.rw/assets/photo5.jpg",
        width: 1200,
        height: 630,
        alt: "Architecture and construction projects by FACT Ltd",
      },
    ],
  },

  twitter: {
    card: "summary_large_image",
    title: "About FACT Ltd | Architecture & Construction in Rwanda",
    description:
      "Discover FACT Ltd's history, architectural expertise, construction services, and commitment to delivering projects across Rwanda and internationally.",
    images: ["https://www.fact.rw/assets/photo5.jpg"],
  },

  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
};

const page = () => {
  
  return (
    <>
        <AboutUsPage/>
    </>
  )
}

export default page