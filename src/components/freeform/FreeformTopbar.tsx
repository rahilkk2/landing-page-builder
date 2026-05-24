"use client";

import { useRef } from "react";
import {
  Copy,
  Download,
  Eye,
  EyeOff,
  FolderOpen,
  Grid2X2,
  Layers,
  Monitor,
  Redo2,
  Save,
  Smartphone,
  Tablet,
  Trash2,
  Undo2,
  ZoomIn,
  ZoomOut
} from "lucide-react";
import { downloadFreeformZip } from "@/exporter/freeform/download";
import { useDesignStore } from "@/store/design-store";
import type { DesignProject, ResponsiveMode } from "@/types/design";

export function FreeformTopbar() {
  const fileInput = useRef<HTMLInputElement>(null);
  const {
    project,
    zoom,
    preview,
    selectedIds,
    saveProjectName,
    setZoom,
    setMode,
    setPreview,
    toggleGrid,
    toggleSnap,
    duplicateSelected,
    deleteSelected,
    undo,
    redo,
    loadProject
  } = useDesignStore();

  function saveJson() {
    const blob = new Blob([JSON.stringify(project, null, 2)], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const anchor = document.createElement("a");
    anchor.href = url;
    anchor.download = `${project.name.toLowerCase().replace(/[^a-z0-9]+/g, "-")}.json`;
    anchor.click();
    URL.revokeObjectURL(url);
  }

  async function loadJson(file: File) {
    loadProject(JSON.parse(await file.text()) as DesignProject);
  }

  return (
    <header className="flex h-14 shrink-0 items-center justify-between border-b border-white/10 bg-[#0f1117] px-3 text-white">
      <div className="flex items-center gap-3">
        <div className="grid h-9 w-9 place-items-center rounded-xl bg-blue-500 text-white shadow-[0_0_30px_rgba(59,130,246,.35)]">
          <Layers size={18} />
        </div>
        <div>
          <input
            value={project.name}
            onChange={(event) => saveProjectName(event.target.value)}
            className="w-56 bg-transparent text-sm font-semibold outline-none"
          />
          <div className="text-[11px] text-white/35">Freeform visual website canvas</div>
        </div>
      </div>

      <div className="flex items-center gap-1">
        <IconButton title="Undo" onClick={undo} icon={<Undo2 size={16} />} />
        <IconButton title="Redo" onClick={redo} icon={<Redo2 size={16} />} />
        <Divider />
        <ModeButton mode="desktop" active={project.mode === "desktop"} onClick={setMode} icon={<Monitor size={16} />} />
        <ModeButton mode="tablet" active={project.mode === "tablet"} onClick={setMode} icon={<Tablet size={16} />} />
        <ModeButton mode="mobile" active={project.mode === "mobile"} onClick={setMode} icon={<Smartphone size={16} />} />
        <Divider />
        <IconButton title="Zoom out" onClick={() => setZoom(zoom - 0.1)} icon={<ZoomOut size={16} />} />
        <div className="w-14 text-center text-xs text-white/70">{Math.round(zoom * 100)}%</div>
        <IconButton title="Zoom in" onClick={() => setZoom(zoom + 0.1)} icon={<ZoomIn size={16} />} />
        <Divider />
        <IconButton title="Grid" onClick={toggleGrid} icon={<Grid2X2 size={16} />} active={project.canvas.showGrid} />
        <button
          onClick={toggleSnap}
          className={`h-9 rounded-lg border px-3 text-xs font-medium transition ${
            project.canvas.snapToGrid ? "border-blue-400/70 bg-blue-500/10 text-blue-200" : "border-white/10 text-white/55 hover:text-white"
          }`}
        >
          Snap
        </button>
      </div>

      <div className="flex items-center gap-2">
        <input
          ref={fileInput}
          type="file"
          accept="application/json"
          className="hidden"
          onChange={(event) => event.target.files?.[0] && loadJson(event.target.files[0])}
        />
        <IconButton title="Duplicate" onClick={duplicateSelected} icon={<Copy size={16} />} disabled={!selectedIds.length} />
        <IconButton title="Delete" onClick={deleteSelected} icon={<Trash2 size={16} />} disabled={!selectedIds.length} />
        <IconButton title="Load" onClick={() => fileInput.current?.click()} icon={<FolderOpen size={16} />} />
        <IconButton title="Save" onClick={saveJson} icon={<Save size={16} />} />
        <button
          onClick={() => setPreview(!preview)}
          className="inline-flex h-9 items-center gap-2 rounded-lg border border-white/10 bg-white/[0.04] px-3 text-xs font-medium text-white/72 transition hover:border-blue-400/60 hover:text-white"
        >
          {preview ? <EyeOff size={16} /> : <Eye size={16} />}
          Preview
        </button>
        <button
          onClick={() => downloadFreeformZip(project)}
          className="inline-flex h-9 items-center gap-2 rounded-lg bg-blue-500 px-3 text-xs font-semibold text-white transition hover:bg-blue-400"
        >
          <Download size={16} />
          Export React
        </button>
      </div>
    </header>
  );
}

function Divider() {
  return <div className="mx-2 h-7 w-px bg-white/10" />;
}

function IconButton({
  title,
  icon,
  onClick,
  active,
  disabled
}: {
  title: string;
  icon: React.ReactNode;
  onClick: () => void;
  active?: boolean;
  disabled?: boolean;
}) {
  return (
    <button
      title={title}
      onClick={onClick}
      disabled={disabled}
      className={`grid h-9 w-9 place-items-center rounded-lg border transition disabled:cursor-not-allowed disabled:opacity-35 ${
        active ? "border-blue-400/70 bg-blue-500/10 text-blue-200" : "border-white/10 text-white/58 hover:border-blue-400/60 hover:text-white"
      }`}
    >
      {icon}
    </button>
  );
}

function ModeButton({
  mode,
  active,
  icon,
  onClick
}: {
  mode: ResponsiveMode;
  active: boolean;
  icon: React.ReactNode;
  onClick: (mode: ResponsiveMode) => void;
}) {
  return (
    <button
      title={mode}
      onClick={() => onClick(mode)}
      className={`grid h-9 w-9 place-items-center rounded-lg border capitalize transition ${
        active ? "border-blue-400/70 bg-blue-500/10 text-blue-200" : "border-white/10 text-white/58 hover:border-blue-400/60 hover:text-white"
      }`}
    >
      {icon}
    </button>
  );
}
