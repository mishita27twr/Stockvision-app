// components/StockInfo.jsx
import { useState, useEffect } from 'react';

function formatMarketCap(val) {
  if (!val) return 'N/A';
  if (val >= 1e12) return `₹${(val / 1e12).toFixed(2)}T`;
  if (val >= 1e9) return `₹${(val / 1e9).toFixed(2)}B`;
  if (val >= 1e7) return `₹${(val / 1e7).toFixed(2)}Cr`;
  return `₹${val.toLocaleString('en-IN')}`;
}

function formatVolume(val) {
  if (!val) return 'N/A';
  if (val >= 1e7) return `${(val / 1e7).toFixed(2)}Cr`;
  if (val >= 1e5) return `${(val / 1e5).toFixed(2)}L`;
  return val.toLocaleString('en-IN');
}

export default function StockInfo({ symbol }) {
  const [stock, setStock] = useState(null);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (!symbol) return;
    fetchStock();
    const interval = setInterval(fetchStock, 30000); // Refresh every 30s
    return () => clearInterval(interval);
  }, [symbol]);

  const fetchStock = async () => {
    setLoading(true);
    try {
      const res = await fetch(`/api/stock?symbol=${encodeURIComponent(symbol)}`);
      const data = await res.json();
      setStock(data);
    } catch (e) {
      console.error('Stock fetch failed:', e);
    }
    setLoading(false);
  };

  if (loading && !stock) return (
    <div className="stock-info-card">
      <div className="loading-pulse">Loading stock data...</div>
    </div>
  );

  if (!stock) return null;

  const isPositive = stock.change >= 0;
  const changeColor = isPositive ? 'var(--green)' : 'var(--red)';

  return (
    <div className="stock-info-card">
      {stock.status === 'mock' && (
        <div className="mock-badge">📊 Demo Data</div>
      )}

      <div className="stock-header">
        <div>
          <div className="stock-symbol">{stock.symbol?.replace('.NS', '')}</div>
          <div className="stock-name">{stock.name}</div>
          {stock.sector && <div className="stock-sector">{stock.sector}</div>}
        </div>
        <div className="stock-price-block">
          <div className="stock-price">₹{stock.price?.toLocaleString('en-IN', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</div>
          <div className="stock-change" style={{ color: changeColor }}>
            {isPositive ? '▲' : '▼'} {Math.abs(stock.change).toFixed(2)} ({Math.abs(stock.changePercent).toFixed(2)}%)
          </div>
        </div>
      </div>

      <div className="stock-stats-grid">
        <div className="stat-item">
          <span className="stat-label">Open</span>
          <span className="stat-value">₹{stock.open?.toFixed(2)}</span>
        </div>
        <div className="stat-item">
          <span className="stat-label">Day High</span>
          <span className="stat-value" style={{ color: 'var(--green)' }}>₹{stock.high?.toFixed(2)}</span>
        </div>
        <div className="stat-item">
          <span className="stat-label">Day Low</span>
          <span className="stat-value" style={{ color: 'var(--red)' }}>₹{stock.low?.toFixed(2)}</span>
        </div>
        <div className="stat-item">
          <span className="stat-label">Prev Close</span>
          <span className="stat-value">₹{stock.previousClose?.toFixed(2)}</span>
        </div>
        <div className="stat-item">
          <span className="stat-label">Volume</span>
          <span className="stat-value">{formatVolume(stock.volume)}</span>
        </div>
        <div className="stat-item">
          <span className="stat-label">Mkt Cap</span>
          <span className="stat-value">{formatMarketCap(stock.marketCap)}</span>
        </div>
        {stock.pe && (
          <div className="stat-item">
            <span className="stat-label">P/E Ratio</span>
            <span className="stat-value">{stock.pe?.toFixed(2)}</span>
          </div>
        )}
        {stock.week52High && (
          <div className="stat-item">
            <span className="stat-label">52W High</span>
            <span className="stat-value" style={{ color: 'var(--green)' }}>₹{stock.week52High?.toFixed(2)}</span>
          </div>
        )}
        {stock.week52Low && (
          <div className="stat-item">
            <span className="stat-label">52W Low</span>
            <span className="stat-value" style={{ color: 'var(--red)' }}>₹{stock.week52Low?.toFixed(2)}</span>
          </div>
        )}
      </div>

      <div className="last-updated">
        Last updated: {new Date(stock.lastUpdated).toLocaleTimeString('en-IN')}
        {stock.status === 'live' && <span className="live-dot" />}
      </div>
    </div>
  );
}
