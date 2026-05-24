"use client";

import { create } from "zustand";
import { persist } from "zustand/middleware";
import type { DesignElement, DesignElementType, DesignProject, ResponsiveMode } from "@/types/design";
import { createDesignElement, starterDesignElements } from "@/templates/elements";
import { createId } from "@/utils/id";

const widths: Record<ResponsiveMode, number> = {
  desktop: 1200,
  tablet: 768,
  mobile: 390
};

type DesignState = {
  project: DesignProject;
  selectedIds: string[];
  zoom: number;
  preview: boolean;
  history: DesignProject[];
  future: DesignProject[];
  select: (id: string, additive?: boolean) => void;
  clearSelection: () => void;
  setZoom: (zoom: number) => void;
  setPreview: (preview: boolean) => void;
  addElement: (type: DesignElementType, point?: { x: number; y: number }) => void;
  addImageElement: (src: string) => void;
  updateElement: (id: string, patch: Partial<DesignElement>) => void;
  updateElementStyles: (id: string, patch: Partial<DesignElement["styles"]>) => void;
  duplicateSelected: () => void;
  deleteSelected: () => void;
  bringForward: (id: string) => void;
  sendBackward: (id: string) => void;
  renameElement: (id: string, name: string) => void;
  toggleHidden: (id: string) => void;
  toggleLocked: (id: string) => void;
  setMode: (mode: ResponsiveMode) => void;
  updateCanvas: (patch: Partial<DesignProject["canvas"]>) => void;
  toggleGrid: () => void;
  toggleSnap: () => void;
  loadProject: (project: DesignProject) => void;
  saveProjectName: (name: string) => void;
  undo: () => void;
  redo: () => void;
};

const initialProject: DesignProject = {
  id: createId("design"),
  name: "Freeform Website Design",
  updatedAt: new Date().toISOString(),
  mode: "desktop",
  canvas: {
    width: 1200,
    height: 2400,
    background: "#ffffff",
    showGrid: true,
    snapToGrid: true
  },
  elements: starterDesignElements
};

function stamp(project: DesignProject): DesignProject {
  return { ...project, updatedAt: new Date().toISOString() };
}

function withHistory(state: DesignState, project: DesignProject) {
  return {
    project: stamp(project),
    history: [...state.history.slice(-50), state.project],
    future: []
  };
}

export const useDesignStore = create<DesignState>()(
  persist(
    (set) => ({
      project: initialProject,
      selectedIds: [],
      zoom: 0.74,
      preview: false,
      history: [],
      future: [],
      select: (id, additive) =>
        set((state) => ({
          selectedIds: additive
            ? state.selectedIds.includes(id)
              ? state.selectedIds.filter((item) => item !== id)
              : [...state.selectedIds, id]
            : [id]
        })),
      clearSelection: () => set({ selectedIds: [] }),
      setZoom: (zoom) => set({ zoom: Math.min(2, Math.max(0.25, zoom)) }),
      setPreview: (preview) => set((state) => ({ preview, selectedIds: preview ? [] : state.selectedIds })),
      addElement: (type, point) =>
        set((state) => {
          const zIndex = Math.max(0, ...state.project.elements.map((element) => element.zIndex)) + 1;
          const element = createDesignElement(type, zIndex);
          if (point) {
            element.x = Math.round(point.x);
            element.y = Math.round(point.y);
          }
          return { ...withHistory(state, { ...state.project, elements: [...state.project.elements, element] }), selectedIds: [element.id] };
        }),
      addImageElement: (src) =>
        set((state) => {
          const zIndex = Math.max(0, ...state.project.elements.map((element) => element.zIndex)) + 1;
          const element = createDesignElement("image", zIndex);
          element.src = src;
          element.name = "Uploaded Image";
          element.x = 120;
          element.y = Math.max(120, Math.round((state.project.elements.at(-1)?.y ?? 80) + 80));
          return {
            ...withHistory(state, { ...state.project, elements: [...state.project.elements, element] }),
            selectedIds: [element.id]
          };
        }),
      updateElement: (id, patch) =>
        set((state) =>
          withHistory(state, {
            ...state.project,
            elements: state.project.elements.map((element) =>
              element.id === id ? { ...element, ...patch } : element
            )
          })
        ),
      updateElementStyles: (id, patch) =>
        set((state) =>
          withHistory(state, {
            ...state.project,
            elements: state.project.elements.map((element) =>
              element.id === id ? { ...element, styles: { ...element.styles, ...patch } } : element
            )
          })
        ),
      duplicateSelected: () =>
        set((state) => {
          const copies = state.project.elements
            .filter((element) => state.selectedIds.includes(element.id))
            .map((element, index) => ({
              ...structuredClone(element),
              id: createId(element.type),
              name: `${element.name} Copy`,
              x: element.x + 28,
              y: element.y + 28,
              zIndex: Math.max(...state.project.elements.map((item) => item.zIndex)) + index + 1
            }));
          return {
            ...withHistory(state, { ...state.project, elements: [...state.project.elements, ...copies] }),
            selectedIds: copies.map((copy) => copy.id)
          };
        }),
      deleteSelected: () =>
        set((state) => ({
          ...withHistory(state, {
            ...state.project,
            elements: state.project.elements.filter((element) => !state.selectedIds.includes(element.id))
          }),
          selectedIds: []
        })),
      bringForward: (id) =>
        set((state) =>
          withHistory(state, {
            ...state.project,
            elements: state.project.elements.map((element) =>
              element.id === id ? { ...element, zIndex: element.zIndex + 1 } : element
            )
          })
        ),
      sendBackward: (id) =>
        set((state) =>
          withHistory(state, {
            ...state.project,
            elements: state.project.elements.map((element) =>
              element.id === id ? { ...element, zIndex: Math.max(0, element.zIndex - 1) } : element
            )
          })
        ),
      renameElement: (id, name) =>
        set((state) =>
          withHistory(state, {
            ...state.project,
            elements: state.project.elements.map((element) =>
              element.id === id ? { ...element, name } : element
            )
          })
        ),
      toggleHidden: (id) =>
        set((state) =>
          withHistory(state, {
            ...state.project,
            elements: state.project.elements.map((element) =>
              element.id === id ? { ...element, hidden: !element.hidden } : element
            )
          })
        ),
      toggleLocked: (id) =>
        set((state) =>
          withHistory(state, {
            ...state.project,
            elements: state.project.elements.map((element) =>
              element.id === id ? { ...element, locked: !element.locked } : element
            )
          })
        ),
      setMode: (mode) =>
        set((state) =>
          withHistory(state, {
            ...state.project,
            mode,
            canvas: { ...state.project.canvas, width: widths[mode] }
          })
        ),
      updateCanvas: (patch) =>
        set((state) =>
          withHistory(state, {
            ...state.project,
            canvas: { ...state.project.canvas, ...patch }
          })
        ),
      toggleGrid: () =>
        set((state) => ({
          project: { ...state.project, canvas: { ...state.project.canvas, showGrid: !state.project.canvas.showGrid } }
        })),
      toggleSnap: () =>
        set((state) => ({
          project: { ...state.project, canvas: { ...state.project.canvas, snapToGrid: !state.project.canvas.snapToGrid } }
        })),
      loadProject: (project) => set({ project: stamp(project), selectedIds: [] }),
      saveProjectName: (name) =>
        set((state) => withHistory(state, { ...state.project, name: name || state.project.name })),
      undo: () =>
        set((state) => {
          const previous = state.history.at(-1);
          if (!previous) return state;
          return {
            project: previous,
            history: state.history.slice(0, -1),
            future: [state.project, ...state.future],
            selectedIds: []
          };
        }),
      redo: () =>
        set((state) => {
          const next = state.future[0];
          if (!next) return state;
          return {
            project: next,
            history: [...state.history, state.project],
            future: state.future.slice(1),
            selectedIds: []
          };
        })
    }),
    { name: "freeform-website-design-project" }
  )
);
