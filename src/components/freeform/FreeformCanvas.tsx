"use client";

import dynamic from "next/dynamic";
import { Rnd } from "react-rnd";
import { useEffect, useMemo, useRef, useState } from "react";
import { DesignElementView } from "@/components/freeform/DesignElementView";
import { useDesignStore } from "@/store/design-store";
import type { DesignElementType } from "@/types/design";

const KonvaGrid = dynamic(() => import("@/components/freeform/KonvaGrid").then((mod) => mod.KonvaGrid), {
  ssr: false
});

const GRID = 8;

function snap(value: number, enabled: boolean) {
  return enabled ? Math.round(value / GRID) * GRID : Math.round(value);
}

export function FreeformCanvas() {
  const wrapperRef = useRef<HTMLDivElement>(null);
  const [guide, setGuide] = useState<{ x?: number; y?: number } | null>(null);
  const [resizeSession, setResizeSession] = useState(0);
  const [resizingId, setResizingId] = useState<string | null>(null);
  const {
    project,
    selectedIds,
    zoom,
    preview,
    select,
    clearSelection,
    addElement,
    updateElement,
    setZoom
  } = useDesignStore();

  const elements = useMemo(
    () => [...project.elements].sort((a, b) => a.zIndex - b.zIndex),
    [project.elements]
  );
  const scaledCanvas = {
    width: project.canvas.width * zoom,
    height: project.canvas.height * zoom
  };

  useEffect(() => {
    if (!resizingId) return;

    function stopResize() {
      setGuide(null);
      setResizingId(null);
      setResizeSession((session) => session + 1);
    }

    function stopIfButtonReleased(event: MouseEvent | PointerEvent) {
      if (event.buttons === 0) stopResize();
    }

    document.addEventListener("mouseup", stopResize, true);
    document.addEventListener("pointerup", stopResize, true);
    document.addEventListener("mousemove", stopIfButtonReleased, true);
    document.addEventListener("pointermove", stopIfButtonReleased, true);
    document.addEventListener("touchend", stopResize, true);
    window.addEventListener("blur", stopResize, true);

    return () => {
      document.removeEventListener("mouseup", stopResize, true);
      document.removeEventListener("pointerup", stopResize, true);
      document.removeEventListener("mousemove", stopIfButtonReleased, true);
      document.removeEventListener("pointermove", stopIfButtonReleased, true);
      document.removeEventListener("touchend", stopResize, true);
      window.removeEventListener("blur", stopResize, true);
    };
  }, [resizingId]);

  function handleDrop(event: React.DragEvent<HTMLDivElement>) {
    event.preventDefault();
    const type = event.dataTransfer.getData("design/type") as DesignElementType;
    const rect = event.currentTarget.getBoundingClientRect();
    if (type) {
      addElement(type, {
        x: (event.clientX - rect.left) / zoom,
        y: (event.clientY - rect.top) / zoom
      });
    }
  }

  return (
    <main className="relative flex min-w-0 flex-1 flex-col overflow-hidden bg-[#1f2228]">
      <div className="flex h-8 items-center border-b border-white/10 bg-[#17191f] text-[11px] text-white/45">
        <div className="w-10 shrink-0 border-r border-white/10" />
        {Array.from({ length: 18 }, (_, index) => (
          <div key={index} className="w-24 shrink-0 border-r border-white/5 px-2">
            {index * 100}
          </div>
        ))}
      </div>
      <div className="flex min-h-0 flex-1">
        <div className="w-10 shrink-0 border-r border-white/10 bg-[#17191f]">
          {Array.from({ length: 16 }, (_, index) => (
            <div key={index} className="h-24 border-b border-white/5 pt-1 text-center text-[10px] text-white/35">
              {index * 100}
            </div>
          ))}
        </div>
        <div
          ref={wrapperRef}
          className="relative flex-1 overflow-auto p-16"
          onWheel={(event) => {
            if (event.ctrlKey || event.metaKey) {
              event.preventDefault();
              setZoom(zoom + (event.deltaY > 0 ? -0.05 : 0.05));
            }
          }}
        >
          <div
            className="relative mx-auto"
            style={{
              width: scaledCanvas.width,
              height: scaledCanvas.height,
              minHeight: scaledCanvas.height
            }}
          >
            <div
              onClick={(event) => {
                if (event.target === event.currentTarget) clearSelection();
              }}
              onDragOver={(event) => event.preventDefault()}
              onDrop={handleDrop}
              className="relative origin-top-left shadow-[0_30px_120px_rgba(0,0,0,0.38)]"
              style={{
                width: project.canvas.width,
                height: project.canvas.height,
                transform: `scale(${zoom})`,
                background: project.canvas.background
              }}
            >
              <KonvaGrid
                width={project.canvas.width}
                height={project.canvas.height}
                gridSize={GRID}
                visible={project.canvas.showGrid && !preview}
              />
              {guide?.x !== undefined && (
                <div className="pointer-events-none absolute top-0 z-[9999] h-full w-px bg-blue-500" style={{ left: guide.x }} />
              )}
              {guide?.y !== undefined && (
                <div className="pointer-events-none absolute left-0 z-[9999] h-px w-full bg-blue-500" style={{ top: guide.y }} />
              )}
              {elements.map((element) => (
                <Rnd
                  key={`${element.id}-${resizeSession}`}
                  size={{ width: element.width, height: element.height }}
                  position={{ x: element.x, y: element.y }}
                  scale={zoom}
                  disableDragging={preview || element.locked}
                  enableResizing={!preview && !element.locked}
                  resizeHandleClasses={{
                    top: "design-resize-handle design-resize-handle-top",
                    right: "design-resize-handle design-resize-handle-right",
                    bottom: "design-resize-handle design-resize-handle-bottom",
                    left: "design-resize-handle design-resize-handle-left",
                    topRight: "design-resize-handle design-resize-handle-corner design-resize-handle-tr",
                    bottomRight: "design-resize-handle design-resize-handle-corner design-resize-handle-br",
                    bottomLeft: "design-resize-handle design-resize-handle-corner design-resize-handle-bl",
                    topLeft: "design-resize-handle design-resize-handle-corner design-resize-handle-tl"
                  }}
                  bounds="parent"
                  onMouseDown={(event) => {
                    event.stopPropagation();
                    select(element.id, event.shiftKey);
                  }}
                  onDrag={(event, data) => {
                    setGuide({ x: snap(data.x, project.canvas.snapToGrid), y: snap(data.y, project.canvas.snapToGrid) });
                  }}
                  onDragStop={(_, data) => {
                    setGuide(null);
                    updateElement(element.id, {
                      x: snap(data.x, project.canvas.snapToGrid),
                      y: snap(data.y, project.canvas.snapToGrid)
                    });
                  }}
                  onResizeStart={() => {
                    setResizingId(element.id);
                  }}
                  onResize={(event, __, ref, ___, position) => {
                    if ("buttons" in event && event.buttons === 0) {
                      setResizingId(null);
                      setResizeSession((session) => session + 1);
                      return;
                    }
                    setGuide({
                      x: snap(position.x + ref.offsetWidth, project.canvas.snapToGrid),
                      y: snap(position.y + ref.offsetHeight, project.canvas.snapToGrid)
                    });
                    updateElement(element.id, {
                      width: snap(ref.offsetWidth, project.canvas.snapToGrid),
                      height: snap(ref.offsetHeight, project.canvas.snapToGrid),
                      x: snap(position.x, project.canvas.snapToGrid),
                      y: snap(position.y, project.canvas.snapToGrid)
                    });
                  }}
                  onResizeStop={(_, __, ref, ___, position) => {
                    setGuide(null);
                    setResizingId(null);
                    updateElement(element.id, {
                      width: snap(ref.offsetWidth, project.canvas.snapToGrid),
                      height: snap(ref.offsetHeight, project.canvas.snapToGrid),
                      x: snap(position.x, project.canvas.snapToGrid),
                      y: snap(position.y, project.canvas.snapToGrid)
                    });
                  }}
                  style={{
                    zIndex: element.zIndex,
                    display: element.hidden ? "none" : "block",
                    pointerEvents: preview ? "none" : "auto"
                  }}
                  className={preview ? "" : selectedIds.includes(element.id) ? "group design-rnd-selected" : "group"}
                >
                  <DesignElementView
                    element={element}
                    selected={selectedIds.includes(element.id)}
                    preview={preview}
                    onContentChange={(content) => updateElement(element.id, { content })}
                  />
                </Rnd>
              ))}
              <div
                className="pointer-events-none absolute bottom-6 left-1/2 -translate-x-1/2 rounded-full border border-slate-200 bg-white/90 px-3 py-1 text-[11px] font-medium text-slate-500 shadow-sm"
              >
                Page height {project.canvas.height}px
              </div>
            </div>
            <div
              className="pointer-events-none mx-auto mt-6 rounded-full border border-white/10 bg-black/20 px-4 py-2 text-center text-xs text-white/38"
              style={{ width: Math.min(360, scaledCanvas.width) }}
            >
              Scroll space continues to the full canvas height
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
