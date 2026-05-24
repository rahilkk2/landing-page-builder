import type { BuilderProject, SectionItem } from "@/types/builder";

function esc(value = "") {
  return value.replace(/\\/g, "\\\\").replace(/`/g, "\\`").replace(/\$/g, "\\$");
}

function componentName(section: SectionItem, index: number) {
  const base = section.name
    .replace(/[^a-zA-Z0-9 ]/g, "")
    .split(" ")
    .filter(Boolean)
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
    .join("");
  return `${base || section.type}${index + 1}`;
}

function sectionData(section: SectionItem) {
  return `{
  eyebrow: \`${esc(section.eyebrow)}\`,
  heading: \`${esc(section.heading)}\`,
  subheading: \`${esc(section.subheading ?? section.body ?? "")}\`,
  primaryAction: \`${esc(section.primaryAction)}\`,
  secondaryAction: \`${esc(section.secondaryAction)}\`,
  items: ${JSON.stringify(section.items ?? [], null, 2)}
}`;
}

function motionPreset(animation: SectionItem["animation"]) {
  const presets = {
    "fade-up": "{ opacity: 0, y: 28 }",
    "fade-left": "{ opacity: 0, x: -28 }",
    "fade-right": "{ opacity: 0, x: 28 }",
    "scale-in": "{ opacity: 0, scale: 0.96 }",
    parallax: "{ opacity: 0, y: 42 }",
    "hover-lift": "{ opacity: 0, y: 18 }",
    "glow-hover": "{ opacity: 0 }",
    "smooth-reveal": "{ opacity: 0, filter: 'blur(8px)' }"
  };
  return presets[animation];
}

function renderComponent(section: SectionItem, index: number) {
  const name = componentName(section, index);
  const align =
    section.style.align === "center"
      ? "items-center text-center"
      : section.style.align === "right"
        ? "items-end text-right"
        : "items-start text-left";
  const shadow =
    section.style.shadow === "glow"
      ? "shadow-[0_0_42px_rgba(199,155,44,.18)]"
      : section.style.shadow === "premium"
        ? "shadow-2xl"
        : section.style.shadow === "soft"
          ? "shadow-xl"
          : "";

  return `import { motion } from "framer-motion";

const content = ${sectionData(section)};

export function ${name}() {
  return (
    <motion.section
      initial={${motionPreset(section.animation)}}
      whileInView={{ opacity: 1, x: 0, y: 0, scale: 1, filter: "blur(0px)" }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
      className="overflow-hidden border border-white/10 ${shadow}"
      style={{
        background: "${section.style.gradient ?? section.style.background}",
        color: "${section.style.foreground}",
        borderRadius: ${section.style.radius},
        padding: "${section.style.paddingY}px ${section.style.paddingX}px"
      }}
    >
      <div className="mx-auto flex max-w-6xl flex-col gap-7 ${align}">
        {content.eyebrow && (
          <p className="text-xs font-semibold uppercase tracking-[0.28em] text-[#c79b2c]">
            {content.eyebrow}
          </p>
        )}
        <h2 className="max-w-4xl text-pretty text-4xl font-semibold leading-[0.98] tracking-normal md:text-6xl">
          {content.heading}
        </h2>
        {content.subheading && (
          <p className="max-w-2xl text-base leading-8 text-white/68 md:text-lg">
            {content.subheading}
          </p>
        )}
        {(content.primaryAction || content.secondaryAction) && (
          <div className="flex flex-wrap gap-3">
            {content.primaryAction && (
              <a href="#contact" className="rounded-full bg-[#c79b2c] px-6 py-3 text-sm font-semibold text-black transition hover:-translate-y-0.5 hover:bg-[#d8ad45]">
                {content.primaryAction}
              </a>
            )}
            {content.secondaryAction && (
              <a href="#work" className="rounded-full border border-white/15 px-6 py-3 text-sm font-semibold text-white transition hover:border-[#c79b2c]/60">
                {content.secondaryAction}
              </a>
            )}
          </div>
        )}
        {content.items?.length > 0 && (
          <div className="grid w-full gap-4 pt-4 md:grid-cols-3">
            {content.items.map((item) => (
              <article key={item.title} className="rounded-2xl border border-white/10 bg-white/[0.045] p-5 backdrop-blur transition hover:-translate-y-1 hover:border-[#c79b2c]/40">
                <div className="mb-3 flex items-center justify-between gap-3">
                  <h3 className="text-lg font-semibold">{item.title}</h3>
                  {item.price && <span className="text-xl font-semibold text-[#c79b2c]">{item.price}</span>}
                  {item.meta && <span className="text-xs uppercase tracking-[0.22em] text-[#c79b2c]">{item.meta}</span>}
                </div>
                <p className="text-sm leading-6 text-white/62">{item.text}</p>
              </article>
            ))}
          </div>
        )}
      </div>
    </motion.section>
  );
}
`;
}

export function generateExportFiles(project: BuilderProject) {
  const names = project.sections.map(componentName);
  const componentFiles = Object.fromEntries(
    project.sections.map((section, index) => [
      `components/sections/${names[index]}.tsx`,
      renderComponent(section, index)
    ])
  );

  const page = `"use client";

${names.map((name) => `import { ${name} } from "@/components/sections/${name}";`).join("\n")}

export default function Home() {
  return (
    <main className="min-h-screen bg-[#0d0d0d] px-3 py-3 text-white md:px-6 md:py-6">
      <div className="mx-auto flex max-w-7xl flex-col gap-4">
${names.map((name) => `        <${name} />`).join("\n")}
      </div>
    </main>
  );
}
`;

  return {
    "package.json": JSON.stringify(
      {
        scripts: { dev: "next dev", build: "next build", start: "next start" },
        dependencies: {
          "@types/node": "latest",
          "@types/react": "latest",
          "@types/react-dom": "latest",
          autoprefixer: "latest",
          "framer-motion": "latest",
          next: "latest",
          postcss: "latest",
          react: "latest",
          "react-dom": "latest",
          tailwindcss: "latest",
          typescript: "latest"
        },
        devDependencies: {}
      },
      null,
      2
    ),
    "app/page.tsx": page,
    "app/layout.tsx": `import "./globals.css";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "${esc(project.name)}",
  description: "A premium agency website generated with a private AI website builder."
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

* {
  box-sizing: border-box;
}

body {
  margin: 0;
  background: #0d0d0d;
  color: white;
}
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
  plugins: {
    tailwindcss: {},
    autoprefixer: {}
  }
};

export default config;
`,
    "tsconfig.json": JSON.stringify(
      {
        compilerOptions: {
          target: "ES2017",
          lib: ["dom", "dom.iterable", "esnext"],
          allowJs: false,
          skipLibCheck: true,
          strict: true,
          noEmit: true,
          esModuleInterop: true,
          module: "esnext",
          moduleResolution: "bundler",
          resolveJsonModule: true,
          isolatedModules: true,
          jsx: "preserve",
          incremental: true,
          paths: { "@/*": ["./*"] }
        },
        include: ["next-env.d.ts", "**/*.ts", "**/*.tsx", ".next/types/**/*.ts"],
        exclude: ["node_modules"]
      },
      null,
      2
    ),
    "README.md": `# ${project.name}

Clean React + Tailwind export generated from the private AI website builder.

## Run locally

\`\`\`bash
npm install
npm run dev
\`\`\`
`,
    ...componentFiles
  };
}
