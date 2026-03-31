"use client";

import { useState } from "react";

type Props = {
  onSubmit: (data: {
    companyName: string;
    website?: string;
    researchGoal: string;
  }) => Promise<void>;
  loading?: boolean;
};

export default function InputForm({ onSubmit, loading = false }: Props) {
  const [companyName, setCompanyName] = useState("Perplexity");
  const [website, setWebsite] = useState("");
  const [researchGoal, setResearchGoal] = useState(
    "Identify top competitors and summarize strengths, weaknesses, and positioning."
  );

  return (
    <form
      onSubmit={async (e) => {
        e.preventDefault();
        await onSubmit({
          companyName,
          website,
          researchGoal,
        });
      }}
      className="grid gap-5"
    >
      <div>
        <label className="mb-2 block text-sm font-medium text-slate-200">
          Company Name
        </label>
        <input
          className="w-full rounded-2xl border border-white/10 bg-slate-900 px-4 py-3 text-white outline-none transition focus:border-cyan-400"
          value={companyName}
          onChange={(e) => setCompanyName(e.target.value)}
          placeholder="e.g. Perplexity"
          required
        />
      </div>

      <div>
        <label className="mb-2 block text-sm font-medium text-slate-200">
          Website (optional)
        </label>
        <input
          className="w-full rounded-2xl border border-white/10 bg-slate-900 px-4 py-3 text-white outline-none transition focus:border-cyan-400"
          value={website}
          onChange={(e) => setWebsite(e.target.value)}
          placeholder="e.g. perplexity.ai"
        />
      </div>

      <div>
        <label className="mb-2 block text-sm font-medium text-slate-200">
          Research Goal
        </label>
        <textarea
          className="min-h-[140px] w-full rounded-2xl border border-white/10 bg-slate-900 px-4 py-3 text-white outline-none transition focus:border-cyan-400"
          value={researchGoal}
          onChange={(e) => setResearchGoal(e.target.value)}
          required
        />
      </div>

      <div className="flex flex-wrap gap-3">
        <button
          type="submit"
          disabled={loading}
          className="rounded-2xl bg-cyan-400 px-5 py-3 font-semibold text-slate-950 transition hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-50"
        >
          {loading ? "Generating..." : "Generate Brief"}
        </button>

        <button
          type="button"
          onClick={() => {
            setCompanyName("Notion");
            setWebsite("");
            setResearchGoal(
              "Identify top competitors and summarize strengths, weaknesses, and positioning."
            );
          }}
          className="rounded-2xl border border-white/10 bg-white/5 px-5 py-3 font-medium text-white transition hover:bg-white/10"
        >
          Load Example
        </button>
      </div>
    </form>
  );
}