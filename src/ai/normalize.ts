import type { SectionItem } from "@/types/builder";
import { createId } from "@/utils/id";

export function normalizeGeneratedSection(input: Partial<SectionItem>): SectionItem {
  return {
    id: createId(input.type ?? "hero"),
    type: input.type ?? "hero",
    name: input.name ?? "AI Generated Section",
    eyebrow: input.eyebrow ?? "AI Generated",
    heading: input.heading ?? "A premium modern website section.",
    subheading: input.subheading ?? "Refine this copy inline or with the properties panel.",
    primaryAction: input.primaryAction ?? "Start a Project",
    secondaryAction: input.secondaryAction,
    body: input.body,
    items: input.items ?? [
      { title: "Premium", text: "Editorial design with refined spacing." },
      { title: "Responsive", text: "Built for desktop, tablet, and mobile." },
      { title: "Clean", text: "Ready for modular React export." }
    ],
    style: {
      theme: input.style?.theme ?? "dark-premium",
      background: input.style?.background ?? "#0d0d0d",
      foreground: input.style?.foreground ?? "#ffffff",
      accent: input.style?.accent ?? "#c79b2c",
      radius: input.style?.radius ?? 24,
      paddingY: input.style?.paddingY ?? 96,
      paddingX: input.style?.paddingX ?? 48,
      align: input.style?.align ?? "left",
      shadow: input.style?.shadow ?? "premium",
      gradient:
        input.style?.gradient ??
        "radial-gradient(circle at top right, rgba(199,155,44,.18), transparent 36%)"
    },
    typography: {
      headingSize: input.typography?.headingSize ?? 62,
      bodySize: input.typography?.bodySize ?? 18,
      weight: input.typography?.weight ?? "semibold"
    },
    animation: input.animation ?? "fade-up"
  };
}
