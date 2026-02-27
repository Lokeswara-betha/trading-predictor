import { NextRequest, NextResponse } from "next/server";
import OpenAI from "openai";

export async function POST(req: NextRequest) {
  try {
    const formData = await req.formData();
    const file = formData.get("chart") as File | null;
    const apiKey = formData.get("apiKey") as string | null;

    if (!file) {
      return NextResponse.json(
        { error: "Chart image is required" },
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

    const bytes = await file.arrayBuffer();
    const base64 = Buffer.from(bytes).toString("base64");
    const mimeType = file.type || "image/png";

    const openai = new OpenAI({ apiKey: key });

    const completion = await openai.chat.completions.create({
      model: "gpt-4o-mini",
      messages: [
        {
          role: "user",
          content: [
            {
              type: "text",
              text: `You are a trading chart analyst AI. Analyze this trading chart image carefully.

Provide a structured analysis in the following JSON format:
{
  "pattern": "<identified chart pattern, e.g. Head and Shoulders, Double Bottom, Triangle>",
  "trend": "BULLISH" or "BEARISH" or "SIDEWAYS",
  "direction": "BUY" or "SELL" or "HOLD",
  "confidence": <number 0-100>,
  "entryZone": "<suggested entry zone>",
  "stopLoss": "<suggested stop-loss level>",
  "takeProfit1": "<first target>",
  "takeProfit2": "<second target>",
  "supportLevels": ["<level1>", "<level2>"],
  "resistanceLevels": ["<level1>", "<level2>"],
  "reasoning": "<2-3 sentence analysis of what you see in the chart>",
  "riskReward": "<risk/reward ratio>"
}

Respond ONLY with valid JSON.`,
            },
            {
              type: "image_url",
              image_url: {
                url: `data:${mimeType};base64,${base64}`,
              },
            },
          ],
        },
      ],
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

    const analysis = JSON.parse(jsonMatch[0]);
    return NextResponse.json({ analysis });
  } catch (err: unknown) {
    const message = err instanceof Error ? err.message : "Internal server error";
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
