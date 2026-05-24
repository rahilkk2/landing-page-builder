"use client";

import dynamic from "next/dynamic";
import { Canvas } from "@/components/editor/Canvas";
import { LeftSidebar } from "@/components/editor/LeftSidebar";
import { RightSidebar } from "@/components/editor/RightSidebar";
import { TopBar } from "@/components/editor/TopBar";
import { useKeyboardShortcuts } from "@/hooks/use-keyboard-shortcuts";

const GrapesEngine = dynamic(() => import("@/components/editor/GrapesEngine").then((mod) => mod.GrapesEngine), {
  ssr: false
});

export function BuilderApp() {
  useKeyboardShortcuts();

  return (
    <div className="h-screen overflow-hidden bg-ink text-white">
      <TopBar />
      <div className="flex">
        <LeftSidebar />
        <Canvas />
        <RightSidebar />
      </div>
      <GrapesEngine />
    </div>
  );
}
