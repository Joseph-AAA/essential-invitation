import type { ComponentType } from "react";
import type { Couple, DesignId } from "@/types";
import { WovenBorder } from "./woven-border/WovenBorder";

export interface DesignProps {
  couple: Couple;
  designName: string;
  themeName: string;
}

/** Every layout. Add a folder in src/designs/ and list it here (and in DesignId in src/types.ts). */
export const designs: Record<DesignId, { name: string; component: ComponentType<DesignProps> }> = {
  "woven-border": { name: "Woven Border", component: WovenBorder },
};
