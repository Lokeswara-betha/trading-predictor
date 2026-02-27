"use client";

interface Signal {
  symbol: string;
  timeframe: string;
  direction: string;
  confidence: number;
  entryPrice: string;
  stopLoss: string;
  takeProfit1: string;
  takeProfit2: string;
  reasoning: string;
  keyLevels: string[];
  riskReward: string;
}

export default function SignalCard({ signal }: { signal: Signal }) {
  const dirColor =
    signal.direction === "BUY"
      ? "text-green-400"
      : signal.direction === "SELL"
      ? "text-red-400"
      : "text-yellow-400";

  const dirBg =
    signal.direction === "BUY"
      ? "bg-green-900/30 border-green-700"
      : signal.direction === "SELL"
      ? "bg-red-900/30 border-red-700"
      : "bg-yellow-900/30 border-yellow-700";

  return (
    <div className={`rounded-xl border p-6 ${dirBg}`}>
      <div className="flex items-center justify-between mb-4">
        <div>
          <h3 className="text-xl font-bold">{signal.symbol}</h3>
          <span className="text-sm text-slate-400">{signal.timeframe}</span>
        </div>
        <div className="text-right">
          <span className={`text-2xl font-bold ${dirColor}`}>
            {signal.direction}
          </span>
          <div className="text-sm text-slate-400">
            Confidence: {signal.confidence}%
          </div>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-4 mb-4">
        <div className="bg-slate-800/50 rounded-lg p-3">
          <div className="text-xs text-slate-400 uppercase">Entry</div>
          <div className="text-lg font-semibold">{signal.entryPrice}</div>
        </div>
        <div className="bg-slate-800/50 rounded-lg p-3">
          <div className="text-xs text-slate-400 uppercase">Stop Loss</div>
          <div className="text-lg font-semibold text-red-400">
            {signal.stopLoss}
          </div>
        </div>
        <div className="bg-slate-800/50 rounded-lg p-3">
          <div className="text-xs text-slate-400 uppercase">Target 1</div>
          <div className="text-lg font-semibold text-green-400">
            {signal.takeProfit1}
          </div>
        </div>
        <div className="bg-slate-800/50 rounded-lg p-3">
          <div className="text-xs text-slate-400 uppercase">Target 2</div>
          <div className="text-lg font-semibold text-green-400">
            {signal.takeProfit2}
          </div>
        </div>
      </div>

      <div className="mb-4">
        <div className="text-xs text-slate-400 uppercase mb-1">
          Risk / Reward
        </div>
        <div className="font-semibold">{signal.riskReward}</div>
      </div>

      <div className="mb-4">
        <div className="text-xs text-slate-400 uppercase mb-1">
          Key Levels
        </div>
        <div className="flex flex-wrap gap-2">
          {signal.keyLevels?.map((level, i) => (
            <span
              key={i}
              className="bg-slate-700 text-sm px-2 py-1 rounded"
            >
              {level}
            </span>
          ))}
        </div>
      </div>

      <div>
        <div className="text-xs text-slate-400 uppercase mb-1">Analysis</div>
        <p className="text-sm text-slate-300 leading-relaxed">
          {signal.reasoning}
        </p>
      </div>
    </div>
  );
}
