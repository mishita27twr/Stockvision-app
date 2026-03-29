// components/StockChart.jsx
import { useState, useEffect } from 'react';
import {
  ResponsiveContainer,
  ComposedChart,
  Line,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ReferenceLine,
} from 'recharts';

const RANGES = ['1D', '1W', '1M', '3M', '1Y', '5Y'];

function formatDate(dateStr, range) {
  const d = new Date(dateStr);
  if (range === '1D') return d.toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit' });
  if (range === '1W') return d.toLocaleDateString('en-IN', { weekday: 'short', day: 'numeric' });
  if (range === '1Y' || range === '5Y') return d.toLocaleDateString('en-IN', { month: 'short', year: '2-digit' });
  return d.toLocaleDateString('en-IN', { day: 'numeric', month: 'short' });
}

function formatPrice(value) {
  if (value >= 1000) return `₹${(value / 1000).toFixed(1)}K`;
  return `₹${value?.toFixed(2)}`;
}

const CustomTooltip = ({ active, payload, label, range }) => {
  if (!active || !payload?.length) return null;
  const data = payload[0]?.payload;
  return (
    <div className="chart-tooltip">
      <div className="tooltip-date">{formatDate(label, range)}</div>
      <div className="tooltip-row">
        <span>Open</span><span>₹{data?.open?.toFixed(2)}</span>
      </div>
      <div className="tooltip-row">
        <span>High</span><span style={{ color: '#10b981' }}>₹{data?.high?.toFixed(2)}</span>
      </div>
      <div className="tooltip-row">
        <span>Low</span><span style={{ color: '#ef4444' }}>₹{data?.low?.toFixed(2)}</span>
      </div>
      <div className="tooltip-row">
        <span>Close</span><strong>₹{data?.close?.toFixed(2)}</strong>
      </div>
      <div className="tooltip-row">
        <span>Vol</span><span>{(data?.volume / 1000000).toFixed(2)}M</span>
      </div>
    </div>
  );
};

export default function StockChart({ symbol }) {
  const [range, setRange] = useState('1M');
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  useEffect(() => {
    if (!symbol) return;
    fetchHistory();
  }, [symbol, range]);

  const fetchHistory = async () => {
    setLoading(true);
    setError(null);
    try {
      const res = await fetch(`/api/history?symbol=${encodeURIComponent(symbol)}&range=${range}`);
      const json = await res.json();
      if (json.data && json.data.length > 0) {
        setData(json.data);
      } else {
        setError('No data available');
      }
    } catch (e) {
      setError('Failed to load chart data');
    }
    setLoading(false);
  };

  const isPositive = data.length >= 2 && data[data.length - 1]?.close >= data[0]?.close;
  const chartColor = isPositive ? '#10b981' : '#ef4444';

  // Compute tick interval for X axis
  const tickInterval = Math.max(1, Math.floor(data.length / 6));
  const ticks = data.filter((_, i) => i % tickInterval === 0).map((d) => d.date);

  const minPrice = data.length ? Math.min(...data.map((d) => d.low)) * 0.998 : 0;
  const maxPrice = data.length ? Math.max(...data.map((d) => d.high)) * 1.002 : 0;

  return (
    <div className="chart-container">
      <div className="chart-header">
        <div className="range-selector">
          {RANGES.map((r) => (
            <button
              key={r}
              className={`range-btn ${range === r ? 'active' : ''}`}
              onClick={() => setRange(r)}
            >
              {r}
            </button>
          ))}
        </div>
      </div>

      {loading && (
        <div className="chart-loading">
          <div className="loading-skeleton" style={{ height: '300px' }}>
            <div className="skeleton-wave" />
          </div>
        </div>
      )}

      {error && !loading && (
        <div className="chart-error">{error}</div>
      )}

      {!loading && !error && data.length > 0 && (
        <ResponsiveContainer width="100%" height={320}>
          <ComposedChart data={data} margin={{ top: 10, right: 10, left: 0, bottom: 0 }}>
            <defs>
              <linearGradient id="areaGradient" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor={chartColor} stopOpacity={0.3} />
                <stop offset="95%" stopColor={chartColor} stopOpacity={0.02} />
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" />
            <XAxis
              dataKey="date"
              ticks={ticks}
              tickFormatter={(t) => formatDate(t, range)}
              tick={{ fill: 'var(--text-muted)', fontSize: 11 }}
              axisLine={false}
              tickLine={false}
            />
            <YAxis
              domain={[minPrice, maxPrice]}
              tickFormatter={formatPrice}
              tick={{ fill: 'var(--text-muted)', fontSize: 11 }}
              axisLine={false}
              tickLine={false}
              width={70}
            />
            <Tooltip content={<CustomTooltip range={range} />} />
            <Area
              type="monotone"
              dataKey="close"
              stroke={chartColor}
              strokeWidth={2}
              fill="url(#areaGradient)"
              dot={false}
              activeDot={{ r: 4, fill: chartColor }}
            />
          </ComposedChart>
        </ResponsiveContainer>
      )}
    </div>
  );
}
