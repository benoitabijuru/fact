
import Collection from "@/components/Collection";
import { getAllCategories } from "@/lib/actions/category.actions";
import {  getCachedAllProjects } from "@/lib/actions/project.actions";
import { SearchParamProps } from "@/types";
import { Suspense } from "react";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title:
    "FACT Ltd | Architecture & Construction Company in Kigali, Rwanda",

  description:
    "FACT Ltd is an architecture and construction company in Kigali, Rwanda, specializing in architectural design, building construction, affordable luxury homes, residential, commercial and social developments in Kigali and across Rwanda.",

  alternates: {
    canonical: "https://www.fact.rw/",
  },

  keywords: [
    "FACT Ltd",
    "FACT Rwanda",
    "architecture company in Rwanda",
    "construction company in Rwanda",
    "construction company in Kigali",
    "architecture company in Kigali",
    "architects in Rwanda",
    "architects in Kigali",
    "building contractors in Rwanda",
    "building contractors in Kigali",
    "house construction in Rwanda",
    "house construction in Kigali",
    "residential construction Rwanda",
    "commercial construction Rwanda",
    "architectural design Rwanda",
    "building design Kigali",
    "affordable luxury homes Rwanda",
    "real estate development Rwanda",
    "construction services Rwanda",
    "building design and construction Rwanda",
  ],

  openGraph: {
    type: "website",
    url: "https://www.fact.rw/",
    siteName: "FACT Ltd",
    title:
      "FACT Ltd | Architecture, Design & Construction in Rwanda",
    description:
      "Discover FACT Ltd, an architecture and construction company delivering architectural design, affordable luxury homes and residential, commercial and social developments across Rwanda.",
    images: [
      {
        url: "https://www.fact.rw/assets/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "FACT Ltd - Architecture and Construction Company in Rwanda",
      },
    ],
  },

  twitter: {
    card: "summary_large_image",
    title: "FACT Ltd | Architecture & Construction in Rwanda",
    description:
      "Architectural design, building construction and affordable luxury developments in Kigali and across Rwanda.",
    images: ["https://www.fact.rw/assets/og-image.jpg"],
  },
};



export default async function Home({ searchParams }: SearchParamProps) {

  const { query, category, page } = await searchParams;
  
  const searchText = (query as string) || '';
  const categoryText = (category as string) || '';
  const currentPage = parseInt((page as string) || '1', 10);

// Validate page number
  const validatedPage = Math.max(1, currentPage);
  // Parallel fetch 
  const [projects] = await Promise.all([
    getCachedAllProjects({
      query:searchText,
      category:categoryText,
      page:validatedPage,
      limit:12
    }),
    getAllCategories()
  ]);

  

  

  return (
    <div className="min-h-screen bg-black text-white">
      <div className="flex justify-end w-full pr-52  pt-5 z-10">
  
</div>
    <section
    aria-label="About FACT Ltd"
    className="max-w-7xl mx-auto px-4 pt-3 pb-2"
  >
    <p className="text-[10px] sm:text-xs leading-relaxed text-black font-normal">
      FACT Ltd is an architecture and construction company based in
      Kigali, Rwanda, specializing in the study, architectural design
      and construction of affordable luxury residential, social and
      commercial building projects across Rwanda.
    </p>
  </section>
     
      <Suspense fallback={<ProjectsLoading/>}>
      <Collection
        data={projects?.projects || []}
        emptyTitle="Projects not found"
        emptyStateSubtext="Come back later"
        totalPages={projects?.totalPages}
        currentPage={projects?.currentPage}
        hasNext={projects?.hasNext}
        hasPrev={projects?.hasPrev}
        totalCount={projects?.totalCount}

      />
    </Suspense>
    </div>
  );
}

// Loading component that matches your design
function ProjectsLoading() {
  return (
    <div className="max-w-7xl mx-auto px-4 py-11">
      <ul className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 sm:gap-8">
        {Array.from({ length: 6 }).map((_, i) => (
          <li key={i} className="animate-pulse">
            <div className="bg-white rounded-lg shadow-md overflow-hidden">
              <div className="bg-gray-200 h-48 sm:h-56 md:h-64 w-full"></div>
              <div className="p-4 sm:p-6">
                <div className="bg-gray-200 h-5 sm:h-6 rounded mb-2"></div>
                <div className="bg-gray-200 h-4 rounded w-3/4 mb-2"></div>
                <div className="bg-gray-200 h-4 rounded w-1/2 mb-3"></div>
                <div className="bg-gray-200 h-5 sm:h-6 w-20 rounded-full"></div>
              </div>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}


