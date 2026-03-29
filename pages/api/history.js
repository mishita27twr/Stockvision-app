// pages/api/history.js
import { generateHistoricalData, MOCK_STOCKS } from '../../lib/mockData';

// Map range to yahoo-finance2 periods
const RANGE_MAP = {
  '1D': { period1: () => new Date(Date.now() - 24 * 60 * 60 * 1000), interval: '5m' },
  '1W': { period1: () => new Date(Date.now() - 7 * 24 * 60 * 60 * 1000), interval: '1h' },
  '1M': { period1: () => new Date(Date.now() - 30 * 24 * 60 * 60 * 1000), interval: '1d' },
  '3M': { period1: () => new Date(Date.now() - 90 * 24 * 60 * 60 * 1000), interval: '1d' },
  '1Y': { period1: () => new Date(Date.now() - 365 * 24 * 60 * 60 * 1000), interval: '1wk' },
  '5Y': { period1: () => new Date(Date.now() - 5 * 365 * 24 * 60 * 60 * 1000), interval: '1mo' },
};

export default async function handler(req, res) {
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Cache-Control', 's-maxage=300, stale-while-revalidate');

  const { symbol, range = '1M' } = req.query;

  if (!symbol) {
    return res.status(400).json({ error: 'Symbol is required' });
  }

  let normalizedSymbol = symbol.toUpperCase();
  if (!normalizedSymbol.includes('.') && !normalizedSymbol.startsWith('^')) {
    normalizedSymbol = `${normalizedSymbol}.NS`;
  }

  const rangeConfig = RANGE_MAP[range] || RANGE_MAP['1M'];

  try {
    const yf = await import('yahoo-finance2');
    const result = await yf.default.historical(normalizedSymbol, {
      period1: rangeConfig.period1(),
      interval: rangeConfig.interval,
    });

    if (result && result.length > 0) {
      const data = result.map((item) => ({
        date: item.date.toISOString(),
        timestamp: item.date.getTime(),
        open: parseFloat((item.open || 0).toFixed(2)),
        high: parseFloat((item.high || 0).toFixed(2)),
        low: parseFloat((item.low || 0).toFixed(2)),
        close: parseFloat((item.close || 0).toFixed(2)),
        volume: item.volume || 0,
      })).filter((d) => d.close > 0);

      return res.status(200).json({ data, status: 'live', symbol: normalizedSymbol, range });
    }
  } catch (err) {
    console.warn(`Historical data failed for ${normalizedSymbol}:`, err.message);
  }

  // Fallback: generate realistic mock data
  const mockStock = MOCK_STOCKS[normalizedSymbol];
  const basePrice = mockStock?.price || 1000;
  const data = generateHistoricalData(basePrice, range);

  return res.status(200).json({ data, status: 'mock', symbol: normalizedSymbol, range });
}
