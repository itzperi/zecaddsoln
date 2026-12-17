import type { RegionHub } from "../types";
import { unitedStates } from "./unitedStates";
import { unitedKingdom } from "./unitedKingdom";
import { europe } from "./europe";
import { uae } from "./uae";
import { india } from "./india";
import { singapore } from "./singapore";
import { malaysia } from "./malaysia";
import { australia } from "./australia";
import { sriLanka } from "./sriLanka";

/** Order matches REGIONS in site.ts. */
export const REGION_HUBS: RegionHub[] = [unitedStates, unitedKingdom, europe, uae, india, singapore, malaysia, australia, sriLanka];

export const regionBySlug = (slug: string) => REGION_HUBS.find((r) => r.slug === slug);
