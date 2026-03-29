// pages/api/market.js
import { TOP_GAINERS, TOP_LOSERS, MOCK_NIFTY } from '../../lib/mockData';

export default async function handler(req, res) {
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Cache-Control', 's-maxage=120, stale-while-revalidate');

  let gainers = TOP_GAINERS;
  let losers = TOP_LOSERS;
  let niftyData = MOCK_NIFTY;
  let status = 'mock';

  try {
    const yf = await import('yahoo-finance2');

    // Try to get NIFTY
    const niftyQuote = await yf.default.quote('^NSEI');
    if (niftyQuote?.regularMarketPrice) {
      niftyData = {
        symbol: '^NSEI',
        name: 'NIFTY 50',
        price: niftyQuote.regularMarketPrice,
        change: niftyQuote.regularMarketChange || 0,
        changePercent: niftyQuote.regularMarketChangePercent || 0,
        previousClose: niftyQuote.regularMarketPreviousClose || niftyQuote.regularMarketPrice,
      };
      status = 'live';
    }

    // Try to get top movers
    const topSymbols = [
      'RELIANCE.NS', 'TCS.NS', 'HDFCBANK.NS', 'INFY.NS', 'ICICIBANK.NS',
      'WIPRO.NS', 'BAJFINANCE.NS', 'HINDUNILVR.NS', 'TATAMOTORS.NS', 'SUNPHARMA.NS'
    ];

    const quotes = await Promise.allSettled(
      topSymbols.map((sym) => yf.default.quote(sym))
    );

    const stockData = quotes
      .filter((r) => r.status === 'fulfilled' && r.value?.regularMarketPrice)
      .map((r) => ({
        symbol: r.value.symbol,
        name: r.value.shortName || r.value.longName || r.value.symbol,
        price: r.value.regularMarketPrice,
        change: r.value.regularMarketChange || 0,
        changePercent: r.value.regularMarketChangePercent || 0,
      }));

    if (stockData.length >= 4) {
      gainers = stockData.filter((s) => s.changePercent > 0).sort((a, b) => b.changePercent - a.changePercent).slice(0, 5);
      losers = stockData.filter((s) => s.changePercent < 0).sort((a, b) => a.changePercent - b.changePercent).slice(0, 5);
      if (gainers.length === 0) gainers = TOP_GAINERS;
      if (losers.length === 0) losers = TOP_LOSERS;
    }
  } catch (err) {
    console.warn('Market data fetch failed:', err.message);
  }

  // Add variation to mock data
  const enrichedGainers = gainers.map((s) => ({
    ...s,
    changePercent: typeof s.changePercent === 'number' ? s.changePercent : parseFloat(s.changePercent),
  }));

  const enrichedLosers = losers.map((s) => ({
    ...s,
    changePercent: typeof s.changePercent === 'number' ? s.changePercent : parseFloat(s.changePercent),
  }));

  return res.status(200).json({
    nifty: niftyData,
    gainers: enrichedGainers,
    losers: enrichedLosers,
    marketTrend: niftyData.change >= 0 ? 'BULLISH' : 'BEARISH',
    lastUpdated: new Date().toISOString(),
    status,
  });
}
