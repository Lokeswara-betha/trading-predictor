"use client";

import { useState, useRef, useCallback } from "react";
import SignalCard from "@/components/SignalCard";
import ChartAnalysisCard from "@/components/ChartAnalysisCard";
import SettingsModal from "@/components/SettingsModal";

const TIMEFRAMES = [
  "1m", "5m", "15m", "1h", "4h", "1D", "1W", "1M",
];

export default function Home() {
  const [symbol, setSymbol] = useState("");
  const [timeframe, setTimeframe] = useState("1D");
  const [loading, setLoading] = useState(false);
  const [signal, setSignal] = useState<Record<string, unknown> | null>(null);
  const [error, setError] = useState("");

  const [chartFile, setChartFile] = useState<File | null>(null);
  const [chartPreview, setChartPreview] = useState<string | null>(null);
  const [chartLoading, setChartLoading] = useState(false);
  const [chartAnalysis, setChartAnalysis] = useState<Record<string, unknown> | null>(null);
  const [chartError, setChartError] = useState("");
  const fileInputRef = useRef<HTMLInputElement>(null);

  const [settingsOpen, setSettingsOpen] = useState(false);
  const [activeTab, setActiveTab] = useState<"signal" | "chart">("signal");

  const getApiKey = () => {
    if (typeof window !== "undefined") {
      return localStorage.getItem("openai_api_key") || "";
    }
    return "";
  };

  const fetchSignal = useCallback(async () => {
    if (!symbol.trim()) return;
    setLoading(true);
    setError("");
    setSignal(null);

    try {
      const res = await fetch("/api/predict", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          symbol: symbol.trim().toUpperCase(),
          timeframe,
          apiKey: getApiKey(),
        }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error);
      setSignal(data.signal);
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : "Something went wrong");
    } finally {
      setLoading(false);
    }
  }, [symbol, timeframe]);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setChartFile(file);
      setChartPreview(URL.createObjectURL(file));
      setChartAnalysis(null);
      setChartError("");
    }
  };

  const analyzeChart = useCallback(async () => {
    if (!chartFile) return;
    setChartLoading(true);
    setChartError("");
    setChartAnalysis(null);

    try {
      const formData = new FormData();
      formData.append("chart", chartFile);
      const apiKey = getApiKey();
      if (apiKey) formData.append("apiKey", apiKey);

      const res = await fetch("/api/analyze-chart", {
        method: "POST",
        body: formData,
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error);
      setChartAnalysis(data.analysis);
    } catch (err: unknown) {
      setChartError(
        err instanceof Error ? err.message : "Something went wrong"
      );
    } finally {
      setChartLoading(false);
    }
  }, [chartFile]);

  return (
    <main className="max-w-3xl mx-auto px-4 py-8">
      {/* Header */}
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-3xl font-bold bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent">
            Trading Signal Predictor
          </h1>
          <p className="text-slate-400 text-sm mt-1">
            AI-powered market analysis and trading signals
          </p>
        </div>
        <button
          onClick={() => setSettingsOpen(true)}
          className="p-2 rounded-lg border border-slate-700 hover:bg-slate-800 transition"
          title="Settings"
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            className="h-5 w-5"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.066 2.573c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.573 1.066c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.066-2.573c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z"
            />
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"
            />
          </svg>
        </button>
      </div>

      {/* Tabs */}
      <div className="flex gap-1 mb-6 bg-slate-800 rounded-lg p-1">
        <button
          onClick={() => setActiveTab("signal")}
          className={`flex-1 py-2 rounded-md text-sm font-medium transition ${
            activeTab === "signal"
              ? "bg-blue-600 text-white"
              : "text-slate-400 hover:text-white"
          }`}
        >
          Symbol Prediction
        </button>
        <button
          onClick={() => setActiveTab("chart")}
          className={`flex-1 py-2 rounded-md text-sm font-medium transition ${
            activeTab === "chart"
              ? "bg-blue-600 text-white"
              : "text-slate-400 hover:text-white"
          }`}
        >
          Chart Analysis
        </button>
      </div>

      {/* Symbol Prediction Tab */}
      {activeTab === "signal" && (
        <div>
          <div className="bg-slate-800/50 border border-slate-700 rounded-xl p-6 mb-6">
            <div className="flex flex-col sm:flex-row gap-3 mb-4">
              <input
                type="text"
                value={symbol}
                onChange={(e) => setSymbol(e.target.value)}
                onKeyDown={(e) => e.key === "Enter" && fetchSignal()}
                placeholder="Enter symbol (e.g. AAPL, EUR/USD, BTC)"
                className="flex-1 bg-slate-900 border border-slate-600 rounded-lg px-4 py-2.5 text-white placeholder-slate-500 focus:outline-none focus:border-blue-500"
              />
              <select
                value={timeframe}
                onChange={(e) => setTimeframe(e.target.value)}
                className="bg-slate-900 border border-slate-600 rounded-lg px-4 py-2.5 text-white focus:outline-none focus:border-blue-500"
              >
                {TIMEFRAMES.map((tf) => (
                  <option key={tf} value={tf}>
                    {tf}
                  </option>
                ))}
              </select>
            </div>
            <button
              onClick={fetchSignal}
              disabled={loading || !symbol.trim()}
              className="w-full bg-blue-600 hover:bg-blue-500 disabled:bg-slate-700 disabled:text-slate-500 text-white font-medium py-2.5 rounded-lg transition"
            >
              {loading ? (
                <span className="flex items-center justify-center gap-2">
                  <svg
                    className="animate-spin h-4 w-4"
                    viewBox="0 0 24 24"
                  >
                    <circle
                      className="opacity-25"
                      cx="12"
                      cy="12"
                      r="10"
                      stroke="currentColor"
                      strokeWidth="4"
                      fill="none"
                    />
                    <path
                      className="opacity-75"
                      fill="currentColor"
                      d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z"
                    />
                  </svg>
                  Analyzing...
                </span>
              ) : (
                "Get Trading Signal"
              )}
            </button>
          </div>

          {error && (
            <div className="bg-red-900/30 border border-red-700 rounded-xl p-4 mb-6 text-red-300 text-sm">
              {error}
            </div>
          )}

          {/* eslint-disable-next-line @typescript-eslint/no-explicit-any */}
          {signal && <SignalCard signal={signal as any} />}
        </div>
      )}

      {/* Chart Analysis Tab */}
      {activeTab === "chart" && (
        <div>
          <div className="bg-slate-800/50 border border-slate-700 rounded-xl p-6 mb-6">
            <div
              onClick={() => fileInputRef.current?.click()}
              className="border-2 border-dashed border-slate-600 rounded-lg p-8 text-center cursor-pointer hover:border-blue-500 transition mb-4"
            >
              {chartPreview ? (
                <img
                  src={chartPreview}
                  alt="Chart preview"
                  className="max-h-64 mx-auto rounded"
                />
              ) : (
                <div>
                  <svg
                    className="mx-auto h-12 w-12 text-slate-500 mb-3"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={1.5}
                      d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z"
                    />
                  </svg>
                  <p className="text-slate-400 text-sm">
                    Click to upload a chart image
                  </p>
                  <p className="text-slate-500 text-xs mt-1">
                    PNG, JPG up to 20MB
                  </p>
                </div>
              )}
            </div>
            <input
              ref={fileInputRef}
              type="file"
              accept="image/*"
              onChange={handleFileChange}
              className="hidden"
            />
            <button
              onClick={analyzeChart}
              disabled={chartLoading || !chartFile}
              className="w-full bg-purple-600 hover:bg-purple-500 disabled:bg-slate-700 disabled:text-slate-500 text-white font-medium py-2.5 rounded-lg transition"
            >
              {chartLoading ? (
                <span className="flex items-center justify-center gap-2">
                  <svg
                    className="animate-spin h-4 w-4"
                    viewBox="0 0 24 24"
                  >
                    <circle
                      className="opacity-25"
                      cx="12"
                      cy="12"
                      r="10"
                      stroke="currentColor"
                      strokeWidth="4"
                      fill="none"
                    />
                    <path
                      className="opacity-75"
                      fill="currentColor"
                      d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z"
                    />
                  </svg>
                  Analyzing chart...
                </span>
              ) : (
                "Analyze Chart"
              )}
            </button>
          </div>

          {chartError && (
            <div className="bg-red-900/30 border border-red-700 rounded-xl p-4 mb-6 text-red-300 text-sm">
              {chartError}
            </div>
          )}

          {/* eslint-disable-next-line @typescript-eslint/no-explicit-any */}
          {chartAnalysis && <ChartAnalysisCard analysis={chartAnalysis as any} />}
        </div>
      )}

      {/* Disclaimer */}
      <p className="text-center text-xs text-slate-600 mt-8">
        This tool is for educational purposes only. Not financial advice. Always
        do your own research before trading.
      </p>

      <SettingsModal
        open={settingsOpen}
        onClose={() => setSettingsOpen(false)}
      />
    </main>
  );
}
