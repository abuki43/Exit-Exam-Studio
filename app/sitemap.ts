import type { MetadataRoute } from "next";

import { readManifest } from "@/lib/data/generated";
import { siteConfig } from "@/lib/seo/site";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const manifest = await readManifest();
  const baseUrl = siteConfig.url;
  const lastModified = manifest ? new Date(manifest.generatedAt) : new Date();

  const examEntries = (manifest?.exams ?? []).map((exam) => ({
    url: `${baseUrl}/exam/${exam.examId}/study`,
    lastModified,
  }));

  const departmentEntries = (manifest?.departments ?? []).map((dept) => ({
    url: `${baseUrl}/departments/${dept.slug}`,
    lastModified,
  }));

  const staticRoutes = [
    "",
    "/departments",
    "/about",
    "/contact",
    "/privacy-policy",
    "/terms",
    "/disclaimer",
  ].map((route) => ({
    url: `${baseUrl}${route}`,
    lastModified,
  }));

  return [
    ...staticRoutes,
    ...departmentEntries,
    ...examEntries,
  ];
}
