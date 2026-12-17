import { notFound } from "next/navigation";
import { GuidePage } from "@/components/SearchGuidePage";
import { comparePages, guideBySlug } from "@/content/growth-guides";
import { pageMeta } from "@/lib/meta";

export const dynamicParams = false;
export const generateStaticParams = () => comparePages.map((g) => ({ slug: g.slug }));

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props) {
  const g = guideBySlug(comparePages, (await params).slug);
  return g ? pageMeta({ path: g.path, title: g.title, description: g.description }) : {};
}

export default async function Page({ params }: Props) {
  const g = guideBySlug(comparePages, (await params).slug);
  if (!g) notFound();
  return <GuidePage g={g} />;
}
