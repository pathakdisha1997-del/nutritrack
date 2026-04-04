import { GoogleGenerativeAI } from "@google/generative-ai";
import { NextResponse } from "next/server";

interface GeminiPayload {
  mode: "diet-summary" | "meal-feedback" | "food-qa" | "paragraph-summary";
  prompt: string;
  context?: string;
}

const inMemoryRateMap = new Map<string, { count: number; ts: number }>();

const getClientIp = (request: Request) =>
  request.headers.get("x-forwarded-for")?.split(",")[0].trim() ?? "local";

const fallbackText: Record<GeminiPayload["mode"], string> = {
  "diet-summary": "Your plan aligns calories with your goal. Keep protein high in breakfast and lunch to improve satiety.",
  "meal-feedback": "Your meal log is captured. Try balancing carbs with a protein source in your next meal.",
  "food-qa": "I could not reach AI at the moment. Please retry in a few seconds.",
  "paragraph-summary": "Summary unavailable right now. Please try again shortly.",
};

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as GeminiPayload;
    if (!body.prompt || !body.mode) {
      return NextResponse.json({ error: "Invalid request payload" }, { status: 400 });
    }

    const client = getClientIp(request);
    const now = Date.now();
    const state = inMemoryRateMap.get(client);

    if (state && now - state.ts < 60_000 && state.count > 25) {
      return NextResponse.json({ error: "Rate limit exceeded" }, { status: 429 });
    }

    if (!state || now - state.ts > 60_000) {
      inMemoryRateMap.set(client, { count: 1, ts: now });
    } else {
      inMemoryRateMap.set(client, { count: state.count + 1, ts: state.ts });
    }

    const key = process.env.GEMINI_API_KEY;
    if (!key) {
      return NextResponse.json({ text: fallbackText[body.mode], fallback: true });
    }

    const clientApi = new GoogleGenerativeAI(key);
    const model = clientApi.getGenerativeModel({ model: "gemini-1.5-flash" });

    const enrichedPrompt = [
      "You are NutriTrack AI, a friendly nutrition coach.",
      "Give practical, concise, and safe nutrition advice.",
      `Mode: ${body.mode}`,
      `Instruction: ${body.prompt}`,
      body.context ? `Context: ${body.context}` : "",
    ]
      .filter(Boolean)
      .join("\n\n");

    const result = await model.generateContent(enrichedPrompt);
    const text = result.response.text();

    return NextResponse.json({ text });
  } catch {
    return NextResponse.json(
      { text: "NutriTrack AI is temporarily unavailable. Please retry.", fallback: true },
      { status: 200 },
    );
  }
}
