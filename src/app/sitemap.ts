import type { MetadataRoute } from "next";
import { BUILT_ROUTES, SITE, abs } from "@/content/site";

export const dynamic = "force-static";

/** Only routes that exist in this build; lastModified changes only with real prose changes. */
export default function sitemap(): MetadataRoute.Sitemap {
  return BUILT_ROUTES.map((path) => ({ url: abs(path), lastModified: SITE.dateModified }));
}
