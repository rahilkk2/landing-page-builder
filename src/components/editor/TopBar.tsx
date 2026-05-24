"use client";

import { useRef, useState } from "react";
import {
  Bot,
  Code2,
  Github,
  Laptop,
  Loader2,
  Monitor,
  Redo2,
  Save,
  Smartphone,
  Tablet,
  Undo2
} from "lucide-react";
import { downloadProjectZip } from "@/exporter/download";
import { useBuilderStore } from "@/store/builder-store";
import type { BuilderProject, DeviceMode, SectionItem } from "@/types/builder";

export function TopBar() {
  const fileInput = useRef<HTMLInputElement>(null);
  const [aiOpen, setAiOpen] = useState(false);
  const [githubOpen, setGithubOpen] = useState(false);
  const { project, device, setDevice, loadProject, undo, redo, saveProjectName } = useBuilderStore();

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
    const text = await file.text();
    loadProject(JSON.parse(text) as BuilderProject);
  }

  return (
    <header className="flex h-16 shrink-0 items-center justify-between border-b border-white/10 bg-[#0d0d0d]/95 px-4 backdrop-blur-xl">
      <div className="flex items-center gap-3">
        <div className="grid h-9 w-9 place-items-center rounded-lg border border-gold/35 bg-gold/10 text-gold">
          <Code2 size={18} />
        </div>
        <div>
          <input
            value={project.name}
            onChange={(event) => saveProjectName(event.target.value)}
            className="w-64 bg-transparent text-sm font-semibold text-white outline-none"
          />
          <div className="text-[11px] text-white/35">Local-first premium agency builder</div>
        </div>
      </div>

      <div className="flex items-center gap-2">
        <ToolbarButton title="Undo" icon={<Undo2 size={16} />} onClick={undo} />
        <ToolbarButton title="Redo" icon={<Redo2 size={16} />} onClick={redo} />
        <div className="mx-1 h-7 w-px bg-white/10" />
        <DeviceButton active={device === "desktop"} title="Desktop" onClick={() => setDevice("desktop")} icon={<Monitor size={16} />} />
        <DeviceButton active={device === "tablet"} title="Tablet" onClick={() => setDevice("tablet")} icon={<Tablet size={16} />} />
        <DeviceButton active={device === "mobile"} title="Mobile" onClick={() => setDevice("mobile")} icon={<Smartphone size={16} />} />
      </div>

      <div className="flex items-center gap-2">
        <input
          ref={fileInput}
          type="file"
          accept="application/json"
          className="hidden"
          onChange={(event) => event.target.files?.[0] && loadJson(event.target.files[0])}
        />
        <ToolbarButton title="Load JSON" icon={<Laptop size={16} />} onClick={() => fileInput.current?.click()} />
        <ToolbarButton title="Save Project" icon={<Save size={16} />} onClick={saveJson} />
        <ActionButton icon={<Bot size={16} />} onClick={() => setAiOpen(true)}>
          AI Generate
        </ActionButton>
        <ActionButton icon={<Code2 size={16} />} onClick={() => downloadProjectZip(project)}>
          Export Code
        </ActionButton>
        <ActionButton icon={<Github size={16} />} onClick={() => setGithubOpen(true)}>
          GitHub Export
        </ActionButton>
      </div>
      {aiOpen && <AiModal onClose={() => setAiOpen(false)} />}
      {githubOpen && <GithubModal onClose={() => setGithubOpen(false)} />}
    </header>
  );
}

function ToolbarButton({ title, icon, onClick }: { title: string; icon: React.ReactNode; onClick: () => void }) {
  return (
    <button
      title={title}
      onClick={onClick}
      className="grid h-9 w-9 place-items-center rounded-lg border border-white/10 text-white/62 transition hover:border-gold/60 hover:text-gold"
    >
      {icon}
    </button>
  );
}

function DeviceButton({ title, icon, onClick, active }: { title: string; icon: React.ReactNode; onClick: () => void; active: boolean }) {
  return (
    <button
      title={title}
      onClick={onClick}
      className={`grid h-9 w-9 place-items-center rounded-lg border transition ${
        active ? "border-gold/70 bg-gold/10 text-gold" : "border-white/10 text-white/55 hover:border-white/25"
      }`}
    >
      {icon}
    </button>
  );
}

function ActionButton({ children, icon, onClick }: { children: React.ReactNode; icon: React.ReactNode; onClick: () => void }) {
  return (
    <button
      onClick={onClick}
      className="inline-flex h-9 items-center gap-2 rounded-lg border border-white/10 bg-white/[0.04] px-3 text-xs font-medium text-white/80 transition hover:border-gold/60 hover:text-white"
    >
      {icon}
      {children}
    </button>
  );
}

function AiModal({ onClose }: { onClose: () => void }) {
  const [prompt, setPrompt] = useState("Create a premium luxury hero section for a digital agency");
  const [loading, setLoading] = useState(false);
  const addSection = useBuilderStore((state) => state.addSection);

  async function generate() {
    setLoading(true);
    const response = await fetch("/api/generate-section", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ prompt })
    });
    const data = (await response.json()) as { section: SectionItem };
    addSection(data.section);
    setLoading(false);
    onClose();
  }

  return (
    <Modal title="AI Generate Section" onClose={onClose}>
      <textarea
        value={prompt}
        onChange={(event) => setPrompt(event.target.value)}
        rows={5}
        className="w-full resize-none rounded-lg border border-white/10 bg-[#111] p-3 text-sm text-white outline-none focus:border-gold/60"
      />
      <button
        onClick={generate}
        disabled={loading}
        className="mt-4 inline-flex h-10 items-center gap-2 rounded-lg bg-gold px-4 text-sm font-semibold text-black transition hover:bg-[#d8ad45] disabled:opacity-60"
      >
        {loading && <Loader2 size={16} className="animate-spin" />}
        Insert Into Canvas
      </button>
    </Modal>
  );
}

function GithubModal({ onClose }: { onClose: () => void }) {
  const project = useBuilderStore((state) => state.project);
  const [repo, setRepo] = useState(project.name.toLowerCase().replace(/[^a-z0-9]+/g, "-"));
  const [status, setStatus] = useState("");
  const [loading, setLoading] = useState(false);

  async function push() {
    setLoading(true);
    setStatus("Creating repository and pushing generated files...");
    const response = await fetch("/api/github-export", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ project, repo })
    });
    const data = await response.json();
    setLoading(false);
    setStatus(response.ok ? `Exported to ${data.url}` : data.error ?? "GitHub export failed.");
  }

  return (
    <Modal title="GitHub Export" onClose={onClose}>
      <p className="mb-3 text-sm leading-6 text-white/55">
        Add GITHUB_TOKEN and GITHUB_OWNER to .env.local, then push a clean generated Next/Tailwind codebase.
      </p>
      <input
        value={repo}
        onChange={(event) => setRepo(event.target.value)}
        className="w-full rounded-lg border border-white/10 bg-[#111] px-3 py-2 text-sm text-white outline-none focus:border-gold/60"
      />
      <button
        onClick={push}
        disabled={loading}
        className="mt-4 inline-flex h-10 items-center gap-2 rounded-lg bg-gold px-4 text-sm font-semibold text-black transition hover:bg-[#d8ad45] disabled:opacity-60"
      >
        {loading && <Loader2 size={16} className="animate-spin" />}
        Push Export
      </button>
      {status && <p className="mt-3 text-sm text-white/55">{status}</p>}
    </Modal>
  );
}

function Modal({ title, children, onClose }: { title: string; children: React.ReactNode; onClose: () => void }) {
  return (
    <div className="fixed inset-0 z-50 grid place-items-center bg-black/70 p-4 backdrop-blur">
      <div className="w-full max-w-lg rounded-2xl border border-white/10 bg-[#161616] p-5 shadow-panel">
        <div className="mb-4 flex items-center justify-between">
          <h2 className="text-base font-semibold text-white">{title}</h2>
          <button onClick={onClose} className="rounded-lg border border-white/10 px-3 py-1 text-xs text-white/60 hover:text-white">
            Close
          </button>
        </div>
        {children}
      </div>
    </div>
  );
}
