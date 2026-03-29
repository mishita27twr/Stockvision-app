// components/Watchlist.jsx
import { useState, useEffect } from 'react';

export default function Watchlist({ onSelect, currentSymbol }) {
  const [watchlist, setWatchlist] = useState([]);
  const [prices, setPrices] = useState({});
  const [newSymbol, setNewSymbol] = useState('');

  useEffect(() => {
    const saved = localStorage.getItem('stockvision_watchlist');
    if (saved) {
      try { setWatchlist(JSON.parse(saved)); } catch (e) {}
    } else {
      // Default watchlist
      const defaults = ['RELIANCE.NS', 'TCS.NS', 'HDFCBANK.NS', 'INFY.NS'];
      setWatchlist(defaults);
      localStorage.setItem('stockvision_watchlist', JSON.stringify(defaults));
    }
  }, []);

  useEffect(() => {
    if (watchlist.length > 0) {
      fetchPrices();
      const interval = setInterval(fetchPrices, 45000);
      return () => clearInterval(interval);
    }
  }, [watchlist]);

  const fetchPrices = async () => {
    const results = await Promise.allSettled(
      watchlist.map((sym) =>
        fetch(`/api/stock?symbol=${sym}`).then((r) => r.json())
      )
    );
    const newPrices = {};
    results.forEach((r, i) => {
      if (r.status === 'fulfilled' && r.value?.price) {
        newPrices[watchlist[i]] = r.value;
      }
    });
    setPrices(newPrices);
  };

  const addToWatchlist = (e) => {
    e.preventDefault();
    if (!newSymbol.trim()) return;
    let sym = newSymbol.trim().toUpperCase();
    if (!sym.includes('.')) sym += '.NS';
    if (!watchlist.includes(sym)) {
      const updated = [...watchlist, sym];
      setWatchlist(updated);
      localStorage.setItem('stockvision_watchlist', JSON.stringify(updated));
    }
    setNewSymbol('');
  };

  const removeFromWatchlist = (sym, e) => {
    e.stopPropagation();
    const updated = watchlist.filter((s) => s !== sym);
    setWatchlist(updated);
    localStorage.setItem('stockvision_watchlist', JSON.stringify(updated));
  };

  return (
    <div className="watchlist">
      <h3>⭐ Watchlist</h3>

      <form onSubmit={addToWatchlist} style={{ display: 'flex', gap: '6px', marginBottom: '12px' }}>
        <input
          type="text"
          value={newSymbol}
          onChange={(e) => setNewSymbol(e.target.value)}
          placeholder="Add symbol..."
          className="watchlist-input"
        />
        <button type="submit" className="btn-sm">+</button>
      </form>

      <div className="watchlist-items">
        {watchlist.map((sym) => {
          const data = prices[sym];
          const isActive = sym === currentSymbol;
          const isPositive = data?.change >= 0;

          return (
            <div
              key={sym}
              className={`watchlist-item ${isActive ? 'active' : ''}`}
              onClick={() => onSelect(sym)}
            >
              <div className="watchlist-item-left">
                <span className="watchlist-symbol">{sym.replace('.NS', '')}</span>
                {data?.price && (
                  <span className={`watchlist-change ${isPositive ? 'green' : 'red'}`}>
                    {isPositive ? '+' : ''}{data.changePercent?.toFixed(2)}%
                  </span>
                )}
              </div>
              <div className="watchlist-item-right">
                {data?.price ? (
                  <span className="watchlist-price">₹{data.price?.toFixed(2)}</span>
                ) : (
                  <span className="watchlist-loading">…</span>
                )}
                <button
                  onClick={(e) => removeFromWatchlist(sym, e)}
                  className="watchlist-remove"
                  title="Remove"
                >×</button>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
