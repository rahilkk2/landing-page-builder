import type { DesignElement, DesignElementType } from "@/types/design";
import { createId } from "@/utils/id";

const baseStyles: DesignElement["styles"] = {
  background: "#ffffff",
  color: "#111827",
  borderColor: "transparent",
  borderWidth: 0,
  borderRadius: 12,
  opacity: 1,
  blur: 0,
  shadow: "0 18px 50px rgba(15, 23, 42, 0.12)",
  fontSize: 18,
  fontFamily: "Inter",
  fontWeight: 500,
  italic: false,
  textAlign: "left",
  letterSpacing: 0,
  lineHeight: 1.2,
  padding: 16
};

const presets: Record<DesignElementType, Omit<DesignElement, "id" | "zIndex">> = {
  heading: {
    type: "heading",
    name: "Heading",
    x: 120,
    y: 120,
    width: 620,
    height: 150,
    rotation: 0,
    hidden: false,
    locked: false,
    content: "Design websites visually",
    styles: { ...baseStyles, background: "transparent", fontSize: 64, fontWeight: 800, lineHeight: 0.95 },
    animation: "fade"
  },
  text: {
    type: "text",
    name: "Text",
    x: 120,
    y: 300,
    width: 460,
    height: 96,
    rotation: 0,
    hidden: false,
    locked: false,
    content: "A polished paragraph block that you can move, resize, and edit inline.",
    styles: { ...baseStyles, background: "transparent", color: "#4b5563", fontSize: 20, fontWeight: 400, lineHeight: 1.55 },
    animation: "none"
  },
  button: {
    type: "button",
    name: "Button",
    x: 120,
    y: 430,
    width: 170,
    height: 54,
    rotation: 0,
    hidden: false,
    locked: false,
    content: "Get Started",
    styles: { ...baseStyles, background: "#2563eb", color: "#ffffff", borderRadius: 999, fontSize: 15, fontWeight: 700, textAlign: "center", padding: 14 },
    animation: "hover-lift"
  },
  image: {
    type: "image",
    name: "Image",
    x: 690,
    y: 130,
    width: 360,
    height: 300,
    rotation: 0,
    hidden: false,
    locked: false,
    content: "",
    src: "https://images.unsplash.com/photo-1497366754035-f200968a6e72?auto=format&fit=crop&w=900&q=80",
    styles: { ...baseStyles, background: "#e5e7eb", borderRadius: 24, padding: 0 },
    animation: "scale"
  },
  rectangle: {
    type: "rectangle",
    name: "Rectangle",
    x: 120,
    y: 540,
    width: 260,
    height: 140,
    rotation: 0,
    hidden: false,
    locked: false,
    content: "",
    styles: { ...baseStyles, background: "#f3f4f6", borderColor: "#e5e7eb", borderWidth: 1 },
    animation: "none"
  },
  circle: {
    type: "circle",
    name: "Circle",
    x: 430,
    y: 535,
    width: 150,
    height: 150,
    rotation: 0,
    hidden: false,
    locked: false,
    content: "",
    styles: { ...baseStyles, background: "#dbeafe", borderRadius: 999, shadow: "0 18px 45px rgba(37, 99, 235, 0.18)" },
    animation: "glow"
  },
  card: {
    type: "card",
    name: "Card",
    x: 640,
    y: 500,
    width: 320,
    height: 180,
    rotation: 0,
    hidden: false,
    locked: false,
    content: "Premium Card\nUse this for features, pricing, or testimonials.",
    styles: { ...baseStyles, background: "#ffffff", borderColor: "#e5e7eb", borderWidth: 1, borderRadius: 24, fontSize: 18 },
    animation: "fade"
  },
  navbar: {
    type: "navbar",
    name: "Navbar",
    x: 96,
    y: 40,
    width: 1008,
    height: 72,
    rotation: 0,
    hidden: false,
    locked: false,
    content: "Aurelia       Work   Services   Contact       Start",
    styles: { ...baseStyles, background: "#ffffff", borderColor: "#e5e7eb", borderWidth: 1, borderRadius: 22, fontSize: 15, fontWeight: 700 },
    animation: "slide"
  },
  hero: {
    type: "hero",
    name: "Hero Group",
    x: 90,
    y: 120,
    width: 1020,
    height: 440,
    rotation: 0,
    hidden: false,
    locked: false,
    content: "Premium agency websites\nDesign freely on a real canvas.\nBook a Project",
    styles: { ...baseStyles, background: "#0f172a", color: "#ffffff", borderRadius: 32, fontSize: 42, fontWeight: 800, padding: 44, shadow: "0 30px 80px rgba(15, 23, 42, 0.28)" },
    animation: "fade"
  },
  grid: {
    type: "grid",
    name: "Grid",
    x: 100,
    y: 610,
    width: 640,
    height: 230,
    rotation: 0,
    hidden: false,
    locked: false,
    content: "Strategy\nDesign\nLaunch",
    styles: { ...baseStyles, background: "#f8fafc", borderColor: "#e5e7eb", borderWidth: 1, borderRadius: 24, fontSize: 20, fontWeight: 700 },
    animation: "fade"
  },
  icon: {
    type: "icon",
    name: "Icon",
    x: 820,
    y: 720,
    width: 72,
    height: 72,
    rotation: 0,
    hidden: false,
    locked: false,
    content: "★",
    styles: { ...baseStyles, background: "#eff6ff", color: "#2563eb", borderRadius: 20, fontSize: 34, fontWeight: 800, textAlign: "center", padding: 14 },
    animation: "scale"
  }
};

export const elementTypes: DesignElementType[] = [
  "heading",
  "text",
  "button",
  "image",
  "rectangle",
  "circle",
  "card",
  "navbar",
  "hero",
  "grid",
  "icon"
];

export function createDesignElement(type: DesignElementType, zIndex = 1): DesignElement {
  return {
    ...structuredClone(presets[type]),
    id: createId(type),
    zIndex
  };
}

export const starterDesignElements: DesignElement[] = [
  createDesignElement("navbar", 1),
  createDesignElement("heading", 2),
  createDesignElement("text", 3),
  createDesignElement("button", 4),
  createDesignElement("image", 5)
];
