export default function LoadingState() {
  return (
    <div className="mt-6 rounded-3xl border border-white/10 bg-white/5 p-6 text-white shadow-xl">
      <p className="text-xl font-semibold">Analyzing company...</p>
      <p className="mt-2 text-slate-300">
        Building a competitive brief, generating insights, and formatting the report.
      </p>
      <div className="mt-4 h-2 overflow-hidden rounded-full bg-slate-800">
        <div className="h-full w-1/2 animate-pulse rounded-full bg-cyan-400" />
      </div>
    </div>
  );
}