import { NextResponse } from "next/server";
import { generateExportFiles } from "@/exporter/codegen";
import type { BuilderProject } from "@/types/builder";

export async function POST(request: Request) {
  const { project, repo } = (await request.json()) as { project?: BuilderProject; repo?: string };
  const token = process.env.GITHUB_TOKEN;
  const owner = process.env.GITHUB_OWNER;

  if (!project || !repo) {
    return NextResponse.json({ error: "Project and repo are required." }, { status: 400 });
  }
  if (!token || !owner) {
    return NextResponse.json(
      { error: "Set GITHUB_TOKEN and GITHUB_OWNER in .env.local before exporting." },
      { status: 400 }
    );
  }

  const headers = {
    Authorization: `Bearer ${token}`,
    Accept: "application/vnd.github+json",
    "X-GitHub-Api-Version": "2022-11-28"
  };

  const create = await fetch("https://api.github.com/user/repos", {
    method: "POST",
    headers,
    body: JSON.stringify({ name: repo, private: true, auto_init: false })
  });

  if (!create.ok && create.status !== 422) {
    return NextResponse.json({ error: await create.text() }, { status: 500 });
  }

  const files = generateExportFiles(project);
  for (const [path, content] of Object.entries(files)) {
    const encoded = Buffer.from(content).toString("base64");
    const upload = await fetch(`https://api.github.com/repos/${owner}/${repo}/contents/${path}`, {
      method: "PUT",
      headers,
      body: JSON.stringify({
        message: `Export ${project.name}`,
        content: encoded
      })
    });
    if (!upload.ok) {
      return NextResponse.json({ error: await upload.text() }, { status: 500 });
    }
  }

  return NextResponse.json({ url: `https://github.com/${owner}/${repo}` });
}
