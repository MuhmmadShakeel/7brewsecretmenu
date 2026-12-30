import type { MetadataRoute } from "next";
import { drinks } from "@/lib/drinks";
import { isIndexable } from "@/lib/drinks/guides";
import { absoluteSiteUrl, publicPaths } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  return [...publicPaths, ...drinks.filter(drink => isIndexable(drink.slug)).map(drink => `/drinks/${drink.slug}`)].map(path => ({ url: absoluteSiteUrl(path) }));
}
