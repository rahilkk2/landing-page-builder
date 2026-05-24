export type SectionType =
  | "navbar"
  | "hero"
  | "about"
  | "services"
  | "portfolio"
  | "testimonials"
  | "pricing"
  | "cta"
  | "contact"
  | "footer";

export type DeviceMode = "desktop" | "tablet" | "mobile";

export type AnimationPreset =
  | "fade-up"
  | "fade-left"
  | "fade-right"
  | "scale-in"
  | "parallax"
  | "hover-lift"
  | "glow-hover"
  | "smooth-reveal";

export type ThemeName =
  | "dark-premium"
  | "luxury-cream"
  | "modern-saas"
  | "minimal-monochrome";

export type SectionItem = {
  id: string;
  type: SectionType;
  name: string;
  eyebrow?: string;
  heading: string;
  subheading?: string;
  body?: string;
  primaryAction?: string;
  secondaryAction?: string;
  image?: string;
  items?: Array<{
    title: string;
    text: string;
    meta?: string;
    price?: string;
  }>;
  style: {
    theme: ThemeName;
    background: string;
    foreground: string;
    accent: string;
    radius: number;
    paddingY: number;
    paddingX: number;
    align: "left" | "center" | "right";
    shadow: "none" | "soft" | "premium" | "glow";
    gradient?: string;
  };
  typography: {
    headingSize: number;
    bodySize: number;
    weight: "regular" | "medium" | "semibold" | "bold";
  };
  animation: AnimationPreset;
};

export type BuilderProject = {
  id: string;
  name: string;
  updatedAt: string;
  theme: ThemeName;
  sections: SectionItem[];
};

export type ThemeConfig = {
  name: ThemeName;
  label: string;
  colors: {
    background: string;
    surface: string;
    text: string;
    muted: string;
    accent: string;
    border: string;
  };
  button: string;
  fontPair: string;
};
