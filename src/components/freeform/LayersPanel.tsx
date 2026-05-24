"use client";

import { Eye, EyeOff, Lock, Unlock } from "lucide-react";
import { useDesignStore } from "@/store/design-store";

export function LayersPanel() {
  const {
    project,
    selectedIds,
    select,
    renameElement,
    toggleHidden,
    toggleLocked,
    bringForward,
    sendBackward
  } = useDesignStore();

  return (
    <section>
      <h3 className="mb-3 text-xs font-semibold uppercase tracking-[0.18em] text-white/38">Layers</h3>
      <div className="space-y-2">
        {[...project.elements]
          .sort((a, b) => b.zIndex - a.zIndex)
          .map((element) => (
            <div
              key={element.id}
              onClick={() => select(element.id)}
              className={`rounded-lg border p-2 transition ${
                selectedIds.includes(element.id)
                  ? "border-blue-400/70 bg-blue-500/10"
                  : "border-white/10 bg-white/[0.035] hover:border-white/20"
              }`}
            >
              <div className="flex items-center gap-2">
                <input
                  value={element.name}
                  onChange={(event) => renameElement(element.id, event.target.value)}
                  className="min-w-0 flex-1 bg-transparent text-xs font-medium text-white outline-none"
                />
                <button title="Toggle hidden" onClick={(event) => { event.stopPropagation(); toggleHidden(element.id); }} className="text-white/45 hover:text-white">
                  {element.hidden ? <EyeOff size={14} /> : <Eye size={14} />}
                </button>
                <button title="Toggle lock" onClick={(event) => { event.stopPropagation(); toggleLocked(element.id); }} className="text-white/45 hover:text-white">
                  {element.locked ? <Lock size={14} /> : <Unlock size={14} />}
                </button>
              </div>
              <div className="mt-2 flex items-center justify-between text-[11px] text-white/35">
                <span>{element.type}</span>
                <span className="flex gap-2">
                  <button onClick={(event) => { event.stopPropagation(); bringForward(element.id); }} className="hover:text-blue-300">Forward</button>
                  <button onClick={(event) => { event.stopPropagation(); sendBackward(element.id); }} className="hover:text-blue-300">Back</button>
                </span>
              </div>
            </div>
          ))}
      </div>
    </section>
  );
}
