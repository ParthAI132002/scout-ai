"use client";

import { useState } from "react";
import InputForm from "@/components/InputForm";
import LoadingState from "@/components/LoadingState";
import ReportView from "@/components/ReportView";
import type { AnalysisResult } from "@/lib/types";

type ApiResponse = {
  result?: AnalysisResult;
  websiteTextPreview?: string;
  error?: string;
};

export default function HomePage() {
  const [result, setResult] = useState<AnalysisResult | null>(null);
  const [websiteTextPreview, setWebsiteTextPreview] = useState<string>("");
  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<string>("");

  async function handleAnalyze(data: {
    companyName: string;
    website?: string;
    researchGoal: string;
  }): Promise<void> {
    setLoading(true);
    setError("");
    setResult(null);
    setWebsiteTextPreview("");

    try {
      const res = await fetch("/api/analyze", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(data),
      });

      const json: ApiResponse = await res.json();

      if (!res.ok) {
        throw new Error(json.error || "Something went wrong.");
      }

      if (!json.result) {
        throw new Error("No result returned from API.");
      }

      setResult(json.result);
      setWebsiteTextPreview(json.websiteTextPreview || "");
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : "Unknown error.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <main className="min-h-screen bg-slate-950 text-white">
      <div className="mx-auto max-w-6xl px-6 py-10">
        <section className="mb-10 rounded-3xl border border-white/10 bg-gradient-to-br from-slate-900 via-slate-950 to-slate-900 p-8 shadow-2xl">
          <div className="max-w-3xl">
            <div className="mb-4 inline-flex rounded-full border border-cyan-400/20 bg-cyan-400/10 px-3 py-1 text-sm text-cyan-300">
              AI-powered competitive intelligence
            </div>
            <h1 className="text-5xl font-bold tracking-tight">Scout AI</h1>
            <p className="mt-4 text-lg text-slate-300">
              Generate structured market research, competitor analysis, risks,
              and opportunities from a single prompt.
            </p>

            <div className="mt-8 grid gap-4 sm:grid-cols-3">
              <div className="rounded-2xl border border-white/10 bg-white/5 p-4">
                <p className="text-sm text-slate-400">Use case</p>
                <p className="mt-1 font-medium">Startup research</p>
              </div>
              <div className="rounded-2xl border border-white/10 bg-white/5 p-4">
                <p className="text-sm text-slate-400">Output</p>
                <p className="mt-1 font-medium">Competitive brief</p>
              </div>
              <div className="rounded-2xl border border-white/10 bg-white/5 p-4">
                <p className="text-sm text-slate-400">Speed</p>
                <p className="mt-1 font-medium">~10 second analysis</p>
              </div>
            </div>
          </div>
        </section>

        <section className="rounded-3xl border border-white/10 bg-white/5 p-6 shadow-xl backdrop-blur">
          <InputForm onSubmit={handleAnalyze} loading={loading} />
        </section>

        {loading && <LoadingState />}

        {error && (
          <div className="mt-6 rounded-2xl border border-red-400/20 bg-red-500/10 p-4 text-red-200">
            {error}
          </div>
        )}

        {result && (
          <ReportView
            result={result}
            websiteTextPreview={websiteTextPreview}
          />
        )}
      </div>
    </main>
  );
}