import { NextRequest, NextResponse } from "next/server";
import OpenAI from "openai";

export async function POST(req: NextRequest) {
  try {
    const { symbol, timeframe, apiKey } = await req.json();

    if (!symbol || !timeframe) {
      return NextResponse.json(
        { error: "Symbol and timeframe are required" },
        { status: 400 }
      );
    }

    const key = apiKey || process.env.OPENAI_API_KEY;
    if (!key) {
      return NextResponse.json(
        { error: "OpenAI API key is required. Set it in Settings or as OPENAI_API_KEY env var." },
        { status: 400 }
      );
    }

    const openai = new OpenAI({ apiKey: key });

    const prompt = `You are a trading analyst AI. Analyze the trading symbol "${symbol}" on the "${timeframe}" timeframe.

Provide a structured trading signal with the following JSON format:
{
  "symbol": "${symbol}",
  "timeframe": "${timeframe}",
  "direction": "BUY" or "SELL" or "HOLD",
  "confidence": <number 0-100>,
  "entryPrice": "<suggested entry price or range>",
  "stopLoss": "<suggested stop-loss level>",
  "takeProfit1": "<first take-profit target>",
  "takeProfit2": "<second take-profit target>",
  "reasoning": "<brief analysis reasoning, 2-3 sentences>",
  "keyLevels": ["<support/resistance level 1>", "<level 2>", "<level 3>"],
  "riskReward": "<risk/reward ratio>"
}

Important: Base your analysis on common technical analysis patterns, market structure, and typical price action for this asset. Provide realistic price levels. Respond ONLY with valid JSON.`;

    const completion = await openai.chat.completions.create({
      model: "gpt-4o-mini",
      messages: [{ role: "user", content: prompt }],
      temperature: 0.3,
      max_tokens: 800,
    });

    const content = completion.choices[0]?.message?.content || "";
    const jsonMatch = content.match(/\{[\s\S]*\}/);
    if (!jsonMatch) {
      return NextResponse.json(
        { error: "Failed to parse AI response" },
        { status: 500 }
      );
    }

    const signal = JSON.parse(jsonMatch[0]);
    return NextResponse.json({ signal });
  } catch (err: unknown) {
    const message = err instanceof Error ? err.message : "Internal server error";
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
