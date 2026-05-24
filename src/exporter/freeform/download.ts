"use client";

import JSZip from "jszip";
import { generateFreeformExportFiles } from "@/exporter/freeform/codegen";
import type { DesignProject } from "@/types/design";

export async function downloadFreeformZip(project: DesignProject) {
  const zip = new JSZip();
  Object.entries(generateFreeformExportFiles(project)).forEach(([path, content]) => {
    zip.file(path, content);
  });
  const blob = await zip.generateAsync({ type: "blob" });
  const url = URL.createObjectURL(blob);
  const anchor = document.createElement("a");
  anchor.href = url;
  anchor.download = `${project.name.toLowerCase().replace(/[^a-z0-9]+/g, "-")}-react-export.zip`;
  anchor.click();
  URL.revokeObjectURL(url);
}
