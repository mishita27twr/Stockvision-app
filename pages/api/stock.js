// pages/api/stock.js
import { MOCK_STOCKS, STOCK_SUGGESTIONS } from '../../lib/mockData';

export default async function handler(req, res) {
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Cache-Control', 's-maxage=30, stale-while-revalidate');

  const { symbol } = req.query;

  if (!symbol) {
    return res.status(400).json({ error: 'Symbol is required' });
  }

  // Normalize symbol - add .NS for NSE if not present
  let normalizedSymbol = symbol.toUpperCase();
  if (!normalizedSymbol.includes('.') && !normalizedSymbol.startsWith('^')) {
    normalizedSymbol = `${normalizedSymbol}.NS`;
  }

  try {
    const yf = await import('yahoo-finance2');
    const quote = await yf.default.quote(normalizedSymbol);

    if (quote && quote.regularMarketPrice) {
      // Find name from suggestions
      const suggestion = STOCK_SUGGESTIONS.find(
        (s) => s.symbol.toUpperCase() === normalizedSymbol
      );

      return res.status(200).json({
        symbol: normalizedSymbol,
        name: quote.longName || quote.shortName || suggestion?.name || normalizedSymbol,
        price: quote.regularMarketPrice,
        change: quote.regularMarketChange || 0,
        changePercent: quote.regularMarketChangePercent || 0,
        open: quote.regularMarketOpen || quote.regularMarketPrice,
        high: quote.regularMarketDayHigh || quote.regularMarketPrice,
        low: quote.regularMarketDayLow || quote.regularMarketPrice,
        previousClose: quote.regularMarketPreviousClose || quote.regularMarketPrice,
        volume: quote.regularMarketVolume || 0,
        marketCap: quote.marketCap || null,
        pe: quote.trailingPE || null,
        eps: quote.epsTrailingTwelveMonths || null,
        week52High: quote.fiftyTwoWeekHigh || null,
        week52Low: quote.fiftyTwoWeekLow || null,
        sector: suggestion?.sector || null,
        lastUpdated: new Date().toISOString(),
        status: 'live',
      });
    }
  } catch (err) {
    console.warn(`Yahoo Finance failed for ${normalizedSymbol}:`, err.message);
  }

  // Fallback: mock data
  const mockStock = MOCK_STOCKS[normalizedSymbol];
  if (mockStock) {
    const variation = (Math.random() - 0.5) * 0.005;
    const mockPrice = mockStock.price * (1 + variation);
    return res.status(200).json({
      ...mockStock,
      price: parseFloat(mockPrice.toFixed(2)),
      change: parseFloat((mockPrice - mockStock.previousClose).toFixed(2)),
      changePercent: parseFloat(((mockPrice - mockStock.previousClose) / mockStock.previousClose * 100).toFixed(2)),
      lastUpdated: new Date().toISOString(),
      status: 'mock',
    });
  }

  // Generic mock for unknown symbols
  const basePrice = 500 + Math.random() * 3000;
  const change = (Math.random() - 0.5) * 50;
  return res.status(200).json({
    symbol: normalizedSymbol,
    name: normalizedSymbol.replace('.NS', ''),
    price: parseFloat(basePrice.toFixed(2)),
    change: parseFloat(change.toFixed(2)),
    changePercent: parseFloat((change / basePrice * 100).toFixed(2)),
    open: parseFloat((basePrice - change * 0.5).toFixed(2)),
    high: parseFloat((basePrice + Math.abs(change) * 0.8).toFixed(2)),
    low: parseFloat((basePrice - Math.abs(change) * 0.8).toFixed(2)),
    previousClose: parseFloat((basePrice - change).toFixed(2)),
    volume: Math.floor(Math.random() * 5000000 + 500000),
    lastUpdated: new Date().toISOString(),
    status: 'mock',
  });
}
