// pages/index.jsx
import { useState } from 'react';
import Head from 'next/head';
import StockSearch from '../components/StockSearch';
import StockInfo from '../components/StockInfo';
import StockChart from '../components/StockChart';
import PredictionCard from '../components/PredictionCard';
import MarketDashboard from '../components/MarketDashboard';
import Watchlist from '../components/Watchlist';

export default function Home() {
  const [selectedSymbol, setSelectedSymbol] = useState('RELIANCE.NS');
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const handleSearch = (symbol) => {
    let normalized = symbol.toUpperCase();
    if (!normalized.includes('.') && !normalized.startsWith('^')) {
      normalized += '.NS';
    }
    setSelectedSymbol(normalized);
    setSidebarOpen(false);
  };

  return (
    <>
      <Head>
        <title>StockVision — Indian Market Intelligence</title>
        <meta name="description" content="AI-powered stock market prediction for Indian equities" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <link rel="icon" href="data:image/svg+xml,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100'><text y='.9em' font-size='90'>📈</text></svg>" />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=Space+Mono:wght@400;700&family=DM+Sans:wght@300;400;500;600;700&display=swap" rel="stylesheet" />
      </Head>

      <div className="app">
        {/* Top Navigation */}
        <header className="navbar">
          <div className="navbar-brand">
            <span className="brand-icon">📈</span>
            <span className="brand-name">StockVision</span>
            <span className="brand-tagline">AI Market Intelligence</span>
          </div>

          <div className="navbar-search">
            <StockSearch onSearch={handleSearch} currentSymbol={selectedSymbol} />
          </div>

          <div className="navbar-actions">
            <button className="mobile-menu-btn" onClick={() => setSidebarOpen(!sidebarOpen)}>
              ☰
            </button>
          </div>
        </header>

        <div className="app-body">
          {/* Left Sidebar */}
          <aside className={`sidebar ${sidebarOpen ? 'open' : ''}`}>
            <MarketDashboard onStockSelect={handleSearch} />
            <div style={{ height: '16px' }} />
            <Watchlist onSelect={handleSearch} currentSymbol={selectedSymbol} />
          </aside>

          {/* Main Content */}
          <main className="main-content">
            <StockInfo symbol={selectedSymbol} />
            <div className="chart-prediction-grid">
              <div className="chart-section">
                <StockChart symbol={selectedSymbol} />
              </div>
              <div className="prediction-section">
                <PredictionCard symbol={selectedSymbol} />
              </div>
            </div>
          </main>
        </div>

        {/* Mobile overlay */}
        {sidebarOpen && (
          <div className="sidebar-overlay" onClick={() => setSidebarOpen(false)} />
        )}
      </div>
    </>
  );
}
