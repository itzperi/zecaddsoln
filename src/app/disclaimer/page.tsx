import { TrustPage } from "@/components/TrustPage";
import { TRUST_PAGES } from "@/content/growth-trust";
import { pageMeta } from "@/lib/meta";

const page = TRUST_PAGES.find((p) => p.slug === "disclaimer")!;
export const metadata = pageMeta({ path: page.path, title: page.title, description: page.description });

export default function Page() {
  return <TrustPage page={page} />;
}
