import { route } from "@/data/timeline";
import type { Frame } from "./stage";

// Where along the route the page currently is: 0 = Dang ... 4 = Chemnitz, fractional while travelling.
// The timeline writes `v` while it scrolls; the hero and finish pin it to the ends.
export const jt = { v: 0 };
export const tOf = (f: Frame) => (f.meta.kind === "hero" ? 0 : f.meta.kind === "finish" ? route.length - 1 : jt.v);
