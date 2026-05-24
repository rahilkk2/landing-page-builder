"use client";

import { Copy, MoveDown, MoveUp, Trash2 } from "lucide-react";
import { useBuilderStore } from "@/store/builder-store";
import { themeList } from "@/themes/themes";
import type { AnimationPreset } from "@/types/builder";

const animations: AnimationPreset[] = [
  "fade-up",
  "fade-left",
  "fade-right",
  "scale-in",
  "parallax",
  "hover-lift",
  "glow-hover",
  "smooth-reveal"
];

export function RightSidebar() {
  const {
    project,
    selectedId,
    updateSection,
    updateSectionDeep,
    updateTypography,
    removeSection,
    duplicateSection,
    moveSection,
    setTheme
  } = useBuilderStore();
  const selected = project.sections.find((section) => section.id === selectedId);

  if (!selected) {
    return (
      <aside className="h-[calc(100vh-64px)] w-[320px] shrink-0 border-l border-white/10 bg-[#0d0d0d] p-5 text-sm text-white/45">
        Select a section to edit typography, spacing, colors, motion, and layout.
      </aside>
    );
  }

  return (
    <aside className="h-[calc(100vh-64px)] w-[336px] shrink-0 overflow-auto border-l border-white/10 bg-[#0d0d0d]">
      <div className="sticky top-0 z-10 border-b border-white/10 bg-[#0d0d0d]/95 p-4 backdrop-blur">
        <div className="text-xs uppercase tracking-[0.2em] text-gold">{selected.type}</div>
        <h2 className="mt-1 text-base font-semibold text-white">{selected.name}</h2>
        <div className="mt-4 flex gap-2">
          <IconButton label="Move up" onClick={() => moveSection(selected.id, "up")} icon={<MoveUp size={15} />} />
          <IconButton label="Move down" onClick={() => moveSection(selected.id, "down")} icon={<MoveDown size={15} />} />
          <IconButton label="Duplicate" onClick={() => duplicateSection(selected.id)} icon={<Copy size={15} />} />
          <IconButton label="Delete" onClick={() => removeSection(selected.id)} icon={<Trash2 size={15} />} danger />
        </div>
      </div>
      <div className="space-y-6 p-4">
        <Panel title="Content">
          <TextInput label="Eyebrow" value={selected.eyebrow ?? ""} onChange={(eyebrow) => updateSection(selected.id, { eyebrow })} />
          <TextArea label="Heading" value={selected.heading} onChange={(heading) => updateSection(selected.id, { heading })} />
          <TextArea label="Subheading" value={selected.subheading ?? ""} onChange={(subheading) => updateSection(selected.id, { subheading })} />
          <TextInput label="Primary CTA" value={selected.primaryAction ?? ""} onChange={(primaryAction) => updateSection(selected.id, { primaryAction })} />
        </Panel>

        <Panel title="Theme">
          <select
            value={project.theme}
            onChange={(event) => setTheme(event.target.value as typeof project.theme)}
            className="w-full rounded-lg border border-white/10 bg-[#161616] px-3 py-2 text-sm text-white outline-none"
          >
            {themeList.map((theme) => (
              <option key={theme.name} value={theme.name}>
                {theme.label}
              </option>
            ))}
          </select>
          <div className="grid grid-cols-3 gap-2">
            <ColorInput label="Bg" value={selected.style.background} onChange={(background) => updateSectionDeep(selected.id, { background }, "style")} />
            <ColorInput label="Text" value={selected.style.foreground} onChange={(foreground) => updateSectionDeep(selected.id, { foreground }, "style")} />
            <ColorInput label="Accent" value={selected.style.accent} onChange={(accent) => updateSectionDeep(selected.id, { accent }, "style")} />
          </div>
        </Panel>

        <Panel title="Spacing">
          <Range label="Padding Y" value={selected.style.paddingY} min={24} max={160} onChange={(paddingY) => updateSectionDeep(selected.id, { paddingY }, "style")} />
          <Range label="Padding X" value={selected.style.paddingX} min={16} max={96} onChange={(paddingX) => updateSectionDeep(selected.id, { paddingX }, "style")} />
          <Range label="Radius" value={selected.style.radius} min={0} max={44} onChange={(radius) => updateSectionDeep(selected.id, { radius }, "style")} />
        </Panel>

        <Panel title="Typography">
          <Range label="Heading" value={selected.typography.headingSize} min={28} max={88} onChange={(headingSize) => updateTypography(selected.id, { headingSize })} />
          <Range label="Body" value={selected.typography.bodySize} min={13} max={24} onChange={(bodySize) => updateTypography(selected.id, { bodySize })} />
          <select
            value={selected.typography.weight}
            onChange={(event) => updateTypography(selected.id, { weight: event.target.value as typeof selected.typography.weight })}
            className="w-full rounded-lg border border-white/10 bg-[#161616] px-3 py-2 text-sm text-white outline-none"
          >
            <option value="regular">Regular</option>
            <option value="medium">Medium</option>
            <option value="semibold">Semibold</option>
            <option value="bold">Bold</option>
          </select>
        </Panel>

        <Panel title="Motion">
          <select
            value={selected.animation}
            onChange={(event) => updateSection(selected.id, { animation: event.target.value as AnimationPreset })}
            className="w-full rounded-lg border border-white/10 bg-[#161616] px-3 py-2 text-sm text-white outline-none"
          >
            {animations.map((animation) => (
              <option key={animation} value={animation}>
                {animation}
              </option>
            ))}
          </select>
        </Panel>
      </div>
    </aside>
  );
}

function Panel({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section>
      <h3 className="mb-3 text-xs font-semibold uppercase tracking-[0.18em] text-white/38">{title}</h3>
      <div className="space-y-3 rounded-lg border border-white/10 bg-white/[0.035] p-3">{children}</div>
    </section>
  );
}

function IconButton({ label, icon, onClick, danger }: { label: string; icon: React.ReactNode; onClick: () => void; danger?: boolean }) {
  return (
    <button
      title={label}
      onClick={onClick}
      className={`grid h-9 w-9 place-items-center rounded-lg border border-white/10 transition ${
        danger ? "text-red-300 hover:border-red-400/60" : "text-white/70 hover:border-gold/60 hover:text-gold"
      }`}
    >
      {icon}
    </button>
  );
}

function TextInput({ label, value, onChange }: { label: string; value: string; onChange: (value: string) => void }) {
  return (
    <label className="block text-xs text-white/45">
      {label}
      <input value={value} onChange={(event) => onChange(event.target.value)} className="mt-1 w-full rounded-lg border border-white/10 bg-[#111] px-3 py-2 text-sm text-white outline-none focus:border-gold/70" />
    </label>
  );
}

function TextArea({ label, value, onChange }: { label: string; value: string; onChange: (value: string) => void }) {
  return (
    <label className="block text-xs text-white/45">
      {label}
      <textarea value={value} onChange={(event) => onChange(event.target.value)} rows={3} className="mt-1 w-full resize-none rounded-lg border border-white/10 bg-[#111] px-3 py-2 text-sm text-white outline-none focus:border-gold/70" />
    </label>
  );
}

function ColorInput({ label, value, onChange }: { label: string; value: string; onChange: (value: string) => void }) {
  return (
    <label className="block text-xs text-white/45">
      {label}
      <input type="color" value={value} onChange={(event) => onChange(event.target.value)} className="mt-1 h-9 w-full rounded-lg border border-white/10 bg-[#111] p-1" />
    </label>
  );
}

function Range({ label, value, min, max, onChange }: { label: string; value: number; min: number; max: number; onChange: (value: number) => void }) {
  return (
    <label className="block text-xs text-white/45">
      <span className="flex justify-between">
        {label}
        <span>{value}px</span>
      </span>
      <input type="range" min={min} max={max} value={value} onChange={(event) => onChange(Number(event.target.value))} className="mt-2 w-full accent-gold" />
    </label>
  );
}
