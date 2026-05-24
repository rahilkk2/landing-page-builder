"use client";

import { motion } from "framer-motion";
import type { SectionItem } from "@/types/builder";
import { cn } from "@/utils/cn";

type Props = {
  section: SectionItem;
  selected?: boolean;
  editable?: boolean;
  onSelect?: () => void;
  onTextChange?: (field: keyof SectionItem, value: string) => void;
};

const variants = {
  "fade-up": { initial: { opacity: 0, y: 28 }, animate: { opacity: 1, y: 0 } },
  "fade-left": { initial: { opacity: 0, x: -28 }, animate: { opacity: 1, x: 0 } },
  "fade-right": { initial: { opacity: 0, x: 28 }, animate: { opacity: 1, x: 0 } },
  "scale-in": { initial: { opacity: 0, scale: 0.96 }, animate: { opacity: 1, scale: 1 } },
  parallax: { initial: { opacity: 0, y: 42 }, animate: { opacity: 1, y: 0 } },
  "hover-lift": { initial: { opacity: 0, y: 18 }, animate: { opacity: 1, y: 0 } },
  "glow-hover": { initial: { opacity: 0 }, animate: { opacity: 1 } },
  "smooth-reveal": { initial: { opacity: 0, filter: "blur(8px)" }, animate: { opacity: 1, filter: "blur(0px)" } }
};

function EditableText({
  value,
  className,
  editable,
  onChange,
  as = "div"
}: {
  value?: string;
  className?: string;
  editable?: boolean;
  onChange?: (value: string) => void;
  as?: "div" | "p" | "h1" | "h2" | "span";
}) {
  const Tag = as;
  if (!value) return null;
  return (
    <Tag
      className={className}
      contentEditable={editable}
      suppressContentEditableWarning
      onBlur={(event) => onChange?.(event.currentTarget.textContent ?? "")}
    >
      {value}
    </Tag>
  );
}

export function SectionRenderer({ section, selected, editable, onSelect, onTextChange }: Props) {
  const alignment =
    section.style.align === "center"
      ? "items-center text-center"
      : section.style.align === "right"
        ? "items-end text-right"
        : "items-start text-left";
  const shadow =
    section.style.shadow === "glow"
      ? "shadow-glow"
      : section.style.shadow === "premium"
        ? "shadow-panel"
        : section.style.shadow === "soft"
          ? "shadow-xl"
          : "";

  const animation = variants[section.animation];

  return (
    <motion.section
      initial={animation.initial}
      animate={animation.animate}
      transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
      onClick={onSelect}
      className={cn(
        "group relative overflow-hidden border transition",
        selected ? "border-gold ring-2 ring-gold/30" : "border-white/10 hover:border-gold/40",
        shadow
      )}
      style={{
        background: section.style.gradient ?? section.style.background,
        color: section.style.foreground,
        borderRadius: section.style.radius,
        padding: `${section.style.paddingY}px ${section.style.paddingX}px`
      }}
    >
      <div className={cn("mx-auto flex max-w-6xl flex-col gap-7", alignment)}>
        <EditableText
          value={section.eyebrow}
          editable={editable}
          onChange={(value) => onTextChange?.("eyebrow", value)}
          className="text-xs font-semibold uppercase tracking-[0.28em]"
          as="span"
        />
        <EditableText
          value={section.heading}
          editable={editable}
          onChange={(value) => onTextChange?.("heading", value)}
          className="max-w-4xl leading-[0.95] tracking-normal outline-none"
          as={section.type === "hero" ? "h1" : "h2"}
        />
        <style jsx>{`
          h1,
          h2 {
            font-size: clamp(2.25rem, ${section.typography.headingSize / 16}vw, ${section.typography.headingSize}px);
            font-weight: ${section.typography.weight === "bold"
              ? 800
              : section.typography.weight === "semibold"
                ? 700
                : section.typography.weight === "medium"
                  ? 600
                  : 500};
          }
        `}</style>
        <EditableText
          value={section.subheading ?? section.body}
          editable={editable}
          onChange={(value) => onTextChange?.(section.subheading ? "subheading" : "body", value)}
          className="max-w-2xl text-pretty leading-8 text-white/68 outline-none"
          as="p"
        />

        {(section.primaryAction || section.secondaryAction) && (
          <div className="flex flex-wrap gap-3">
            {section.primaryAction && (
              <button className="rounded-full bg-gold px-6 py-3 text-sm font-semibold text-black transition hover:-translate-y-0.5 hover:bg-[#d8ad45]">
                {section.primaryAction}
              </button>
            )}
            {section.secondaryAction && (
              <button className="rounded-full border border-white/15 px-6 py-3 text-sm font-semibold text-white transition hover:border-gold/60">
                {section.secondaryAction}
              </button>
            )}
          </div>
        )}

        {section.items && section.items.length > 0 && (
          <div
            className={cn(
              "grid w-full gap-4 pt-4",
              section.items.length === 2 ? "md:grid-cols-2" : "md:grid-cols-3"
            )}
          >
            {section.items.map((item, index) => (
              <div
                key={`${item.title}-${index}`}
                className="rounded-[18px] border border-white/10 bg-white/[0.045] p-5 backdrop-blur transition hover:-translate-y-1 hover:border-gold/40"
              >
                <div className="mb-3 flex items-center justify-between gap-3">
                  <h3 className="text-lg font-semibold">{item.title}</h3>
                  {item.price && <span className="text-xl font-semibold text-gold">{item.price}</span>}
                  {item.meta && <span className="text-xs uppercase tracking-[0.22em] text-gold">{item.meta}</span>}
                </div>
                <p className="text-sm leading-6 text-white/62">{item.text}</p>
              </div>
            ))}
          </div>
        )}
      </div>
      {editable && (
        <div className="pointer-events-none absolute right-4 top-4 rounded-full border border-white/10 bg-black/40 px-3 py-1 text-[11px] uppercase tracking-[0.18em] text-white/60 opacity-0 backdrop-blur transition group-hover:opacity-100">
          {section.type}
        </div>
      )}
    </motion.section>
  );
}
