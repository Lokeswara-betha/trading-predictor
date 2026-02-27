"use client";

interface ChartAnalysis {
  pattern: string;
  trend: string;
  direction: string;
  confidence: number;
  entryZone: string;
  stopLoss: string;
  takeProfit1: string;
  takeProfit2: string;
  supportLevels: string[];
  resistanceLevels: string[];
  reasoning: string;
  riskReward: string;
}

export default function ChartAnalysisCard({
  analysis,
}: {
  analysis: ChartAnalysis;
}) {
  const dirColor =
    analysis.direction === "BUY"
      ? "text-green-400"
      : analysis.direction === "SELL"
      ? "text-red-400"
      : "text-yellow-400";

  const trendColor =
    analysis.trend === "BULLISH"
      ? "text-green-400"
      : analysis.trend === "BEARISH"
      ? "text-red-400"
      : "text-yellow-400";

  const dirBg =
    analysis.direction === "BUY"
      ? "bg-green-900/30 border-green-700"
      : analysis.direction === "SELL"
      ? "bg-red-900/30 border-red-700"
      : "bg-yellow-900/30 border-yellow-700";

  return (
    <div className={`rounded-xl border p-6 ${dirBg}`}>
      <div className="flex items-center justify-between mb-4">
        <div>
          <h3 className="text-xl font-bold">{analysis.pattern}</h3>
          <span className={`text-sm font-medium ${trendColor}`}>
            {analysis.trend}
          </span>
        </div>
        <div className="text-right">
          <span className={`text-2xl font-bold ${dirColor}`}>
            {analysis.direction}
          </span>
          <div className="text-sm text-slate-400">
            Confidence: {analysis.confidence}%
          </div>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-4 mb-4">
        <div className="bg-slate-800/50 rounded-lg p-3">
          <div className="text-xs text-slate-400 uppercase">Entry Zone</div>
          <div className="text-lg font-semibold">{analysis.entryZone}</div>
        </div>
        <div className="bg-slate-800/50 rounded-lg p-3">
          <div className="text-xs text-slate-400 uppercase">Stop Loss</div>
          <div className="text-lg font-semibold text-red-400">
            {analysis.stopLoss}
          </div>
        </div>
        <div className="bg-slate-800/50 rounded-lg p-3">
          <div className="text-xs text-slate-400 uppercase">Target 1</div>
          <div className="text-lg font-semibold text-green-400">
            {analysis.takeProfit1}
          </div>
        </div>
        <div className="bg-slate-800/50 rounded-lg p-3">
          <div className="text-xs text-slate-400 uppercase">Target 2</div>
          <div className="text-lg font-semibold text-green-400">
            {analysis.takeProfit2}
          </div>
        </div>
      </div>

      <div className="mb-4">
        <div className="text-xs text-slate-400 uppercase mb-1">
          Risk / Reward
        </div>
        <div className="font-semibold">{analysis.riskReward}</div>
      </div>

      <div className="grid grid-cols-2 gap-4 mb-4">
        <div>
          <div className="text-xs text-slate-400 uppercase mb-1">Support</div>
          <div className="flex flex-wrap gap-2">
            {analysis.supportLevels?.map((level, i) => (
              <span
                key={i}
                className="bg-green-900/40 text-green-300 text-sm px-2 py-1 rounded"
              >
                {level}
              </span>
            ))}
          </div>
        </div>
        <div>
          <div className="text-xs text-slate-400 uppercase mb-1">
            Resistance
          </div>
          <div className="flex flex-wrap gap-2">
            {analysis.resistanceLevels?.map((level, i) => (
              <span
                key={i}
                className="bg-red-900/40 text-red-300 text-sm px-2 py-1 rounded"
              >
                {level}
              </span>
            ))}
          </div>
        </div>
      </div>

      <div>
        <div className="text-xs text-slate-400 uppercase mb-1">Analysis</div>
        <p className="text-sm text-slate-300 leading-relaxed">
          {analysis.reasoning}
        </p>
      </div>
    </div>
  );
}
