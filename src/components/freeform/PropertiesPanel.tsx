"use client";

import { useRef } from "react";
import { LayersPanel } from "@/components/freeform/LayersPanel";
import { useDesignStore } from "@/store/design-store";
import type { DesignAnimation } from "@/types/design";

const animations: DesignAnimation[] = ["none", "fade", "slide", "scale", "hover-lift", "glow", "parallax"];

export function PropertiesPanel() {
  const imageInput = useRef<HTMLInputElement>(null);
  const { project, selectedIds, updateElement, updateElementStyles } = useDesignStore();
  const selected = project.elements.find((element) => element.id === selectedIds[0]);

  function replaceImage(file: File) {
    if (!selected) return;
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === "string") updateElement(selected.id, { src: reader.result });
    };
    reader.readAsDataURL(file);
  }

  return (
    <aside className="h-[calc(100vh-56px)] w-[332px] shrink-0 overflow-auto border-l border-white/10 bg-[#111318] p-4">
      {!selected ? (
        <div className="rounded-xl border border-white/10 bg-white/[0.035] p-4 text-sm leading-6 text-white/48">
          Select an element to edit position, typography, color, shadows, radius, opacity, blur, and animations.
        </div>
      ) : (
        <div className="space-y-6">
          <section>
            <div className="text-xs uppercase tracking-[0.2em] text-blue-300">{selected.type}</div>
            <input
              value={selected.name}
              onChange={(event) => updateElement(selected.id, { name: event.target.value })}
              className="mt-1 w-full bg-transparent text-base font-semibold text-white outline-none"
            />
          </section>
          <Panel title="Frame">
            <div className="grid grid-cols-2 gap-2">
              <NumberField label="X" value={selected.x} onChange={(x) => updateElement(selected.id, { x })} />
              <NumberField label="Y" value={selected.y} onChange={(y) => updateElement(selected.id, { y })} />
              <NumberField label="W" value={selected.width} onChange={(width) => updateElement(selected.id, { width })} />
              <NumberField label="H" value={selected.height} onChange={(height) => updateElement(selected.id, { height })} />
            </div>
            <Range label="Rotate" value={selected.rotation} min={-180} max={180} onChange={(rotation) => updateElement(selected.id, { rotation })} suffix="deg" />
          </Panel>
          {selected.type === "image" && (
            <Panel title="Image">
              <input
                ref={imageInput}
                type="file"
                accept="image/*"
                className="hidden"
                onChange={(event) => event.target.files?.[0] && replaceImage(event.target.files[0])}
              />
              <button
                onClick={() => imageInput.current?.click()}
                className="w-full rounded-lg border border-blue-400/50 bg-blue-500/10 px-3 py-2 text-xs font-medium text-blue-100 transition hover:border-blue-300 hover:bg-blue-500/20"
              >
                Replace from device
              </button>
              <TextField
                label="Image URL"
                value={selected.src ?? ""}
                onChange={(src) => updateElement(selected.id, { src })}
              />
              <div>
                <div className="mb-2 text-[11px] text-white/42">Shape</div>
                <div className="grid grid-cols-3 gap-2">
                  <ShapeButton
                    label="Square"
                    active={selected.styles.borderRadius === 0}
                    onClick={() => updateElementStyles(selected.id, { borderRadius: 0 })}
                  />
                  <ShapeButton
                    label="Rounded"
                    active={selected.styles.borderRadius > 0 && selected.styles.borderRadius < 100}
                    onClick={() => updateElementStyles(selected.id, { borderRadius: 24 })}
                  />
                  <ShapeButton
                    label="Circle"
                    active={selected.styles.borderRadius >= 100}
                    onClick={() => {
                      const size = Math.min(selected.width, selected.height);
                      updateElement(selected.id, { width: size, height: size });
                      updateElementStyles(selected.id, { borderRadius: 999 });
                    }}
                  />
                </div>
              </div>
              <p className="text-[11px] leading-5 text-white/38">
                Drag the image directly on canvas to move it. Resize from the blue handles.
              </p>
            </Panel>
          )}
          <Panel title="Fill">
            <div className="grid grid-cols-2 gap-2">
              <ColorField label="Background" value={selected.styles.background} onChange={(background) => updateElementStyles(selected.id, { background })} />
              <ColorField label="Text" value={selected.styles.color} onChange={(color) => updateElementStyles(selected.id, { color })} />
              <ColorField label="Border" value={selected.styles.borderColor} onChange={(borderColor) => updateElementStyles(selected.id, { borderColor })} />
              <NumberField label="Border" value={selected.styles.borderWidth} onChange={(borderWidth) => updateElementStyles(selected.id, { borderWidth })} />
            </div>
            <TextField label="Gradient" value={selected.styles.gradient ?? ""} onChange={(gradient) => updateElementStyles(selected.id, { gradient })} />
          </Panel>
          <Panel title="Typography">
            <div className="grid grid-cols-2 gap-2">
              <NumberField label="Size" value={selected.styles.fontSize} onChange={(fontSize) => updateElementStyles(selected.id, { fontSize })} />
              <NumberField label="Weight" value={selected.styles.fontWeight} onChange={(fontWeight) => updateElementStyles(selected.id, { fontWeight })} />
              <NumberField label="Spacing" value={selected.styles.letterSpacing} onChange={(letterSpacing) => updateElementStyles(selected.id, { letterSpacing })} />
              <NumberField label="Line" value={selected.styles.lineHeight} step={0.05} onChange={(lineHeight) => updateElementStyles(selected.id, { lineHeight })} />
            </div>
            <select
              value={selected.styles.textAlign}
              onChange={(event) => updateElementStyles(selected.id, { textAlign: event.target.value as typeof selected.styles.textAlign })}
              className="w-full rounded-lg border border-white/10 bg-[#17191f] px-3 py-2 text-xs text-white outline-none"
            >
              <option value="left">Left</option>
              <option value="center">Center</option>
              <option value="right">Right</option>
            </select>
          </Panel>
          <Panel title="Effects">
            <Range label="Radius" value={selected.styles.borderRadius} min={0} max={100} onChange={(borderRadius) => updateElementStyles(selected.id, { borderRadius })} />
            <Range label="Padding" value={selected.styles.padding} min={0} max={80} onChange={(padding) => updateElementStyles(selected.id, { padding })} />
            <Range label="Opacity" value={selected.styles.opacity} min={0.1} max={1} step={0.05} onChange={(opacity) => updateElementStyles(selected.id, { opacity })} />
            <Range label="Blur" value={selected.styles.blur} min={0} max={20} onChange={(blur) => updateElementStyles(selected.id, { blur })} />
            <TextField label="Shadow" value={selected.styles.shadow} onChange={(shadow) => updateElementStyles(selected.id, { shadow })} />
          </Panel>
          <Panel title="Animation">
            <select
              value={selected.animation}
              onChange={(event) => updateElement(selected.id, { animation: event.target.value as DesignAnimation })}
              className="w-full rounded-lg border border-white/10 bg-[#17191f] px-3 py-2 text-xs text-white outline-none"
            >
              {animations.map((animation) => (
                <option key={animation} value={animation}>
                  {animation}
                </option>
              ))}
            </select>
          </Panel>
        </div>
      )}
      <div className="mt-6">
        <LayersPanel />
      </div>
    </aside>
  );
}

function Panel({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section>
      <h3 className="mb-3 text-xs font-semibold uppercase tracking-[0.18em] text-white/38">{title}</h3>
      <div className="space-y-3 rounded-xl border border-white/10 bg-white/[0.035] p-3">{children}</div>
    </section>
  );
}

function NumberField({ label, value, onChange, step = 1 }: { label: string; value: number; onChange: (value: number) => void; step?: number }) {
  return (
    <label className="block text-[11px] text-white/42">
      {label}
      <input
        type="number"
        step={step}
        value={value}
        onChange={(event) => onChange(Number(event.target.value))}
        className="mt-1 w-full rounded-lg border border-white/10 bg-[#17191f] px-2 py-2 text-xs text-white outline-none focus:border-blue-400"
      />
    </label>
  );
}

function ColorField({ label, value, onChange }: { label: string; value: string; onChange: (value: string) => void }) {
  return (
    <label className="block text-[11px] text-white/42">
      {label}
      <input type="color" value={value} onChange={(event) => onChange(event.target.value)} className="mt-1 h-9 w-full rounded-lg border border-white/10 bg-[#17191f] p-1" />
    </label>
  );
}

function TextField({ label, value, onChange }: { label: string; value: string; onChange: (value: string) => void }) {
  return (
    <label className="block text-[11px] text-white/42">
      {label}
      <input value={value} onChange={(event) => onChange(event.target.value)} className="mt-1 w-full rounded-lg border border-white/10 bg-[#17191f] px-2 py-2 text-xs text-white outline-none focus:border-blue-400" />
    </label>
  );
}

function ShapeButton({
  label,
  active,
  onClick
}: {
  label: string;
  active: boolean;
  onClick: () => void;
}) {
  return (
    <button
      onClick={onClick}
      className={`rounded-lg border px-2 py-2 text-xs font-medium transition ${
        active
          ? "border-blue-400 bg-blue-500/15 text-blue-100"
          : "border-white/10 bg-[#17191f] text-white/58 hover:border-blue-400/60 hover:text-white"
      }`}
    >
      {label}
    </button>
  );
}

function Range({ label, value, min, max, onChange, step = 1, suffix = "px" }: { label: string; value: number; min: number; max: number; onChange: (value: number) => void; step?: number; suffix?: string }) {
  return (
    <label className="block text-[11px] text-white/42">
      <span className="flex justify-between">
        {label}
        <span>{value}{suffix}</span>
      </span>
      <input type="range" min={min} max={max} step={step} value={value} onChange={(event) => onChange(Number(event.target.value))} className="mt-2 w-full accent-blue-400" />
    </label>
  );
}
