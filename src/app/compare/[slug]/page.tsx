import { notFound } from "next/navigation";
import { GuidePage } from "@/components/GuidePage";
import { GUIDES, guideBySlug } from "@/content/guides";
import { pageMeta } from "@/lib/meta";

export const dynamicParams = false;
export const generateStaticParams = () => GUIDES.filter((g) => g.kind === "compare").map((g) => ({ slug: g.slug }));

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props) {
  const g = guideBySlug("compare", (await params).slug);
  return g ? pageMeta({ path: g.path, title: g.title, description: g.description }) : {};
}

export default async function Page({ params }: Props) {
  const g = guideBySlug("compare", (await params).slug);
  if (!g) notFound();
  return <GuidePage g={g} />;
}
