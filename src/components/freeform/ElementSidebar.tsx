"use client";

import { useRef } from "react";
import {
  Box,
  Circle,
  Grid3X3,
  Heading1,
  Image,
  LayoutTemplate,
  MousePointer2,
  Navigation,
  Palette,
  Square,
  Star,
  Text,
  Type,
  Upload
} from "lucide-react";
import { elementTypes } from "@/templates/elements";
import { useDesignStore } from "@/store/design-store";
import type { DesignElementType } from "@/types/design";

const icons: Record<DesignElementType, React.ReactNode> = {
  heading: <Heading1 size={17} />,
  text: <Type size={17} />,
  button: <MousePointer2 size={17} />,
  image: <Image size={17} />,
  rectangle: <Square size={17} />,
  circle: <Circle size={17} />,
  card: <Box size={17} />,
  navbar: <Navigation size={17} />,
  hero: <LayoutTemplate size={17} />,
  grid: <Grid3X3 size={17} />,
  icon: <Star size={17} />
};

const backgroundThemes = [
  { name: "White", value: "#ffffff" },
  { name: "Soft Gray", value: "#f8fafc" },
  { name: "Cream", value: "#fff7ed" },
  { name: "Midnight", value: "#0f172a" },
  { name: "Blue Mist", value: "#eff6ff" },
  { name: "Luxury", value: "linear-gradient(135deg, #ffffff 0%, #f7f0df 54%, #f8fafc 100%)" }
];

export function ElementSidebar() {
  const fileInput = useRef<HTMLInputElement>(null);
  const project = useDesignStore((state) => state.project);
  const updateCanvas = useDesignStore((state) => state.updateCanvas);
  const addImageElement = useDesignStore((state) => state.addImageElement);

  function drag(event: React.DragEvent<HTMLButtonElement>, type: DesignElementType) {
    event.dataTransfer.setData("design/type", type);
    event.dataTransfer.effectAllowed = "copy";
  }

  function uploadImage(file: File) {
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === "string") addImageElement(reader.result);
    };
    reader.readAsDataURL(file);
  }

  return (
    <aside className="flex h-[calc(100vh-56px)] w-[236px] shrink-0 flex-col border-r border-white/10 bg-[#111318]">
      <div className="border-b border-white/10 p-4">
        <div className="text-sm font-semibold text-white">Elements</div>
        <div className="mt-1 text-xs text-white/42">Drag anything onto the blank canvas.</div>
      </div>
      <div className="min-h-0 flex-1 overflow-auto">
        <div className="grid grid-cols-2 gap-2 p-3">
          {elementTypes.map((type) => (
            <button
              key={type}
              draggable
              onDragStart={(event) => drag(event, type)}
              className="group flex h-24 flex-col items-center justify-center gap-2 rounded-xl border border-white/10 bg-white/[0.035] text-xs font-medium capitalize text-white/72 transition hover:-translate-y-0.5 hover:border-blue-400/60 hover:bg-blue-500/10 hover:text-white"
            >
              <span className="grid h-9 w-9 place-items-center rounded-lg bg-white/[0.06] text-blue-300 group-hover:bg-blue-400/15">
                {icons[type] ?? <Text size={17} />}
              </span>
              {type}
            </button>
          ))}
        </div>

        <section className="border-t border-white/10 p-3">
          <div className="mb-3 flex items-center gap-2 text-sm font-semibold text-white">
            <Image size={16} className="text-blue-300" />
            Images
          </div>
          <input
            ref={fileInput}
            type="file"
            accept="image/*"
            className="hidden"
            onChange={(event) => event.target.files?.[0] && uploadImage(event.target.files[0])}
          />
          <button
            onClick={() => fileInput.current?.click()}
            className="flex w-full items-center justify-center gap-2 rounded-xl border border-white/10 bg-white/[0.035] px-3 py-3 text-xs font-medium text-white/72 transition hover:border-blue-400/60 hover:bg-blue-500/10 hover:text-white"
          >
            <Upload size={16} />
            Choose image from device
          </button>
          <p className="mt-2 text-[11px] leading-5 text-white/38">
            Uploaded images are saved inside the local project JSON.
          </p>
        </section>

        <section className="border-t border-white/10 p-3">
          <div className="mb-3 flex items-center gap-2 text-sm font-semibold text-white">
            <Palette size={16} className="text-blue-300" />
            Background
          </div>
          <div className="grid grid-cols-2 gap-2">
            {backgroundThemes.map((theme) => (
              <button
                key={theme.name}
                onClick={() => updateCanvas({ background: theme.value })}
                className="rounded-xl border border-white/10 bg-white/[0.035] p-2 text-left text-[11px] text-white/68 transition hover:border-blue-400/60"
              >
                <span
                  className="mb-2 block h-10 rounded-lg border border-white/10"
                  style={{ background: theme.value }}
                />
                {theme.name}
              </button>
            ))}
          </div>
          <div className="mt-3 grid grid-cols-2 gap-2">
            <label className="block text-[11px] text-white/42">
              Custom color
              <input
                type="color"
                value={project.canvas.background.startsWith("#") ? project.canvas.background : "#ffffff"}
                onChange={(event) => updateCanvas({ background: event.target.value })}
                className="mt-1 h-9 w-full rounded-lg border border-white/10 bg-[#17191f] p-1"
              />
            </label>
            <label className="block text-[11px] text-white/42">
              Height
              <input
                type="number"
                min={800}
                max={8000}
                step={100}
                value={project.canvas.height}
                onChange={(event) => updateCanvas({ height: Number(event.target.value) })}
                className="mt-1 h-9 w-full rounded-lg border border-white/10 bg-[#17191f] px-2 text-xs text-white outline-none focus:border-blue-400"
              />
            </label>
          </div>
          <div className="mt-2 grid grid-cols-2 gap-2">
            <button
              onClick={() => updateCanvas({ height: project.canvas.height + 600 })}
              className="rounded-lg border border-white/10 px-3 py-2 text-xs text-white/70 transition hover:border-blue-400/60 hover:text-white"
            >
              Add 600px
            </button>
            <button
              onClick={() => updateCanvas({ height: Math.max(800, project.canvas.height - 600) })}
              className="rounded-lg border border-white/10 px-3 py-2 text-xs text-white/70 transition hover:border-blue-400/60 hover:text-white"
            >
              Trim 600px
            </button>
          </div>
        </section>
      </div>
      <div className="border-t border-white/10 p-4 text-xs leading-5 text-white/38">
        Hold Shift to multi-select. Use Ctrl/Cmd + wheel to zoom. Scroll the center canvas to move down the page.
      </div>
    </aside>
  );
}
