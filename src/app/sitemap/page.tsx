import { SitemapPage, SITEMAP_META } from "@/components/TrustPage";
import { pageMeta } from "@/lib/meta";

export const metadata = pageMeta(SITEMAP_META);

export default function Page() {
  return <SitemapPage />;
}
