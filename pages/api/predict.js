// pages/api/predict.js
import { generateHistoricalData, MOCK_STOCKS } from '../../lib/mockData';
import { analyzeSStock } from '../../lib/prediction';

export default async function handler(req, res) {
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Cache-Control', 's-maxage=60, stale-while-revalidate');

  const { symbol } = req.query;

  if (!symbol) {
    return res.status(400).json({ error: 'Symbol is required' });
  }

  let normalizedSymbol = symbol.toUpperCase();
  if (!normalizedSymbol.includes('.') && !normalizedSymbol.startsWith('^')) {
    normalizedSymbol = `${normalizedSymbol}.NS`;
  }

  let historicalData = null;

  try {
    const yf = await import('yahoo-finance2');
    const result = await yf.default.historical(normalizedSymbol, {
      period1: new Date(Date.now() - 90 * 24 * 60 * 60 * 1000),
      interval: '1d',
    });

    if (result && result.length > 5) {
      historicalData = result.map((item) => ({
        date: item.date.toISOString(),
        open: item.open || 0,
        high: item.high || 0,
        low: item.low || 0,
        close: item.close || 0,
        volume: item.volume || 0,
      })).filter((d) => d.close > 0);
    }
  } catch (err) {
    console.warn('Historical data for prediction failed:', err.message);
  }

  // Fallback: generate mock historical data
  if (!historicalData || historicalData.length < 5) {
    const mockStock = MOCK_STOCKS[normalizedSymbol];
    const basePrice = mockStock?.price || 1000;
    historicalData = generateHistoricalData(basePrice, '3M');
  }

  const analysis = analyzeSStock(historicalData);

  return res.status(200).json({
    symbol: normalizedSymbol,
    ...analysis,
    dataPoints: historicalData.length,
    analyzedAt: new Date().toISOString(),
  });
}
