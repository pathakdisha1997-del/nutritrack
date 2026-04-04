"use client";

import { useState } from "react";

import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { callGeminiWithRetry } from "@/lib/gemini";

export default function SummarizePage() {
  const [input, setInput] = useState("");
  const [output, setOutput] = useState("");
  const [loading, setLoading] = useState(false);
  const [question, setQuestion] = useState("");
  const [answer, setAnswer] = useState("");
  const [qaLoading, setQaLoading] = useState(false);

  return (
    <div className="space-y-5">
      <h1 className="text-3xl font-black text-ink">AI Paragraph Summarizer</h1>
      <Card>
        <textarea
          value={input}
          onChange={(event) => setInput(event.target.value)}
          className="min-h-52 w-full rounded-xl border border-border bg-background px-3 py-3 text-sm"
          placeholder="Paste any nutrition article or diet advice here..."
        />
        <div className="mt-3 flex gap-2">
          <Button
            onClick={async () => {
              if (!input.trim()) return;
              setLoading(true);
              try {
                const summary = await callGeminiWithRetry({
                  mode: "paragraph-summary",
                  prompt: "Summarize this in 3 to 5 practical bullet points.",
                  context: input,
                });
                setOutput(summary);
              } catch {
                setOutput("Unable to fetch AI summary right now. Please try again later.");
              } finally {
                setLoading(false);
              }
            }}
          >
            {loading ? "Summarizing..." : "Summarize"}
          </Button>
        </div>
      </Card>

      <Card>
        <h2 className="text-lg font-bold text-ink">Summary</h2>
        <p className="mt-3 whitespace-pre-line text-sm text-muted-foreground">{output || "Your summary will appear here."}</p>
      </Card>

      <Card>
        <h2 className="text-lg font-bold text-ink">Food Q&A</h2>
        <input
          value={question}
          onChange={(event) => setQuestion(event.target.value)}
          placeholder="Ask a question, e.g. Is paneer good for weight loss?"
          className="mt-3 w-full rounded-xl border border-border bg-background px-3 py-2 text-sm"
        />
        <div className="mt-3">
          <Button
            onClick={async () => {
              if (!question.trim()) return;
              setQaLoading(true);
              try {
                const response = await callGeminiWithRetry({
                  mode: "food-qa",
                  prompt: question,
                });
                setAnswer(response);
              } catch {
                setAnswer("I could not fetch an AI response right now. Please try again.");
              } finally {
                setQaLoading(false);
              }
            }}
          >
            {qaLoading ? "Asking..." : "Ask NutriTrack AI"}
          </Button>
        </div>
        <p className="mt-3 whitespace-pre-line text-sm text-muted-foreground">{answer || "Your answer will appear here."}</p>
      </Card>
    </div>
  );
}
