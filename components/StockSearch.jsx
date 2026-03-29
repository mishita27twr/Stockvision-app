// components/StockSearch.jsx
import { useState, useEffect, useRef } from 'react';

export default function StockSearch({ onSearch, currentSymbol }) {
  const [query, setQuery] = useState('');
  const [suggestions, setSuggestions] = useState([]);
  const [showDropdown, setShowDropdown] = useState(false);
  const [loading, setLoading] = useState(false);
  const debounceRef = useRef(null);
  const wrapperRef = useRef(null);

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (wrapperRef.current && !wrapperRef.current.contains(e.target)) {
        setShowDropdown(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const fetchSuggestions = async (q) => {
    if (!q || q.length < 1) {
      setSuggestions([]);
      return;
    }
    setLoading(true);
    try {
      const res = await fetch(`/api/search?q=${encodeURIComponent(q)}`);
      const data = await res.json();
      setSuggestions(data.results || []);
    } catch (e) {
      setSuggestions([]);
    }
    setLoading(false);
  };

  const handleInput = (e) => {
    const val = e.target.value;
    setQuery(val);
    setShowDropdown(true);
    clearTimeout(debounceRef.current);
    debounceRef.current = setTimeout(() => fetchSuggestions(val), 250);
  };

  const handleSelect = (stock) => {
    setQuery(stock.name || stock.symbol);
    setShowDropdown(false);
    onSearch(stock.symbol);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (query.trim()) {
      setShowDropdown(false);
      onSearch(query.trim().toUpperCase());
    }
  };

  return (
    <div ref={wrapperRef} style={{ position: 'relative', width: '100%' }}>
      <form onSubmit={handleSubmit} style={{ display: 'flex', gap: '8px' }}>
        <div style={{ position: 'relative', flex: 1 }}>
          <input
            type="text"
            value={query}
            onChange={handleInput}
            onFocus={() => { if (query.length >= 1) setShowDropdown(true); else fetchSuggestions(''); setShowDropdown(true); }}
            placeholder="Search stocks... (e.g. RELIANCE, TCS, INFY)"
            className="search-input"
            autoComplete="off"
          />
          {loading && (
            <span style={{
              position: 'absolute', right: '12px', top: '50%',
              transform: 'translateY(-50%)', opacity: 0.5, fontSize: '12px'
            }}>
              ⟳
            </span>
          )}
        </div>
        <button type="submit" className="btn-primary">
          Search
        </button>
      </form>

      {showDropdown && suggestions.length > 0 && (
        <ul className="suggestions-dropdown">
          {suggestions.map((stock) => (
            <li
              key={stock.symbol}
              onClick={() => handleSelect(stock)}
              className="suggestion-item"
            >
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <div>
                  <span className="suggestion-symbol">{stock.symbol.replace('.NS', '')}</span>
                  <span className="suggestion-name">{stock.name}</span>
                </div>
                {stock.sector && (
                  <span className="suggestion-sector">{stock.sector}</span>
                )}
              </div>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
