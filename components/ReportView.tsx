import type { AnalysisResult } from "@/lib/types";

type Props = {
  result: AnalysisResult;
  websiteTextPreview?: string;
};

export default function ReportView({ result, websiteTextPreview }: Props) {
  async function copyReport() {
    const text = `
Executive Takeaway:
${result.executive_takeaway}

Company Summary:
${result.company_summary}

Opportunities:
${result.opportunities.join("\n")}

Risks:
${result.risks.join("\n")}
    `.trim();

    await navigator.clipboard.writeText(text);
    alert("Report copied");
  }

  return (
    <div className="mt-8 space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="text-3xl font-bold text-white">Competitive Brief</h2>
        <button
          onClick={copyReport}
          className="rounded-2xl border border-white/10 bg-white/5 px-4 py-2 text-sm font-medium text-white hover:bg-white/10"
        >
          Copy Report
        </button>
      </div>

      <section className="rounded-3xl border border-white/10 bg-white p-6 text-slate-900 shadow-xl">
        <h3 className="text-lg font-semibold">Executive Takeaway</h3>
        <p className="mt-2 text-slate-700">{result.executive_takeaway}</p>
      </section>

      <section className="rounded-3xl border border-white/10 bg-white p-6 text-slate-900 shadow-xl">
        <h3 className="text-lg font-semibold">Company Summary</h3>
        <p className="mt-2 text-slate-700">{result.company_summary}</p>
      </section>

      <section className="rounded-3xl border border-white/10 bg-white p-6 text-slate-900 shadow-xl">
        <h3 className="text-lg font-semibold">Competitors</h3>
        <div className="mt-4 grid gap-4 md:grid-cols-2">
          {result.competitors.map((c) => (
            <div key={c.name} className="rounded-2xl border border-slate-200 p-4">
              <p className="text-lg font-semibold">{c.name}</p>
              <p className="mt-2 text-sm text-slate-600">
                <span className="font-semibold text-slate-900">Strength:</span> {c.strength}
              </p>
              <p className="mt-1 text-sm text-slate-600">
                <span className="font-semibold text-slate-900">Weakness:</span> {c.weakness}
              </p>
              <p className="mt-1 text-sm text-slate-600">
                <span className="font-semibold text-slate-900">Difference:</span> {c.difference}
              </p>
            </div>
          ))}
        </div>
      </section>

      <div className="grid gap-6 md:grid-cols-2">
        <section className="rounded-3xl border border-emerald-200 bg-emerald-50 p-6 text-slate-900 shadow-xl">
          <h3 className="text-lg font-semibold">Opportunities</h3>
          <ul className="mt-3 list-disc space-y-2 pl-5 text-slate-700">
            {result.opportunities.map((item, idx) => (
              <li key={idx}>{item}</li>
            ))}
          </ul>
        </section>

        <section className="rounded-3xl border border-amber-200 bg-amber-50 p-6 text-slate-900 shadow-xl">
          <h3 className="text-lg font-semibold">Risks</h3>
          <ul className="mt-3 list-disc space-y-2 pl-5 text-slate-700">
            {result.risks.map((item, idx) => (
              <li key={idx}>{item}</li>
            ))}
          </ul>
        </section>
      </div>

      {websiteTextPreview ? (
        <section className="rounded-3xl border border-white/10 bg-slate-900 p-6 text-white shadow-xl">
          <h3 className="text-lg font-semibold">Website Text Preview</h3>
          <pre className="mt-3 whitespace-pre-wrap text-sm text-slate-300">
            {websiteTextPreview}
          </pre>
        </section>
      ) : null}
    </div>
  );
}