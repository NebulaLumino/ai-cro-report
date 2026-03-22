"use client";

import { useState } from "react";

const FUNNELS = ["Awareness", "Consideration", "Conversion", "Retention"];

export default function CROReportPage() {
  const [form, setForm] = useState({
    funnelStage: FUNNELS[2],
    conversionRate: "",
    trafficVolume: "",
    bounceRate: "",
    topPages: "",
  });
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState("");
  const [error, setError] = useState("");

  const generate = async () => {
    if (!form.conversionRate) {
      setError("Please fill in the current conversion rate.");
      return;
    }
    setLoading(true);
    setError("");
    try {
      const res = await fetch("/api/generate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Generation failed");
      setResult(data.result);
    } catch (e: unknown) {
      setError(e instanceof Error ? e.message : "An error occurred");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-950 via-gray-900 to-gray-950 text-white">
      <div className="max-w-7xl mx-auto px-4 py-10">
        <div className="text-center mb-10">
          <h1 className="text-4xl font-bold bg-gradient-to-r from-emerald-400 to-teal-500 bg-clip-text text-transparent mb-2">
            CRO Report Generator
          </h1>
          <p className="text-gray-400">Generate comprehensive conversion rate optimization reports</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <div className="bg-gray-900/60 border border-gray-800 rounded-2xl p-6 space-y-5">
            <h2 className="text-xl font-semibold text-gray-200">Funnel Metrics</h2>

            <div>
              <label className="block text-sm text-gray-400 mb-1">Funnel Stage</label>
              <select
                className="w-full bg-gray-800 border border-gray-700 rounded-lg px-4 py-3 text-sm text-white focus:outline-none focus:border-emerald-500"
                value={form.funnelStage}
                onChange={(e) => setForm({ ...form, funnelStage: e.target.value })}
              >
                {FUNNELS.map((f) => (
                  <option key={f} value={f}>{f}</option>
                ))}
              </select>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm text-gray-400 mb-1">Current Conversion Rate *</label>
                <input
                  type="text"
                  className="w-full bg-gray-800 border border-gray-700 rounded-lg px-4 py-3 text-sm text-white placeholder-gray-500 focus:outline-none focus:border-emerald-500"
                  placeholder="e.g., 3.2%"
                  value={form.conversionRate}
                  onChange={(e) => setForm({ ...form, conversionRate: e.target.value })}
                />
              </div>
              <div>
                <label className="block text-sm text-gray-400 mb-1">Traffic Volume</label>
                <input
                  type="text"
                  className="w-full bg-gray-800 border border-gray-700 rounded-lg px-4 py-3 text-sm text-white placeholder-gray-500 focus:outline-none focus:border-emerald-500"
                  placeholder="e.g., 120,000/month"
                  value={form.trafficVolume}
                  onChange={(e) => setForm({ ...form, trafficVolume: e.target.value })}
                />
              </div>
            </div>

            <div>
              <label className="block text-sm text-gray-400 mb-1">Bounce Rate</label>
              <input
                type="text"
                className="w-full bg-gray-800 border border-gray-700 rounded-lg px-4 py-3 text-sm text-white placeholder-gray-500 focus:outline-none focus:border-emerald-500"
                placeholder="e.g., 62%"
                value={form.bounceRate}
                onChange={(e) => setForm({ ...form, bounceRate: e.target.value })}
              />
            </div>

            <div>
              <label className="block text-sm text-gray-400 mb-1">Top Pages (comma-separated)</label>
              <textarea
                className="w-full bg-gray-800 border border-gray-700 rounded-lg px-4 py-3 text-sm text-white placeholder-gray-500 focus:outline-none focus:border-emerald-500 resize-none"
                rows={2}
                placeholder="e.g., /pricing, /features, /, /checkout"
                value={form.topPages}
                onChange={(e) => setForm({ ...form, topPages: e.target.value })}
              />
            </div>

            {error && <p className="text-red-400 text-sm">{error}</p>}

            <button
              onClick={generate}
              disabled={loading}
              className="w-full bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-500 hover:to-teal-500 disabled:opacity-50 text-white font-semibold py-3 rounded-xl transition-all"
            >
              {loading ? "Generating..." : "Generate Report"}
            </button>
          </div>

          <div className="bg-gray-900/60 border border-gray-800 rounded-2xl p-6">
            <h2 className="text-xl font-semibold text-gray-200 mb-4">Generated CRO Report</h2>
            {result ? (
              <div className="prose prose-invert prose-sm max-w-none text-gray-300 whitespace-pre-wrap overflow-auto max-h-[600px]">
                {result}
              </div>
            ) : (
              <div className="flex items-center justify-center h-64 text-gray-600">
                <p>Your generated report will appear here</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
