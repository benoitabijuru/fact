
import AboutUsPage from '@/components/AboutUs'
import { Metadata } from 'next';
import React from 'react'




export const metadata: Metadata = {
  title: "About FACT Ltd | Architecture & Construction Company in Rwanda",

  description:
    "Learn about FACT Ltd, a Rwanda-based architecture and construction company evolved from Architectural Studio. Discover our expertise in architectural design, project planning, residential and commercial construction, interior design, and construction management.",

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