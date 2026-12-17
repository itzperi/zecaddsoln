import type { ComparisonGuide } from "../types";
import { part11VsAnnex11 } from "./part11VsAnnex11";
import { cloudVsOnPrem } from "./cloudVsOnPrem";
import { seoVsAeoVsGeo } from "./seoVsAeoVsGeo";
import { voiceCustomVsSaas } from "./voiceCustomVsSaas";
import { sopChecklist } from "./sopChecklist";

export const GUIDES: ComparisonGuide[] = [part11VsAnnex11, cloudVsOnPrem, seoVsAeoVsGeo, voiceCustomVsSaas, sopChecklist];

export const guideBySlug = (kind: ComparisonGuide["kind"], slug: string) => GUIDES.find((g) => g.kind === kind && g.slug === slug);
