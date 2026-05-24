"use client";

import { motion } from "framer-motion";
import type { DesignElement } from "@/types/design";
import { cn } from "@/utils/cn";

type Props = {
  element: DesignElement;
  selected?: boolean;
  preview?: boolean;
  onContentChange?: (content: string) => void;
};

function animationProps(animation: DesignElement["animation"]) {
  if (animation === "fade") return { initial: { opacity: 0 }, animate: { opacity: 1 } };
  if (animation === "slide") return { initial: { opacity: 0, y: 18 }, animate: { opacity: 1, y: 0 } };
  if (animation === "scale") return { initial: { opacity: 0, scale: 0.96 }, animate: { opacity: 1, scale: 1 } };
  return {};
}

export function DesignElementView({ element, selected, preview, onContentChange }: Props) {
  const isImage = element.type === "image";
  const style: React.CSSProperties = {
    width: "100%",
    height: "100%",
    background: element.styles.gradient || element.styles.background,
    color: element.styles.color,
    borderColor: element.styles.borderColor,
    borderWidth: element.styles.borderWidth,
    borderStyle: element.styles.borderWidth ? "solid" : "none",
    borderRadius: element.styles.borderRadius,
    opacity: element.styles.opacity,
    filter: element.styles.blur ? `blur(${element.styles.blur}px)` : undefined,
    boxShadow: element.styles.shadow,
    fontFamily: element.styles.fontFamily,
    fontSize: element.styles.fontSize,
    fontWeight: element.styles.fontWeight,
    fontStyle: element.styles.italic ? "italic" : "normal",
    textAlign: element.styles.textAlign,
    letterSpacing: element.styles.letterSpacing,
    lineHeight: element.styles.lineHeight,
    padding: isImage ? 0 : element.styles.padding,
    transform: `rotate(${element.rotation}deg)`
  };

  const common =
    "relative flex h-full w-full overflow-hidden whitespace-pre-wrap transition duration-200";
  const centered = element.type === "button" || element.type === "icon";
  const className = cn(
    common,
    centered ? "items-center justify-center" : "items-start justify-start",
    element.animation === "hover-lift" && "hover:-translate-y-1",
    element.animation === "glow" && "hover:shadow-[0_0_32px_rgba(37,99,235,0.35)]",
    selected && !preview && "ring-2 ring-blue-500 ring-offset-2 ring-offset-white"
  );

  if (element.hidden) return null;

  if (isImage) {
    return (
      <motion.div
        {...animationProps(element.animation)}
        className={className}
        style={style}
        onDragStart={(event) => event.preventDefault()}
      >
        {element.src ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={element.src}
            alt={element.name}
            draggable={false}
            className="pointer-events-none h-full w-full select-none object-cover"
          />
        ) : (
          <div className="grid h-full w-full place-items-center text-sm text-slate-500">Image</div>
        )}
      </motion.div>
    );
  }

  if (element.type === "grid") {
    const items = element.content.split("\n").filter(Boolean);
    return (
      <motion.div {...animationProps(element.animation)} className={className} style={style}>
        <div className="grid h-full w-full grid-cols-3 gap-3">
          {items.map((item) => (
            <div key={item} className="grid place-items-center rounded-xl bg-white shadow-sm">
              {item}
            </div>
          ))}
        </div>
      </motion.div>
    );
  }

  return (
    <motion.div
      {...animationProps(element.animation)}
      className={className}
      style={style}
      contentEditable={!preview && !element.locked && ["text", "heading", "button", "card", "navbar", "hero", "icon"].includes(element.type)}
      suppressContentEditableWarning
      onBlur={(event) => onContentChange?.(event.currentTarget.textContent ?? "")}
    >
      {element.content}
    </motion.div>
  );
}
