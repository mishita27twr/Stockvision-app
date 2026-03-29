// components/MarketDashboard.jsx
import { useState, useEffect } from 'react';

export default function MarketDashboard({ onStockSelect }) {
  const [market, setMarket] = useState(null);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState('gainers');

  useEffect(() => {
    fetchMarket();
    const interval = setInterval(fetchMarket, 60000); // Refresh every minute
    return () => clearInterval(interval);
  }, []);

  const fetchMarket = async () => {
    try {
      const res = await fetch('/api/market');
      const data = await res.json();
      setMarket(data);
    } catch (e) {
      console.error('Market fetch failed:', e);
    }
    setLoading(false);
  };

  const nifty = market?.nifty;
  const isNiftyPositive = nifty?.change >= 0;

  return (
    <div className="market-dashboard">
      {/* NIFTY 50 Banner */}
      <div className={`nifty-banner ${isNiftyPositive ? 'positive' : 'negative'}`}>
        <div className="nifty-left">
          <div className="nifty-label">NIFTY 50</div>
          {loading ? (
            <div className="nifty-price loading-pulse">Loading...</div>
          ) : (
            <>
              <div className="nifty-price">
                {nifty?.price?.toLocaleString('en-IN', { minimumFractionDigits: 2 })}
              </div>
              <div className={`nifty-change ${isNiftyPositive ? 'green' : 'red'}`}>
                {isNiftyPositive ? '▲' : '▼'} {Math.abs(nifty?.change || 0).toFixed(2)}
                &nbsp;({Math.abs(nifty?.changePercent || 0).toFixed(2)}%)
              </div>
            </>
          )}
        </div>
        <div className="nifty-right">
          <div className={`market-trend-badge ${market?.marketTrend?.toLowerCase()}`}>
            {market?.marketTrend === 'BULLISH' ? '🐂 BULLISH' : '🐻 BEARISH'}
          </div>
          {market?.status === 'mock' && <div className="demo-note">Demo Mode</div>}
        </div>
      </div>

      {/* Movers Section */}
      <div className="movers-section">
        <div className="movers-tabs">
          <button
            className={`mover-tab ${activeTab === 'gainers' ? 'active' : ''}`}
            onClick={() => setActiveTab('gainers')}
          >
            🟢 Top Gainers
          </button>
          <button
            className={`mover-tab ${activeTab === 'losers' ? 'active' : ''}`}
            onClick={() => setActiveTab('losers')}
          >
            🔴 Top Losers
          </button>
        </div>

        <div className="movers-list">
          {loading ? (
            Array.from({ length: 5 }).map((_, i) => (
              <div key={i} className="mover-row skeleton" />
            ))
          ) : (
            (activeTab === 'gainers' ? market?.gainers : market?.losers)?.map((stock) => (
              <div
                key={stock.symbol}
                className="mover-row"
                onClick={() => onStockSelect(stock.symbol)}
              >
                <div className="mover-info">
                  <span className="mover-symbol">{stock.symbol?.replace('.NS', '')}</span>
                  <span className="mover-name">{stock.name}</span>
                </div>
                <div className="mover-price-block">
                  <span className="mover-price">₹{stock.price?.toFixed(2)}</span>
                  <span className={`mover-change ${stock.changePercent >= 0 ? 'green' : 'red'}`}>
                    {stock.changePercent >= 0 ? '+' : ''}{stock.changePercent?.toFixed(2)}%
                  </span>
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
}
