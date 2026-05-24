export type DesignElementType =
  | "text"
  | "heading"
  | "button"
  | "image"
  | "rectangle"
  | "circle"
  | "card"
  | "navbar"
  | "hero"
  | "grid"
  | "icon";

export type ResponsiveMode = "desktop" | "tablet" | "mobile";

export type DesignAnimation = "none" | "fade" | "slide" | "scale" | "hover-lift" | "glow" | "parallax";

export type DesignElement = {
  id: string;
  type: DesignElementType;
  name: string;
  x: number;
  y: number;
  width: number;
  height: number;
  rotation: number;
  zIndex: number;
  hidden: boolean;
  locked: boolean;
  content: string;
  src?: string;
  styles: {
    background: string;
    color: string;
    borderColor: string;
    borderWidth: number;
    borderRadius: number;
    opacity: number;
    blur: number;
    shadow: string;
    fontSize: number;
    fontFamily: string;
    fontWeight: number;
    italic: boolean;
    textAlign: "left" | "center" | "right";
    letterSpacing: number;
    lineHeight: number;
    padding: number;
    gradient?: string;
  };
  animation: DesignAnimation;
};

export type DesignProject = {
  id: string;
  name: string;
  updatedAt: string;
  mode: ResponsiveMode;
  canvas: {
    width: number;
    height: number;
    background: string;
    showGrid: boolean;
    snapToGrid: boolean;
  };
  elements: DesignElement[];
};
