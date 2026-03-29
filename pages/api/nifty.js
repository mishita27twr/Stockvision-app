// pages/api/nifty.js
import { MOCK_NIFTY } from '../../lib/mockData';

export default async function handler(req, res) {
  // Set CORS headers
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Cache-Control', 's-maxage=60, stale-while-revalidate');

  try {
    // Try yahoo-finance2
    const yf = await import('yahoo-finance2');
    const quote = await yf.default.quote('^NSEI');

    if (quote && quote.regularMarketPrice) {
      return res.status(200).json({
        symbol: '^NSEI',
        name: 'NIFTY 50',
        price: quote.regularMarketPrice,
        change: quote.regularMarketChange || 0,
        changePercent: quote.regularMarketChangePercent || 0,
        open: quote.regularMarketOpen || quote.regularMarketPrice,
        high: quote.regularMarketDayHigh || quote.regularMarketPrice,
        low: quote.regularMarketDayLow || quote.regularMarketPrice,
        previousClose: quote.regularMarketPreviousClose || quote.regularMarketPrice,
        volume: quote.regularMarketVolume || 0,
        lastUpdated: new Date().toISOString(),
        status: 'live',
      });
    }
  } catch (err) {
    console.warn('Yahoo Finance API failed, using mock data:', err.message);
  }

  // Fallback: mock data with slight random variation
  const variation = (Math.random() - 0.5) * 0.01;
  const mockPrice = MOCK_NIFTY.price * (1 + variation);
  
  return res.status(200).json({
    ...MOCK_NIFTY,
    price: parseFloat(mockPrice.toFixed(2)),
    change: parseFloat((mockPrice - MOCK_NIFTY.previousClose).toFixed(2)),
    changePercent: parseFloat(((mockPrice - MOCK_NIFTY.previousClose) / MOCK_NIFTY.previousClose * 100).toFixed(2)),
    lastUpdated: new Date().toISOString(),
    status: 'mock',
  });
}
