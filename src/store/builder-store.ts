"use client";

import { create } from "zustand";
import { persist } from "zustand/middleware";
import type { BuilderProject, DeviceMode, SectionItem, ThemeName } from "@/types/builder";
import { starterSections } from "@/templates/sections";
import { createId } from "@/utils/id";

type BuilderState = {
  project: BuilderProject;
  selectedId: string | null;
  device: DeviceMode;
  history: BuilderProject[];
  future: BuilderProject[];
  selectSection: (id: string | null) => void;
  setDevice: (device: DeviceMode) => void;
  addSection: (section: SectionItem, index?: number) => void;
  updateSection: (id: string, patch: Partial<SectionItem>) => void;
  updateSectionDeep: (id: string, patch: Partial<SectionItem["style"]>, key: "style") => void;
  updateTypography: (id: string, patch: Partial<SectionItem["typography"]>) => void;
  removeSection: (id: string) => void;
  duplicateSection: (id: string) => void;
  moveSection: (id: string, direction: "up" | "down") => void;
  setTheme: (theme: ThemeName) => void;
  saveProjectName: (name: string) => void;
  loadProject: (project: BuilderProject) => void;
  undo: () => void;
  redo: () => void;
};

const initialProject: BuilderProject = {
  id: createId("project"),
  name: "Premium Agency Website",
  updatedAt: new Date().toISOString(),
  theme: "dark-premium",
  sections: starterSections
};

function stamp(project: BuilderProject): BuilderProject {
  return { ...project, updatedAt: new Date().toISOString() };
}

function withHistory(state: BuilderState, project: BuilderProject) {
  return {
    project: stamp(project),
    history: [...state.history.slice(-30), state.project],
    future: []
  };
}

export const useBuilderStore = create<BuilderState>()(
  persist(
    (set, get) => ({
      project: initialProject,
      selectedId: initialProject.sections[1]?.id ?? null,
      device: "desktop",
      history: [],
      future: [],
      selectSection: (id) => set({ selectedId: id }),
      setDevice: (device) => set({ device }),
      addSection: (section, index) =>
        set((state) => {
          const sections = [...state.project.sections];
          sections.splice(index ?? sections.length, 0, section);
          return { ...withHistory(state, { ...state.project, sections }), selectedId: section.id };
        }),
      updateSection: (id, patch) =>
        set((state) =>
          withHistory(state, {
            ...state.project,
            sections: state.project.sections.map((section) =>
              section.id === id ? { ...section, ...patch } : section
            )
          })
        ),
      updateSectionDeep: (id, patch, key) =>
        set((state) =>
          withHistory(state, {
            ...state.project,
            sections: state.project.sections.map((section) =>
              section.id === id ? { ...section, [key]: { ...section[key], ...patch } } : section
            )
          })
        ),
      updateTypography: (id, patch) =>
        set((state) =>
          withHistory(state, {
            ...state.project,
            sections: state.project.sections.map((section) =>
              section.id === id
                ? { ...section, typography: { ...section.typography, ...patch } }
                : section
            )
          })
        ),
      removeSection: (id) =>
        set((state) => {
          const sections = state.project.sections.filter((section) => section.id !== id);
          return {
            ...withHistory(state, { ...state.project, sections }),
            selectedId: sections[0]?.id ?? null
          };
        }),
      duplicateSection: (id) =>
        set((state) => {
          const index = state.project.sections.findIndex((section) => section.id === id);
          if (index < 0) return state;
          const copy = structuredClone(state.project.sections[index]);
          copy.id = createId(copy.type);
          copy.name = `${copy.name} Copy`;
          const sections = [...state.project.sections];
          sections.splice(index + 1, 0, copy);
          return { ...withHistory(state, { ...state.project, sections }), selectedId: copy.id };
        }),
      moveSection: (id, direction) =>
        set((state) => {
          const index = state.project.sections.findIndex((section) => section.id === id);
          const target = direction === "up" ? index - 1 : index + 1;
          if (index < 0 || target < 0 || target >= state.project.sections.length) return state;
          const sections = [...state.project.sections];
          const [item] = sections.splice(index, 1);
          sections.splice(target, 0, item);
          return withHistory(state, { ...state.project, sections });
        }),
      setTheme: (theme) =>
        set((state) =>
          withHistory(state, {
            ...state.project,
            theme,
            sections: state.project.sections.map((section) => ({
              ...section,
              style: { ...section.style, theme }
            }))
          })
        ),
      saveProjectName: (name) =>
        set((state) => withHistory(state, { ...state.project, name: name || state.project.name })),
      loadProject: (project) => set({ project: stamp(project), selectedId: project.sections[0]?.id ?? null }),
      undo: () =>
        set((state) => {
          const previous = state.history.at(-1);
          if (!previous) return state;
          return {
            project: previous,
            history: state.history.slice(0, -1),
            future: [state.project, ...state.future],
            selectedId: previous.sections[0]?.id ?? null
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
            selectedId: next.sections[0]?.id ?? null
          };
        })
    }),
    {
      name: "private-ai-builder-project"
    }
  )
);
