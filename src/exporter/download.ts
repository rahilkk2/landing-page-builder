"use client";

import JSZip from "jszip";
import type { BuilderProject } from "@/types/builder";
import { generateExportFiles } from "@/exporter/codegen";

export async function downloadProjectZip(project: BuilderProject) {
  const zip = new JSZip();
  const files = generateExportFiles(project);
  Object.entries(files).forEach(([path, content]) => zip.file(path, content));
  const blob = await zip.generateAsync({ type: "blob" });
  const url = URL.createObjectURL(blob);
  const anchor = document.createElement("a");
  anchor.href = url;
  anchor.download = `${project.name.toLowerCase().replace(/[^a-z0-9]+/g, "-")}-export.zip`;
  anchor.click();
  URL.revokeObjectURL(url);
}
