import type { MetadataRoute } from "next";
import { experimentalLessons } from "@/lib/experimental-lessons";
import { activePlaygroundMetadata } from "@/lib/playground-metadata";

const SITE_URL = "https://aigrounds.tsilva.eu";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: SITE_URL,
    },
    ...activePlaygroundMetadata.map((playground) => ({
      url: `${SITE_URL}/playgrounds/${playground.slug}`,
    })),
    ...experimentalLessons.map(lesson => ({
      url: `${SITE_URL}/experimental/${lesson.slug}`,
    })),
  ];
}
