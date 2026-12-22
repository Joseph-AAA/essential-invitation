import type { ComponentType } from "react";
import type { Couple } from "@/types";
import { WovenBorder } from "./woven-border/WovenBorder";

export interface DesignProps {
  couple: Couple;
  designName: string;
}

/** Every layout. Add a folder in src/designs/ and list it here. */
export const designs = {
  "woven-border": { name: "Woven Border", component: WovenBorder },
} satisfies Record<string, { name: string; component: ComponentType<DesignProps> }>;

export type DesignId = keyof typeof designs;
