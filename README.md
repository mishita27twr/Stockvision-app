<<<<<<< HEAD
# 📈 StockVision — AI-Powered Indian Stock Market Intelligence

A full-stack stock market prediction web app built with **Next.js**, featuring real-time data, technical analysis, and AI-powered buy/sell/hold recommendations.

---

## 🚀 Quick Start

### VS Code / Local Environment

```bash
# 1. Clone or extract the project
cd stockvision

# 2. Install dependencies
npm install

# 3. Start development server
npm run dev

# 4. Open in browser
# http://localhost:3000
```

### Replit
1. Create a new **Node.js** Repl
2. Upload all files preserving the folder structure
3. In the Shell: `npm install && npm run dev`
4. Click the preview URL

### StackBlitz
1. Go to https://stackblitz.com/
2. Create a **Next.js** project
3. Replace files with this project's files
4. It auto-installs and runs

### CodeSandbox
1. Create a **Next.js** sandbox
2. Upload/paste files
3. Runs automatically after install

---

## 🏗️ Architecture

```
stockvision/
├── pages/
│   ├── index.jsx          # Main app page
│   ├── _app.jsx           # App wrapper
│   └── api/
│       ├── nifty.js       # NIFTY 50 data
│       ├── stock.js       # Individual stock data
│       ├── history.js     # Historical OHLCV data
│       ├── predict.js     # Technical analysis & prediction
│       ├── market.js      # Market dashboard (gainers/losers)
│       └── search.js      # Stock search/autocomplete
├── components/
│   ├── StockSearch.jsx    # Search with autocomplete
│   ├── StockInfo.jsx      # Stock price & stats card
│   ├── StockChart.jsx     # Interactive price chart
│   ├── PredictionCard.jsx # AI signals & recommendation
│   ├── MarketDashboard.jsx# NIFTY + top movers
│   └── Watchlist.jsx      # Personal watchlist
├── lib/
│   ├── mockData.js        # Fallback mock data
│   └── prediction.js      # Technical analysis engine
└── styles/
    └── globals.css        # Dark theme UI styles
```

---

## 📊 Features

### Live Data
- **NIFTY 50** live price with change %
- **Individual stock** data (any NSE symbol)
- Auto-refreshes every 30–60 seconds

### Stock Search
- Autocomplete with 25+ popular stocks
- Search by symbol (e.g., `RELIANCE`, `TCS`)
- Shows sector, name, price instantly

### Historical Charts
- Time ranges: **1D, 1W, 1M, 3M, 1Y, 5Y**
- Area chart with gradient fill
- OHLCV tooltip on hover

### Prediction Engine
Technical indicators used:
| Indicator | Signal Logic |
|-----------|-------------|
| **RSI (14)** | < 30 = BUY, > 70 = SELL |
| **SMA 20/50** | Price above SMA = Bullish |
| **Golden/Death Cross** | SMA20 vs SMA50 crossover |
| **MACD** | Histogram positive = Bullish |
| **Bollinger Bands** | Price at bands = Mean reversion |
| **Trend Detection** | Multi-timeframe momentum |

### Buy/Sell/Hold
- 🟢 **BUY** — Score ≥ 3 with confidence %
- 🔴 **SELL** — Score ≤ -3 with confidence %
- 🟡 **HOLD** — Neutral/mixed signals
- Each signal explained in plain English

### Watchlist
- Add/remove stocks
- Persists via localStorage
- Live price updates

---

## 🔌 API Endpoints

| Endpoint | Description |
|----------|-------------|
| `GET /api/nifty` | NIFTY 50 live data |
| `GET /api/stock?symbol=RELIANCE` | Stock quote |
| `GET /api/history?symbol=TCS&range=1M` | Historical OHLCV |
| `GET /api/predict?symbol=INFY` | Technical analysis |
| `GET /api/market` | Top gainers & losers |
| `GET /api/search?q=hdfc` | Search suggestions |

---

## 🔄 Mock Data Fallback

The app gracefully falls back to **realistic mock data** when:
- Yahoo Finance API is rate-limited
- Running in restricted environments
- No internet connection

Mock data includes 10 major NSE stocks with realistic prices and generated historical data with trend + noise simulation.

---

## 🛠️ Tech Stack

| Layer | Technology |
|-------|-----------|
| Framework | Next.js 14 |
| UI | React 18 |
| Charts | Recharts |
| Data | yahoo-finance2 |
| Styling | Custom CSS (dark theme) |
| Fonts | Space Mono + DM Sans |

---

## ⚠️ Disclaimer

This app is for **educational purposes only**. The predictions are based on simple technical indicators and should NOT be used as financial advice. Always consult a SEBI-registered advisor before investing.

---

## 🔮 Optional Enhancements

- [ ] Portfolio tracker with P&L
- [ ] Price alerts (Web Notifications)
- [ ] News integration (NewsAPI)
- [ ] Candlestick chart view
- [ ] Export data as CSV
- [ ] Compare multiple stocks
=======
# Stockvision-app
>>>>>>> 2c6d7060ca05c36fa44d694c6249d280d19ab302
