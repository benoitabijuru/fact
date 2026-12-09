
import type { Metadata } from "next";
import { cache } from "react";
import { notFound } from "next/navigation";

import ProjectDetailView from "@/components/ProjectDetailsView";
import { getProjectBySlug } from "@/lib/actions/project.actions";
import { SearchParamProps } from "@/types";

// Keep this consistent with your website's canonical domain.
const SITE_URL = "https://www.fact.rw";

// Deduplicate project retrieval within the same server render.
const getProject = cache(async (slug: string) => {
  return getProjectBySlug(slug);
});

type Props = SearchParamProps;

function getAbsoluteImageUrl(
  imagePath?: string | null
): string | undefined {
  if (!imagePath?.trim()) return undefined;

  try {
    const imageUrl = new URL(imagePath, `${SITE_URL}/`);

    if (!["http:", "https:"].includes(imageUrl.protocol)) {
      return undefined;
    }

    return imageUrl.toString();
  } catch {
    return undefined;
  }
}

function createProjectDescription(
  description?: string,
  location?: string
): string {
  const cleanDescription = (description || "")
    .replace(/<[^>]*>/g, " ")
    .replace(/\s+/g, " ")
    .trim();

  const locationText = location
    ? ` Project location: ${location}, Rwanda.`
    : "";

  const combined = `${cleanDescription}${locationText}`.trim();

  if (combined.length <= 160) {
    return combined;
  }

  return `${combined.slice(0, 157).trimEnd()}...`;
}

export async function generateMetadata({
  params,
}: Props): Promise<Metadata> {
  const resolvedParams = await params;
  const project = await getProject(resolvedParams.slug);

  if (!project) {
    return {
      title: "Project Not Found | FACT Ltd",
      robots: {
        index: false,
        follow: true,
      },
    };
  }

  const projectName = project.project_name?.trim() || "Architecture Project";
  const category = project.category?.name?.trim();
  const location = project.location?.trim();

  const title = [
    projectName,
    category ? `${category} in ${location || "Rwanda"}` : location || "Rwanda",
    "FACT Ltd",
  ].join(" | ");

  const description = createProjectDescription(
    project.project_description,
    location
  );

  const canonicalUrl = `${SITE_URL}/projects/${encodeURIComponent(
    project.slug || resolvedParams.slug
  )}`;

  const imageUrl = getAbsoluteImageUrl(project.cover_image);

  // Only completed and active projects with meaningful descriptions
  // are automatically indexable. Adjust this policy if appropriate.
  const shouldIndex =
    (project.status === "completed" || project.status === "progress") &&
    Boolean(project.project_description?.trim());

  return {
    title,
    description,

    alternates: {
      canonical: canonicalUrl,
    },

    robots: {
      index: shouldIndex,
      follow: true,
      googleBot: {
        index: shouldIndex,
        follow: true,
        "max-image-preview": "large",
        "max-snippet": -1,
        "max-video-preview": -1,
      },
    },

    openGraph: {
      type: "article",
      locale: "en_RW",
      url: canonicalUrl,
      siteName: "FACT Ltd",
      title,
      description,
      images: imageUrl
        ? [
            {
              url: imageUrl,
              alt: `${projectName} - ${category || "Architecture and Construction"} project by FACT Ltd`,
            },
          ]
        : [],
    },

    twitter: {
      card: imageUrl ? "summary_large_image" : "summary",
      title,
      description,
      images: imageUrl ? [imageUrl] : [],
    },
  };
}

export default async function ProjectPage({ params }: Props) {
  const resolvedParams = await params;
  const project = await getProject(resolvedParams.slug);

  if (!project) {
    notFound();
  }

  return <ProjectDetailView project={project} />;
}
