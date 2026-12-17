import type { ServicePillar } from "../types";
import { seoAgency } from "./seoAgency";
import { aeoAgency } from "./aeoAgency";
import { geoAgency } from "./geoAgency";
import { aiSearchVisibility } from "./aiSearchVisibility";
import { saasSeo } from "./saasSeo";
import { localSeo } from "./localSeo";
import { technicalSeo } from "./technicalSeo";
import { b2bSeo } from "./b2bSeo";
import { internationalSeo } from "./internationalSeo";
import { ecommerceSeoAgency } from "./ecommerceSeoAgency";
import { programmaticSeoAgency } from "./programmaticSeoAgency";
import { contentStrategyAgency } from "./contentStrategyAgency";
import { digitalPrLinkBuilding } from "./digitalPrLinkBuilding";
import { schemaEntitySeo } from "./schemaEntitySeo";
import { seoAudit } from "./seoAudit";
import { aeoAudit } from "./aeoAudit";
import { geoAudit } from "./geoAudit";

export const PILLARS: ServicePillar[] = [seoAgency, aeoAgency, geoAgency, aiSearchVisibility, technicalSeo, localSeo, saasSeo, b2bSeo, internationalSeo, ecommerceSeoAgency, programmaticSeoAgency, contentStrategyAgency, digitalPrLinkBuilding, schemaEntitySeo, seoAudit, aeoAudit, geoAudit];

export const pillarBySlug = (slug: string) => PILLARS.find((p) => p.slug === slug);
