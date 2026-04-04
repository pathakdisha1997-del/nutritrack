import { sleep } from "@/lib/utils";

export type GeminiMode = "diet-summary" | "meal-feedback" | "food-qa" | "paragraph-summary";

interface GeminiRequest {
  mode: GeminiMode;
  prompt: string;
  context?: string;
}

export const callGeminiWithRetry = async (
  payload: GeminiRequest,
  retries = 3,
): Promise<string> => {
  let lastError: unknown;

  for (let attempt = 0; attempt < retries; attempt += 1) {
    try {
      const response = await fetch("/api/gemini", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      if (!response.ok) {
        throw new Error(`Gemini request failed with status ${response.status}`);
      }

      const data = (await response.json()) as { text?: string };
      if (!data.text) {
        throw new Error("Empty Gemini response");
      }

      return data.text;
    } catch (error) {
      lastError = error;
      if (attempt < retries - 1) {
        await sleep(1000 * 2 ** attempt);
      }
    }
  }

  throw lastError;
};
