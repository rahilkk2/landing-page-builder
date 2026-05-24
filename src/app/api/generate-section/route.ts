import { NextResponse } from "next/server";
import OpenAI from "openai";
import { normalizeGeneratedSection } from "@/ai/normalize";

export async function POST(request: Request) {
  const { prompt } = (await request.json()) as { prompt?: string };

  if (!prompt?.trim()) {
    return NextResponse.json({ error: "Prompt is required." }, { status: 400 });
  }

  if (!process.env.OPENAI_API_KEY) {
    return NextResponse.json({
      section: normalizeGeneratedSection({
        name: "Local AI Placeholder",
        eyebrow: "AI Draft",
        heading: prompt,
        subheading:
          "Add OPENAI_API_KEY to .env.local to generate fully custom premium sections from prompts."
      })
    });
  }

  const client = new OpenAI({ apiKey: process.env.OPENAI_API_KEY });
  const completion = await client.chat.completions.create({
    model: "gpt-4o-mini",
    response_format: { type: "json_object" },
    messages: [
      {
        role: "system",
        content:
          "You generate JSON configs for a private premium agency website builder. Return only JSON matching a SectionItem partial: type, name, eyebrow, heading, subheading, primaryAction, secondaryAction, items, style, typography, animation. Use tasteful premium copy and modern responsive-friendly content."
      },
      { role: "user", content: prompt }
    ]
  });

  const raw = completion.choices[0]?.message.content ?? "{}";
  const parsed = JSON.parse(raw);
  return NextResponse.json({ section: normalizeGeneratedSection(parsed) });
}
