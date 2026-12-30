import { cases } from "./model";

export function studyFor(slug: string) {
  const index = cases.findIndex((project) => project.slug === slug);
  if (index < 0) return null;
  const project = cases[index];
  const next = cases[(index + 1) % cases.length];
  return {
    project,
    next,
    url: "/work/" + slug,
    title: project.title + " | Mohamed Azab",
  };
}
