import type { ServicePillar } from "../types";
import { customSoftware } from "./customSoftware";
import { aiSystems } from "./aiSystems";
import { voiceAgents } from "./voiceAgents";
import { pharmaSop } from "./pharmaSop";
import { seoGeo } from "./seoGeo";

export const PILLARS: ServicePillar[] = [customSoftware, aiSystems, voiceAgents, pharmaSop, seoGeo];

export const pillarBySlug = (slug: string) => PILLARS.find((p) => p.slug === slug);
