// lib/prediction.js
// Lightweight technical analysis & prediction engine

/**
 * Calculate Simple Moving Average
 */
export function calculateSMA(prices, period) {
  if (prices.length < period) return null;
  const slice = prices.slice(-period);
  return slice.reduce((sum, p) => sum + p, 0) / period;
}

/**
 * Calculate Exponential Moving Average
 */
export function calculateEMA(prices, period) {
  if (prices.length < period) return null;
  const k = 2 / (period + 1);
  let ema = prices.slice(0, period).reduce((a, b) => a + b, 0) / period;
  for (let i = period; i < prices.length; i++) {
    ema = prices[i] * k + ema * (1 - k);
  }
  return ema;
}

/**
 * Calculate RSI (Relative Strength Index)
 */
export function calculateRSI(prices, period = 14) {
  if (prices.length < period + 1) return 50; // Neutral default
  
  let gains = 0, losses = 0;
  
  for (let i = 1; i <= period; i++) {
    const diff = prices[prices.length - i] - prices[prices.length - i - 1];
    if (diff >= 0) gains += diff;
    else losses -= diff;
  }
  
  const avgGain = gains / period;
  const avgLoss = losses / period;
  
  if (avgLoss === 0) return 100;
  const rs = avgGain / avgLoss;
  return 100 - 100 / (1 + rs);
}

/**
 * Calculate MACD
 */
export function calculateMACD(prices) {
  const ema12 = calculateEMA(prices, 12);
  const ema26 = calculateEMA(prices, 26);
  if (!ema12 || !ema26) return null;
  
  const macdLine = ema12 - ema26;
  
  // Signal line: 9-period EMA of MACD
  // Simplified: just return the MACD line and a basic signal
  const signal = macdLine * 0.9; // approximation
  const histogram = macdLine - signal;
  
  return { macdLine, signal, histogram };
}

/**
 * Calculate Bollinger Bands
 */
export function calculateBollingerBands(prices, period = 20, multiplier = 2) {
  if (prices.length < period) return null;
  
  const slice = prices.slice(-period);
  const sma = slice.reduce((a, b) => a + b, 0) / period;
  const variance = slice.reduce((sum, p) => sum + Math.pow(p - sma, 2), 0) / period;
  const stdDev = Math.sqrt(variance);
  
  return {
    upper: sma + multiplier * stdDev,
    middle: sma,
    lower: sma - multiplier * stdDev,
  };
}

/**
 * Detect trend based on multiple timeframes
 */
export function detectTrend(prices) {
  if (prices.length < 50) return "NEUTRAL";
  
  const sma20 = calculateSMA(prices, 20);
  const sma50 = calculateSMA(prices, Math.min(50, prices.length));
  const current = prices[prices.length - 1];
  
  if (!sma20 || !sma50) return "NEUTRAL";
  
  // Short-term trend
  const shortTrend = current > sma20 ? 1 : -1;
  
  // Medium-term trend
  const medTrend = sma20 > sma50 ? 1 : -1;
  
  // Price momentum (last 5 periods)
  const recent5 = prices.slice(-5);
  const momentum = recent5[recent5.length - 1] - recent5[0];
  const momentumScore = momentum > 0 ? 1 : -1;
  
  const total = shortTrend + medTrend + momentumScore;
  
  if (total >= 2) return "UPTREND";
  if (total <= -2) return "DOWNTREND";
  return "SIDEWAYS";
}

/**
 * Main prediction & recommendation engine
 */
export function analyzeSStock(historicalData) {
  if (!historicalData || historicalData.length < 5) {
    return {
      recommendation: "HOLD",
      confidence: 0,
      trend: "NEUTRAL",
      signals: [],
      technicals: {},
    };
  }
  
  const closes = historicalData.map((d) => d.close);
  const current = closes[closes.length - 1];
  
  // Calculate indicators
  const rsi = calculateRSI(closes, 14);
  const sma20 = calculateSMA(closes, Math.min(20, closes.length));
  const sma50 = calculateSMA(closes, Math.min(50, closes.length));
  const ema20 = calculateEMA(closes, Math.min(20, closes.length));
  const macd = calculateMACD(closes);
  const bb = calculateBollingerBands(closes, Math.min(20, closes.length));
  const trend = detectTrend(closes);
  
  // Scoring system: positive = bullish, negative = bearish
  let score = 0;
  const signals = [];
  
  // RSI signals
  if (rsi !== null) {
    if (rsi < 30) {
      score += 2;
      signals.push({ type: "BUY", indicator: "RSI", reason: `RSI at ${rsi.toFixed(1)} — oversold condition, potential reversal` });
    } else if (rsi < 40) {
      score += 1;
      signals.push({ type: "WEAK_BUY", indicator: "RSI", reason: `RSI at ${rsi.toFixed(1)} — approaching oversold territory` });
    } else if (rsi > 70) {
      score -= 2;
      signals.push({ type: "SELL", indicator: "RSI", reason: `RSI at ${rsi.toFixed(1)} — overbought condition, consider booking profits` });
    } else if (rsi > 60) {
      score -= 1;
      signals.push({ type: "WEAK_SELL", indicator: "RSI", reason: `RSI at ${rsi.toFixed(1)} — approaching overbought territory` });
    } else {
      signals.push({ type: "NEUTRAL", indicator: "RSI", reason: `RSI at ${rsi.toFixed(1)} — neutral momentum` });
    }
  }
  
  // Moving Average signals
  if (sma20 !== null) {
    if (current > sma20) {
      score += 1;
      signals.push({ type: "BUY", indicator: "SMA20", reason: `Price ₹${current.toFixed(2)} above SMA20 ₹${sma20.toFixed(2)} — bullish` });
    } else {
      score -= 1;
      signals.push({ type: "SELL", indicator: "SMA20", reason: `Price ₹${current.toFixed(2)} below SMA20 ₹${sma20.toFixed(2)} — bearish` });
    }
  }
  
  if (sma50 !== null) {
    if (current > sma50) {
      score += 1;
      signals.push({ type: "BUY", indicator: "SMA50", reason: `Price above SMA50 — medium-term uptrend confirmed` });
    } else {
      score -= 1;
      signals.push({ type: "SELL", indicator: "SMA50", reason: `Price below SMA50 — medium-term downtrend` });
    }
  }
  
  // Golden Cross / Death Cross
  if (sma20 !== null && sma50 !== null) {
    if (sma20 > sma50) {
      score += 1;
      signals.push({ type: "BUY", indicator: "MA Cross", reason: "SMA20 above SMA50 — Golden Cross pattern" });
    } else {
      score -= 1;
      signals.push({ type: "SELL", indicator: "MA Cross", reason: "SMA20 below SMA50 — Death Cross pattern" });
    }
  }
  
  // MACD signals
  if (macd !== null) {
    if (macd.histogram > 0) {
      score += 1;
      signals.push({ type: "BUY", indicator: "MACD", reason: "MACD histogram positive — bullish momentum" });
    } else {
      score -= 1;
      signals.push({ type: "SELL", indicator: "MACD", reason: "MACD histogram negative — bearish momentum" });
    }
  }
  
  // Bollinger Bands signals
  if (bb !== null) {
    if (current < bb.lower) {
      score += 1;
      signals.push({ type: "BUY", indicator: "Bollinger", reason: "Price below lower Bollinger Band — potential mean reversion" });
    } else if (current > bb.upper) {
      score -= 1;
      signals.push({ type: "SELL", indicator: "Bollinger", reason: "Price above upper Bollinger Band — overbought" });
    }
  }
  
  // Trend confirmation
  if (trend === "UPTREND") {
    score += 1;
    signals.push({ type: "BUY", indicator: "Trend", reason: "Strong uptrend detected across multiple timeframes" });
  } else if (trend === "DOWNTREND") {
    score -= 1;
    signals.push({ type: "SELL", indicator: "Trend", reason: "Downtrend detected — negative momentum" });
  }
  
  // Determine recommendation
  let recommendation;
  let confidence;
  let predictionDirection;
  
  if (score >= 3) {
    recommendation = "BUY";
    confidence = Math.min(95, 50 + score * 8);
    predictionDirection = "UP";
  } else if (score <= -3) {
    recommendation = "SELL";
    confidence = Math.min(95, 50 + Math.abs(score) * 8);
    predictionDirection = "DOWN";
  } else if (score >= 1) {
    recommendation = "HOLD";
    confidence = 40 + score * 5;
    predictionDirection = "SLIGHT_UP";
  } else if (score <= -1) {
    recommendation = "HOLD";
    confidence = 40 + Math.abs(score) * 5;
    predictionDirection = "SLIGHT_DOWN";
  } else {
    recommendation = "HOLD";
    confidence = 40;
    predictionDirection = "NEUTRAL";
  }
  
  // Price target projection (simple momentum-based)
  const recentChange = (current - closes[Math.max(0, closes.length - 5)]) / closes[Math.max(0, closes.length - 5)];
  const projectedChange = recentChange * 1.5;
  const priceTarget = current * (1 + projectedChange);
  
  return {
    recommendation,
    confidence: Math.round(confidence),
    trend,
    predictionDirection,
    score,
    priceTarget: parseFloat(priceTarget.toFixed(2)),
    signals: signals.slice(0, 6), // Top 6 signals
    technicals: {
      rsi: rsi ? parseFloat(rsi.toFixed(2)) : null,
      sma20: sma20 ? parseFloat(sma20.toFixed(2)) : null,
      sma50: sma50 ? parseFloat(sma50.toFixed(2)) : null,
      ema20: ema20 ? parseFloat(ema20.toFixed(2)) : null,
      macd: macd ? {
        line: parseFloat(macd.macdLine.toFixed(4)),
        signal: parseFloat(macd.signal.toFixed(4)),
        histogram: parseFloat(macd.histogram.toFixed(4)),
      } : null,
      bollingerBands: bb ? {
        upper: parseFloat(bb.upper.toFixed(2)),
        middle: parseFloat(bb.middle.toFixed(2)),
        lower: parseFloat(bb.lower.toFixed(2)),
      } : null,
    },
  };
}
