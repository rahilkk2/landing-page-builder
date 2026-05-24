"use client";

import { GripVertical, Search } from "lucide-react";
import { categories, sectionTemplates } from "@/templates/sections";
import type { SectionType } from "@/types/builder";

export function LeftSidebar() {
  function handleDrag(event: React.DragEvent<HTMLDivElement>, type: SectionType) {
    event.dataTransfer.setData("section/type", type);
    event.dataTransfer.effectAllowed = "copy";
  }

  return (
    <aside className="flex h-[calc(100vh-64px)] w-[286px] shrink-0 flex-col border-r border-white/10 bg-[#0d0d0d]/95">
      <div className="border-b border-white/10 p-4">
        <div className="mb-3">
          <h2 className="text-sm font-semibold text-white">Sections Library</h2>
          <p className="mt-1 text-xs text-white/42">Drag premium agency blocks into the canvas.</p>
        </div>
        <div className="flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.04] px-3 py-2 text-white/45">
          <Search size={14} />
          <span className="text-xs">Search sections</span>
        </div>
      </div>
      <div className="flex-1 overflow-auto p-3">
        {categories.map((category) => (
          <div key={category} className="mb-5">
            <div className="mb-2 px-1 text-[11px] font-semibold uppercase tracking-[0.2em] text-white/35">
              {category}
            </div>
            <div className="space-y-2">
              {sectionTemplates[category].map((template, index) => (
                <div
                  key={`${template.name}-${index}`}
                  draggable
                  onDragStart={(event) => handleDrag(event, category)}
                  className="group cursor-grab rounded-lg border border-white/10 bg-[#161616] p-3 transition hover:-translate-y-0.5 hover:border-gold/60 hover:bg-[#1d1d1d]"
                >
                  <div className="mb-3 h-20 overflow-hidden rounded-md border border-white/10 bg-[#0a0a0a] p-2">
                    <div className="mb-2 h-2 w-16 rounded-full bg-gold/70" />
                    <div className="mb-1 h-2 w-28 rounded-full bg-white/35" />
                    <div className="h-2 w-20 rounded-full bg-white/15" />
                    <div className="mt-4 grid grid-cols-3 gap-1">
                      <div className="h-6 rounded bg-white/10" />
                      <div className="h-6 rounded bg-white/10" />
                      <div className="h-6 rounded bg-white/10" />
                    </div>
                  </div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-xs font-medium text-white/78">{template.name}</span>
                    <GripVertical size={14} className="text-white/30 group-hover:text-gold" />
                  </div>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </aside>
  );
}
