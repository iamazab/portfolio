import { siteUrl as base } from "./metadata";
import { cases } from "@/features/work/model";
import type { MetadataRoute } from "next";
export default function sitemap(): MetadataRoute.Sitemap {
  return [
    ...cases.map(({ slug }) => ({ url: base + "/work/" + slug })),
    { url: base, changeFrequency: "monthly", priority: 1 },
    { url: `${base}/resume`, changeFrequency: "monthly", priority: 0.8 },
  ];
}
