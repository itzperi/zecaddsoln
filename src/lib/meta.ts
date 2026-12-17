import type { Metadata } from "next";
import { GROWTH_LIVE, SITE } from "@/content/site";
import { SEARCH_ROUTES } from "@/content/search-site";

const image = { url: SITE.ogImage.path, width: SITE.ogImage.width, height: SITE.ogImage.height, alt: SITE.ogImage.alt };

/** Per-page metadata: own title (absolute, no template), description, self-canonical, Open Graph, Twitter. */
const DARK = new Set(SEARCH_ROUTES);

export function pageMeta({ path, title, description }: { path: string; title: string; description: string }): Metadata {
  return {
    title: { absolute: title },
    description,
    alternates: { canonical: path },
    ...(!GROWTH_LIVE && DARK.has(path) ? { robots: { index: false, follow: false } } : {}),
    openGraph: { type: "website", url: path, siteName: "Zecadd Solutions", locale: "en_US", title, description, images: [image] },
    twitter: { card: "summary_large_image", title, description, images: [image] },
  };
}
