// pages/api/search.js
import { STOCK_SUGGESTIONS } from '../../lib/mockData';

export default async function handler(req, res) {
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Cache-Control', 's-maxage=3600');

  const { q } = req.query;

  if (!q || q.length < 1) {
    return res.status(200).json({ results: STOCK_SUGGESTIONS.slice(0, 8) });
  }

  const query = q.toUpperCase();

  // Try Yahoo Finance search
  try {
    const yf = await import('yahoo-finance2');
    const results = await yf.default.search(q, { lang: 'en-IN', region: 'IN' });

    if (results?.quotes && results.quotes.length > 0) {
      const filtered = results.quotes
        .filter((r) => r.quoteType === 'EQUITY' && r.symbol)
        .slice(0, 8)
        .map((r) => ({
          symbol: r.symbol,
          name: r.longname || r.shortname || r.symbol,
          sector: r.sector || null,
        }));

      if (filtered.length > 0) {
        return res.status(200).json({ results: filtered });
      }
    }
  } catch (err) {
    console.warn('Search failed:', err.message);
  }

  // Fallback: search mock suggestions
  const filtered = STOCK_SUGGESTIONS.filter(
    (s) =>
      s.symbol.includes(query) ||
      s.name.toUpperCase().includes(query) ||
      s.sector?.toUpperCase().includes(query)
  ).slice(0, 8);

  return res.status(200).json({ results: filtered.length > 0 ? filtered : STOCK_SUGGESTIONS.slice(0, 8) });
}
