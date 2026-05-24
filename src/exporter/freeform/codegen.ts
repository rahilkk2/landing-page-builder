import type { DesignElement, DesignProject } from "@/types/design";

function esc(value = "") {
  return value.replace(/\\/g, "\\\\").replace(/`/g, "\\`").replace(/\$/g, "\\$");
}

function componentName(value: string) {
  const name = value
    .replace(/[^a-zA-Z0-9 ]/g, "")
    .split(" ")
    .filter(Boolean)
    .map((part) => part.charAt(0).toUpperCase() + part.slice(1))
    .join("");
  return name || "DesignedElement";
}

function clusterElements(elements: DesignElement[]) {
  const visible = elements.filter((element) => !element.hidden).sort((a, b) => a.y - b.y || a.x - b.x);
  const rows: DesignElement[][] = [];
  for (const element of visible) {
    const row = rows.find((items) => Math.abs(items[0].y - element.y) < 90);
    if (row) row.push(element);
    else rows.push([element]);
  }
  return rows.map((row) => row.sort((a, b) => a.x - b.x));
}

function styleObject(element: DesignElement) {
  return `{
    background: "${element.styles.gradient || element.styles.background}",
    color: "${element.styles.color}",
    borderColor: "${element.styles.borderColor}",
    borderWidth: ${element.styles.borderWidth},
    borderRadius: ${element.styles.borderRadius},
    opacity: ${element.styles.opacity},
    filter: "${element.styles.blur ? `blur(${element.styles.blur}px)` : "none"}",
    boxShadow: "${element.styles.shadow}",
    fontFamily: "${element.styles.fontFamily}",
    fontSize: ${element.styles.fontSize},
    fontWeight: ${element.styles.fontWeight},
    fontStyle: "${element.styles.italic ? "italic" : "normal"}",
    textAlign: "${element.styles.textAlign}",
    letterSpacing: ${element.styles.letterSpacing},
    lineHeight: ${element.styles.lineHeight},
    padding: ${element.styles.padding}
  }`;
}

function motionInitial(element: DesignElement) {
  if (element.animation === "fade") return "{ opacity: 0 }";
  if (element.animation === "slide") return "{ opacity: 0, y: 20 }";
  if (element.animation === "scale") return "{ opacity: 0, scale: 0.96 }";
  return "{ opacity: 1 }";
}

function renderElement(element: DesignElement) {
  const className =
    element.type === "button"
      ? "inline-flex items-center justify-center"
      : element.type === "image"
        ? "overflow-hidden"
        : "whitespace-pre-wrap";
  const hover = element.animation === "hover-lift" ? " whileHover={{ y: -4 }}" : "";

  if (element.type === "image") {
    return `<motion.div initial={${motionInitial(element)}} whileInView={{ opacity: 1, y: 0, scale: 1 }} viewport={{ once: true }}${hover} className="${className}" style={${styleObject(element)}}>
              <img src="${element.src ?? ""}" alt="${esc(element.name)}" className="h-full w-full object-cover" />
            </motion.div>`;
  }

  return `<motion.div initial={${motionInitial(element)}} whileInView={{ opacity: 1, y: 0, scale: 1 }} viewport={{ once: true }}${hover} className="${className}" style={${styleObject(element)}}>
              {\`${esc(element.content)}\`}
            </motion.div>`;
}

export function generateFreeformExportFiles(project: DesignProject) {
  const rows = clusterElements(project.elements);
  const page = `"use client";

import { motion } from "framer-motion";

export default function Home() {
  return (
    <main className="min-h-screen bg-white text-slate-950">
      <section className="mx-auto flex min-h-screen max-w-7xl flex-col gap-8 px-6 py-8 md:px-10">
        ${rows
          .map((row) => {
            const grid = row.length > 1 ? `grid gap-6 md:grid-cols-${Math.min(row.length, 4)}` : "flex";
            return `<div className="${grid}">
          ${row.map(renderElement).join("\n          ")}
        </div>`;
          })
          .join("\n        ")}
      </section>
    </main>
  );
}
`;

  return {
    "package.json": JSON.stringify(
      {
        name: project.name.toLowerCase().replace(/[^a-z0-9]+/g, "-"),
        private: true,
        scripts: { dev: "next dev", build: "next build", start: "next start" },
        dependencies: {
          "framer-motion": "latest",
          next: "latest",
          react: "latest",
          "react-dom": "latest"
        },
        devDependencies: {
          "@types/node": "latest",
          "@types/react": "latest",
          "@types/react-dom": "latest",
          autoprefixer: "latest",
          postcss: "latest",
          tailwindcss: "latest",
          typescript: "latest"
        }
      },
      null,
      2
    ),
    "app/page.tsx": page,
    "app/layout.tsx": `import "./globals.css";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "${esc(project.name)}",
  description: "Clean React and Tailwind export from a freeform website design canvas."
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
`,
    "app/globals.css": `@tailwind base;
@tailwind components;
@tailwind utilities;

* { box-sizing: border-box; }
body { margin: 0; background: white; }
`,
    "tailwind.config.ts": `import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}"],
  theme: { extend: {} },
  plugins: []
};

export default config;
`,
    "postcss.config.mjs": `const config = {
  plugins: { tailwindcss: {}, autoprefixer: {} }
};

export default config;
`,
    "README.md": `# ${project.name}

This export converts the freeform canvas into responsive React/Tailwind rows and grids. Review spacing after export for final production polish.
`
  };
}
