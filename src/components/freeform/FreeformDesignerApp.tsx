"use client";

import { ElementSidebar } from "@/components/freeform/ElementSidebar";
import { FreeformCanvas } from "@/components/freeform/FreeformCanvas";
import { FreeformTopbar } from "@/components/freeform/FreeformTopbar";
import { PropertiesPanel } from "@/components/freeform/PropertiesPanel";
import { useDesignShortcuts } from "@/hooks/use-design-shortcuts";

export function FreeformDesignerApp() {
  useDesignShortcuts();

  return (
    <div className="h-screen overflow-hidden bg-[#0f1117] text-white">
      <FreeformTopbar />
      <div className="flex">
        <ElementSidebar />
        <FreeformCanvas />
        <PropertiesPanel />
      </div>
    </div>
  );
}
