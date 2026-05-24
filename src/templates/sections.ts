import { createId } from "@/utils/id";
import type { SectionItem, SectionType, ThemeName } from "@/types/builder";

const baseStyle = {
  theme: "dark-premium" as ThemeName,
  background: "#0d0d0d",
  foreground: "#ffffff",
  accent: "#c79b2c",
  radius: 24,
  paddingY: 96,
  paddingX: 48,
  align: "left" as const,
  shadow: "premium" as const,
  gradient: "radial-gradient(circle at top right, rgba(199,155,44,.18), transparent 36%)"
};

const baseTypography = {
  headingSize: 64,
  bodySize: 18,
  weight: "semibold" as const
};

export const categories: SectionType[] = [
  "navbar",
  "hero",
  "about",
  "services",
  "portfolio",
  "testimonials",
  "pricing",
  "cta",
  "contact",
  "footer"
];

export const sectionTemplates: Record<SectionType, Omit<SectionItem, "id">[]> = {
  navbar: [
    {
      type: "navbar",
      name: "Editorial Navbar",
      eyebrow: "Studio",
      heading: "Aurelia",
      subheading: "Work, Services, Journal, Contact",
      primaryAction: "Start a Project",
      style: { ...baseStyle, paddingY: 22, radius: 0, shadow: "none" },
      typography: { ...baseTypography, headingSize: 28, bodySize: 14 },
      animation: "smooth-reveal"
    }
  ],
  hero: [
    {
      type: "hero",
      name: "Cinematic Agency Hero",
      eyebrow: "Premium Digital Studio",
      heading: "We build cinematic brands for ambitious companies.",
      subheading:
        "Strategy, identity, and high-converting websites crafted with editorial precision and modern motion.",
      primaryAction: "Book Discovery",
      secondaryAction: "View Work",
      items: [
        { title: "48", text: "Premium launches" },
        { title: "3.8x", text: "Average conversion lift" },
        { title: "12", text: "Industry awards" }
      ],
      style: baseStyle,
      typography: baseTypography,
      animation: "fade-up"
    },
    {
      type: "hero",
      name: "Luxury Split Hero",
      eyebrow: "Brand Systems",
      heading: "Quiet luxury for digital-first brands.",
      subheading:
        "A composed hero with premium whitespace, layered proof points, and a polished CTA stack.",
      primaryAction: "Explore Studio",
      secondaryAction: "See Capabilities",
      style: { ...baseStyle, align: "center", gradient: "linear-gradient(135deg, #0d0d0d, #191919)" },
      typography: { ...baseTypography, headingSize: 72 },
      animation: "scale-in"
    }
  ],
  about: [
    {
      type: "about",
      name: "Manifesto About",
      eyebrow: "About",
      heading: "Design systems with taste, speed, and commercial clarity.",
      body:
        "We partner with founders and marketing teams to shape brands that feel expensive, perform beautifully, and scale cleanly.",
      items: [
        { title: "Positioning", text: "Sharp narrative and market direction." },
        { title: "Visual Systems", text: "Premium identity, UI kits, and web language." },
        { title: "Launch", text: "Production React sites ready for growth." }
      ],
      style: { ...baseStyle, background: "#111111" },
      typography: { ...baseTypography, headingSize: 48 },
      animation: "fade-left"
    }
  ],
  services: [
    {
      type: "services",
      name: "Premium Service Grid",
      eyebrow: "Services",
      heading: "Everything needed to turn attention into trust.",
      subheading: "A focused stack for premium agency websites and brand-led conversion.",
      items: [
        { title: "Brand Strategy", text: "Positioning, offers, messaging, and launch narrative." },
        { title: "Web Experience", text: "Responsive interfaces with art direction and motion." },
        { title: "Conversion Systems", text: "Landing pages, funnels, analytics, and iteration." },
        { title: "React Delivery", text: "Clean modular components ready for production." }
      ],
      style: baseStyle,
      typography: { ...baseTypography, headingSize: 52 },
      animation: "fade-up"
    }
  ],
  portfolio: [
    {
      type: "portfolio",
      name: "Case Study Wall",
      eyebrow: "Portfolio",
      heading: "Selected launches with measurable momentum.",
      items: [
        { title: "Northline", text: "Luxury commerce redesign", meta: "+42% CVR" },
        { title: "Vanta Studio", text: "AI product launch system", meta: "Seed to Series A" },
        { title: "Maison", text: "Editorial brand platform", meta: "Awwwards HM" }
      ],
      style: baseStyle,
      typography: { ...baseTypography, headingSize: 50 },
      animation: "smooth-reveal"
    }
  ],
  testimonials: [
    {
      type: "testimonials",
      name: "Founder Testimonials",
      eyebrow: "Proof",
      heading: "Trusted by teams that care about taste and revenue.",
      items: [
        {
          title: "Maya Chen",
          text: "The site finally feels like the company we are building. Premium, fast, and unmistakably ours.",
          meta: "Founder, Northline"
        },
        {
          title: "Elliot Rao",
          text: "They turned a complex offer into a beautiful web experience that sells without shouting.",
          meta: "CEO, Vanta Studio"
        }
      ],
      style: baseStyle,
      typography: { ...baseTypography, headingSize: 46 },
      animation: "fade-right"
    }
  ],
  pricing: [
    {
      type: "pricing",
      name: "Agency Pricing",
      eyebrow: "Investment",
      heading: "Premium packages for focused launches.",
      items: [
        { title: "Launch", price: "$8k", text: "Landing page, art direction, React export." },
        { title: "Scale", price: "$18k", text: "Brand system, full website, conversion suite." },
        { title: "Partner", price: "Custom", text: "Ongoing creative direction and growth builds." }
      ],
      style: baseStyle,
      typography: { ...baseTypography, headingSize: 48 },
      animation: "fade-up"
    }
  ],
  cta: [
    {
      type: "cta",
      name: "Luxury CTA",
      eyebrow: "Next",
      heading: "Ready to make your brand feel inevitable?",
      subheading: "Bring the ambition. We will shape the web experience.",
      primaryAction: "Start a Project",
      style: { ...baseStyle, align: "center", shadow: "glow" },
      typography: { ...baseTypography, headingSize: 54 },
      animation: "scale-in"
    }
  ],
  contact: [
    {
      type: "contact",
      name: "Contact Panel",
      eyebrow: "Contact",
      heading: "Tell us what you are building.",
      subheading: "hello@aurelia.studio",
      body: "Share the launch goal, timeline, and the kind of market impression you want to create.",
      primaryAction: "Compose Email",
      style: baseStyle,
      typography: { ...baseTypography, headingSize: 46 },
      animation: "fade-up"
    }
  ],
  footer: [
    {
      type: "footer",
      name: "Minimal Footer",
      eyebrow: "Aurelia",
      heading: "Premium websites for modern agencies.",
      subheading: "Work / Services / Contact / Privacy",
      style: { ...baseStyle, paddingY: 42, shadow: "none", radius: 0 },
      typography: { ...baseTypography, headingSize: 28, bodySize: 14 },
      animation: "smooth-reveal"
    }
  ]
};

export function createSection(type: SectionType, templateIndex = 0): SectionItem {
  const template = sectionTemplates[type][templateIndex] ?? sectionTemplates[type][0];
  return {
    ...structuredClone(template),
    id: createId(type)
  };
}

export const starterSections: SectionItem[] = [
  createSection("navbar"),
  createSection("hero"),
  createSection("services"),
  createSection("portfolio"),
  createSection("cta"),
  createSection("footer")
];
