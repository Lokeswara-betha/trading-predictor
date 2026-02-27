# Trading Signal Predictor

AI-powered trading signal generator and chart analysis tool built with Next.js and OpenAI.

## Features

- **Symbol Prediction** — Enter any stock ticker (AAPL), forex pair (EUR/USD), or crypto symbol (BTC) with a timeframe. The AI returns a structured trading signal with entry/exit points, stop-loss, take-profit targets, and analysis reasoning.
- **Chart Analysis** — Upload a chart screenshot and the AI identifies patterns, trend direction, support/resistance levels, and suggests trades.
- **API Key Handling** — Provide your OpenAI key via the in-app Settings modal (stored in browser localStorage) or set the `OPENAI_API_KEY` environment variable server-side. Keys are never persisted on the server.

## Tech Stack

- **Next.js 14** (App Router, API Routes)
- **TypeScript**
- **Tailwind CSS**
- **OpenAI SDK** (GPT-4o-mini for text and vision)

## Getting Started

### Prerequisites

- Node.js 18+
- An OpenAI API key with access to `gpt-4o-mini`

### Install and Run

```bash
git clone <repo-url> && cd trading-predictor
cp .env.example .env        # add your OPENAI_API_KEY
npm install
npm run dev                  # http://localhost:3000
```

### Docker

```bash
docker build -t trading-predictor .
docker run -p 3000:3000 -e OPENAI_API_KEY=sk-... trading-predictor
```

## Project Structure

```
src/
├── app/
│   ├── api/
│   │   ├── predict/route.ts        # POST /api/predict — symbol prediction
│   │   └── analyze-chart/route.ts  # POST /api/analyze-chart — chart image analysis
│   ├── layout.tsx                  # Root layout
│   ├── page.tsx                    # Main page (tabs, forms, results)
│   └── globals.css                 # Tailwind imports + base styles
├── components/
│   ├── SignalCard.tsx              # Displays symbol prediction results
│   ├── ChartAnalysisCard.tsx       # Displays chart analysis results
│   └── SettingsModal.tsx           # API key settings modal
```

## API Endpoints

### `POST /api/predict`

Request body:
```json
{ "symbol": "AAPL", "timeframe": "1D", "apiKey": "sk-..." }
```

Returns a structured signal with direction, entry, stop-loss, take-profit targets, key levels, and reasoning.

### `POST /api/analyze-chart`

Multipart form: `chart` (image file), `apiKey` (optional string).

Returns pattern identification, trend, trade direction, entry zone, support/resistance levels, and reasoning.

## Disclaimer

This tool is for **educational purposes only**. It does not constitute financial advice. Always do your own research before making trading decisions.
