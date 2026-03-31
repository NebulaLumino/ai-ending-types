"use client";

import { useState } from "react";

const SYSTEM_PROMPT = `You are a story structure specialist. Based on the story's tone and arc, generate multiple ending options (bittersweet, full circle, cliffhanger, tragic, open-ended, triumphant, etc.). For each ending type, provide: what it looks like structurally, famous examples of this ending type, the emotional trade-offs, and how it resolves (or deliberately doesn't resolve) the story's central questions.`;

export default function EndingTypesPage() {
  const [tone, setTone] = useState("");
  const [arc, setArc] = useState("");
  const [additional, setAdditional] = useState("");
  const [output, setOutput] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!tone && !arc) {
      setError("Please fill in the story's tone and arc.");
      return;
    }
    setLoading(true);
    setError("");
    setOutput("");
    try {
      const res = await fetch("/api/generate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          prompt: `Story Tone: ${tone}\nStory Arc: ${arc}\nAdditional Notes: ${additional}`,
        }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Generation failed");
      setOutput(data.output);
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : "Something went wrong");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-gray-950 to-gray-900 text-white flex flex-col">
      <div className="flex-1 max-w-3xl mx-auto w-full px-6 py-12">
        <div className="mb-8">
          <h1
            className="text-4xl font-bold mb-2"
            style={{ color: "hsl(270, 70%, 60%)" }}
          >
            Ending Types Generator
          </h1>
          <p className="text-gray-400">
            Explore different ending types for your story with structural examples, trade-offs, and emotional impact analysis.
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-5">
          <div>
            <label className="block text-sm font-medium text-gray-300 mb-1">
              Story Tone
            </label>
            <input
              type="text"
              value={tone}
              onChange={(e) => setTone(e.target.value)}
              placeholder="e.g., Dark and brooding, hopeful, satirical, gothic, lighthearted adventure"
              className="w-full px-4 py-3 rounded-lg bg-gray-800 border border-gray-700 text-white placeholder-gray-500 focus:outline-none focus:border-purple-500 transition-colors"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-300 mb-1">
              Story Arc
            </label>
            <input
              type="text"
              value={arc}
              onChange={(e) => setArc(e.target.value)}
              placeholder="e.g., Hero's journey, tragedy, rags-to-riches, redemption arc, fall from grace"
              className="w-full px-4 py-3 rounded-lg bg-gray-800 border border-gray-700 text-white placeholder-gray-500 focus:outline-none focus:border-purple-500 transition-colors"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-300 mb-1">
              Additional Notes
            </label>
            <textarea
              value={additional}
              onChange={(e) => setAdditional(e.target.value)}
              placeholder="Any specific themes, audience expectations, or elements you want the ending to consider..."
              rows={3}
              className="w-full px-4 py-3 rounded-lg bg-gray-800 border border-gray-700 text-white placeholder-gray-500 focus:outline-none focus:border-purple-500 transition-colors resize-none"
            />
          </div>
          {error && (
            <p className="text-sm" style={{ color: "hsl(270, 70%, 60%)" }}>{error}</p>
          )}
          <button
            type="submit"
            disabled={loading}
            className="w-full py-3 px-6 rounded-lg font-semibold text-white transition-all hover:opacity-90 disabled:opacity-50 cursor-pointer"
            style={{ backgroundColor: "hsl(270, 70%, 60%)" }}
          >
            {loading ? "Generating Endings..." : "Generate Ending Options"}
          </button>
        </form>

        {output && (
          <div className="mt-8">
            <div className="bg-gray-800 border border-gray-700 rounded-xl p-6">
              <div className="prose prose-invert prose-sm max-w-none text-gray-200 whitespace-pre-wrap">
                {output}
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
