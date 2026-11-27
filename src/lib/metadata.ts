import type { Metadata } from "next";
import { siteData } from "@/data/portfolio";

export function getPageUrl(path: string, trailingSlash = true) {
  const base = siteData.siteUrl ?? (process.env.NEXT_PUBLIC_BASE_PATH ?? "");
  const normalized = path.replace(/\/$/, "");
  return `${base}${normalized}${trailingSlash ? "/" : ""}`;
}

export function createPageMetadata({ title, description, path }: {
  title: string;
  description: string;
  path: string;
}): Metadata {
  const url = siteData.siteUrl ? getPageUrl(path) : undefined;
  const fullTitle = `${title} | ${siteData.name}`;
  const image = getPageUrl("/abid-muslim.png", false);
  return {
    title: { absolute: fullTitle },
    description,
    alternates: url ? { canonical: url } : undefined,
    openGraph: {
      title: fullTitle,
      description,
      url,
      type: "website",
    },
    twitter: siteData.siteUrl ? {
      card: "summary_large_image",
      title: fullTitle,
      description,
      images: [image],
    } : undefined,
    metadataBase: siteData.siteUrl ? new URL(siteData.siteUrl) : undefined,
  };
}
