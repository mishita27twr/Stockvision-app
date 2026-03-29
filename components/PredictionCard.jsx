// components/PredictionCard.jsx
import { useState, useEffect } from 'react';

const SIGNAL_ICONS = {
  BUY: '🟢',
  WEAK_BUY: '🟡',
  SELL: '🔴',
  WEAK_SELL: '🟠',
  NEUTRAL: '⚪',
};

const TREND_ICONS = {
  UPTREND: '📈',
  DOWNTREND: '📉',
  SIDEWAYS: '➡️',
  NEUTRAL: '➡️',
};

export default function PredictionCard({ symbol }) {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (!symbol) return;
    fetchPrediction();
  }, [symbol]);

  const fetchPrediction = async () => {
    setLoading(true);
    try {
      const res = await fetch(`/api/predict?symbol=${encodeURIComponent(symbol)}`);
      const json = await res.json();
      setData(json);
    } catch (e) {
      console.error('Prediction fetch failed:', e);
    }
    setLoading(false);
  };

  if (loading) return (
    <div className="prediction-card loading">
      <div className="loading-pulse">Analyzing {symbol}...</div>
    </div>
  );

  if (!data) return null;

  const rec = data.recommendation;
  const recClass = rec === 'BUY' ? 'rec-buy' : rec === 'SELL' ? 'rec-sell' : 'rec-hold';

  const rsiLevel =
    data.technicals?.rsi < 30 ? 'Oversold' :
    data.technicals?.rsi > 70 ? 'Overbought' : 'Neutral';

  return (
    <div className="prediction-card">
      <div className="prediction-header">
        <h3>🤖 AI Analysis</h3>
        <span className="confidence-badge">{data.confidence}% confidence</span>
      </div>

      {/* Main Recommendation */}
      <div className={`recommendation-display ${recClass}`}>
        <div className="rec-label">
          {rec === 'BUY' ? '🟢' : rec === 'SELL' ? '🔴' : '🟡'} {rec}
        </div>
        <div className="rec-trend">
          {TREND_ICONS[data.trend]} {data.trend}
        </div>
      </div>

      {/* Confidence Bar */}
      <div className="confidence-bar-wrap">
        <div className="confidence-bar-label">
          <span>Confidence</span>
          <span>{data.confidence}%</span>
        </div>
        <div className="confidence-bar-track">
          <div
            className={`confidence-bar-fill ${recClass}`}
            style={{ width: `${data.confidence}%` }}
          />
        </div>
      </div>

      {/* Technicals Grid */}
      <div className="technicals-grid">
        {data.technicals?.rsi !== null && (
          <div className="technical-item">
            <span className="tech-label">RSI (14)</span>
            <span className={`tech-value ${data.technicals.rsi < 30 ? 'value-green' : data.technicals.rsi > 70 ? 'value-red' : ''}`}>
              {data.technicals.rsi?.toFixed(1)} <small>{rsiLevel}</small>
            </span>
          </div>
        )}
        {data.technicals?.sma20 && (
          <div className="technical-item">
            <span className="tech-label">SMA 20</span>
            <span className="tech-value">₹{data.technicals.sma20?.toFixed(2)}</span>
          </div>
        )}
        {data.technicals?.sma50 && (
          <div className="technical-item">
            <span className="tech-label">SMA 50</span>
            <span className="tech-value">₹{data.technicals.sma50?.toFixed(2)}</span>
          </div>
        )}
        {data.technicals?.ema20 && (
          <div className="technical-item">
            <span className="tech-label">EMA 20</span>
            <span className="tech-value">₹{data.technicals.ema20?.toFixed(2)}</span>
          </div>
        )}
        {data.technicals?.bollingerBands && (
          <>
            <div className="technical-item">
              <span className="tech-label">BB Upper</span>
              <span className="tech-value">₹{data.technicals.bollingerBands.upper?.toFixed(2)}</span>
            </div>
            <div className="technical-item">
              <span className="tech-label">BB Lower</span>
              <span className="tech-value">₹{data.technicals.bollingerBands.lower?.toFixed(2)}</span>
            </div>
          </>
        )}
        {data.priceTarget && (
          <div className="technical-item">
            <span className="tech-label">Price Target</span>
            <span className={`tech-value ${data.predictionDirection?.includes('UP') ? 'value-green' : 'value-red'}`}>
              ₹{data.priceTarget?.toFixed(2)}
            </span>
          </div>
        )}
      </div>

      {/* Signal List */}
      {data.signals && data.signals.length > 0 && (
        <div className="signals-section">
          <h4>📡 Signals</h4>
          <ul className="signals-list">
            {data.signals.map((sig, i) => (
              <li key={i} className="signal-item">
                <span className="signal-icon">{SIGNAL_ICONS[sig.type] || '⚪'}</span>
                <span className="signal-indicator">{sig.indicator}</span>
                <span className="signal-reason">{sig.reason}</span>
              </li>
            ))}
          </ul>
        </div>
      )}

      <div className="disclaimer">
        ⚠️ For educational purposes only. Not financial advice.
      </div>
    </div>
  );
}
