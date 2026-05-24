"use client";

import { Monitor, Smartphone, Tablet } from "lucide-react";
import { SectionRenderer } from "@/components/preview/SectionRenderer";
import { useBuilderStore } from "@/store/builder-store";
import { createSection } from "@/templates/sections";
import type { SectionType } from "@/types/builder";
import { cn } from "@/utils/cn";

const widths = {
  desktop: "max-w-[1200px]",
  tablet: "max-w-[820px]",
  mobile: "max-w-[390px]"
};

export function Canvas() {
  const {
    project,
    device,
    selectedId,
    selectSection,
    updateSection,
    addSection
  } = useBuilderStore();

  function handleDrop(event: React.DragEvent<HTMLDivElement>) {
    event.preventDefault();
    const type = event.dataTransfer.getData("section/type") as SectionType;
    if (type) addSection(createSection(type));
  }

  return (
    <main className="flex min-w-0 flex-1 flex-col bg-[#090909]">
      <div className="flex h-11 items-center justify-center gap-2 border-b border-white/10 bg-black/25 text-xs text-white/50">
        {device === "desktop" && <Monitor size={14} />}
        {device === "tablet" && <Tablet size={14} />}
        {device === "mobile" && <Smartphone size={14} />}
        <span>{device.charAt(0).toUpperCase() + device.slice(1)} canvas</span>
      </div>
      <div
        onDragOver={(event) => event.preventDefault()}
        onDrop={handleDrop}
        className="h-[calc(100vh-105px)] overflow-auto p-6"
      >
        <div
          className={cn(
            "mx-auto min-h-full rounded-[28px] border border-white/10 bg-[#101010] p-4 shadow-panel transition-all duration-300",
            widths[device]
          )}
        >
          <div className="flex flex-col gap-4">
            {project.sections.map((section) => (
              <SectionRenderer
                key={section.id}
                section={section}
                selected={selectedId === section.id}
                editable
                onSelect={() => selectSection(section.id)}
                onTextChange={(field, value) => updateSection(section.id, { [field]: value })}
              />
            ))}
            <div className="rounded-[22px] border border-dashed border-white/15 p-10 text-center text-sm text-white/38">
              Drop a premium section here
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
