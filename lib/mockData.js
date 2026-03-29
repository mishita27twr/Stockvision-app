// lib/mockData.js
// Comprehensive mock data for fallback when APIs are unavailable

export const MOCK_NIFTY = {
  symbol: "^NSEI",
  name: "NIFTY 50",
  price: 22350.45,
  change: 187.30,
  changePercent: 0.84,
  open: 22163.15,
  high: 22412.80,
  low: 22101.50,
  previousClose: 22163.15,
  volume: 312450000,
  marketCap: null,
  lastUpdated: new Date().toISOString(),
  status: "mock",
};

export const MOCK_STOCKS = {
  "RELIANCE.NS": {
    symbol: "RELIANCE.NS",
    name: "Reliance Industries Ltd.",
    price: 2847.55,
    change: 34.20,
    changePercent: 1.22,
    open: 2813.35,
    high: 2861.00,
    low: 2808.70,
    previousClose: 2813.35,
    volume: 8234567,
    marketCap: 1927000000000,
  },
  "TCS.NS": {
    symbol: "TCS.NS",
    name: "Tata Consultancy Services",
    price: 3912.10,
    change: -28.45,
    changePercent: -0.72,
    open: 3940.55,
    high: 3955.00,
    low: 3899.20,
    previousClose: 3940.55,
    volume: 2145890,
    marketCap: 1423000000000,
  },
  "HDFCBANK.NS": {
    symbol: "HDFCBANK.NS",
    name: "HDFC Bank Ltd.",
    price: 1678.25,
    change: 12.80,
    changePercent: 0.77,
    open: 1665.45,
    high: 1685.00,
    low: 1660.30,
    previousClose: 1665.45,
    volume: 5678234,
    marketCap: 1247000000000,
  },
  "INFY.NS": {
    symbol: "INFY.NS",
    name: "Infosys Ltd.",
    price: 1789.60,
    change: -15.30,
    changePercent: -0.85,
    open: 1804.90,
    high: 1812.50,
    low: 1781.00,
    previousClose: 1804.90,
    volume: 3456789,
    marketCap: 745000000000,
  },
  "WIPRO.NS": {
    symbol: "WIPRO.NS",
    name: "Wipro Ltd.",
    price: 498.75,
    change: 7.45,
    changePercent: 1.51,
    open: 491.30,
    high: 502.00,
    low: 489.55,
    previousClose: 491.30,
    volume: 4512340,
    marketCap: 274000000000,
  },
  "HINDUNILVR.NS": {
    symbol: "HINDUNILVR.NS",
    name: "Hindustan Unilever Ltd.",
    price: 2345.80,
    change: -18.60,
    changePercent: -0.79,
    open: 2364.40,
    high: 2378.00,
    low: 2338.55,
    previousClose: 2364.40,
    volume: 987654,
    marketCap: 552000000000,
  },
  "ICICIBANK.NS": {
    symbol: "ICICIBANK.NS",
    name: "ICICI Bank Ltd.",
    price: 1089.45,
    change: 22.15,
    changePercent: 2.08,
    open: 1067.30,
    high: 1095.00,
    low: 1063.20,
    previousClose: 1067.30,
    volume: 9234567,
    marketCap: 768000000000,
  },
  "BAJFINANCE.NS": {
    symbol: "BAJFINANCE.NS",
    name: "Bajaj Finance Ltd.",
    price: 7234.90,
    change: 145.60,
    changePercent: 2.05,
    open: 7089.30,
    high: 7289.00,
    low: 7045.50,
    previousClose: 7089.30,
    volume: 1234567,
    marketCap: 436000000000,
  },
  "TATAMOTORS.NS": {
    symbol: "TATAMOTORS.NS",
    name: "Tata Motors Ltd.",
    price: 978.35,
    change: -12.45,
    changePercent: -1.26,
    open: 990.80,
    high: 998.00,
    low: 972.50,
    previousClose: 990.80,
    volume: 7823456,
    marketCap: 360000000000,
  },
  "SUNPHARMA.NS": {
    symbol: "SUNPHARMA.NS",
    name: "Sun Pharmaceutical Industries",
    price: 1567.20,
    change: 31.80,
    changePercent: 2.07,
    open: 1535.40,
    high: 1575.00,
    low: 1531.00,
    previousClose: 1535.40,
    volume: 2134567,
    marketCap: 375000000000,
  },
};

export const TOP_GAINERS = [
  { symbol: "BAJFINANCE.NS", name: "Bajaj Finance", price: 7234.90, change: 145.60, changePercent: 2.05 },
  { symbol: "ICICIBANK.NS", name: "ICICI Bank", price: 1089.45, change: 22.15, changePercent: 2.08 },
  { symbol: "SUNPHARMA.NS", name: "Sun Pharma", price: 1567.20, change: 31.80, changePercent: 2.07 },
  { symbol: "WIPRO.NS", name: "Wipro", price: 498.75, change: 7.45, changePercent: 1.51 },
  { symbol: "RELIANCE.NS", name: "Reliance", price: 2847.55, change: 34.20, changePercent: 1.22 },
];

export const TOP_LOSERS = [
  { symbol: "TATAMOTORS.NS", name: "Tata Motors", price: 978.35, change: -12.45, changePercent: -1.26 },
  { symbol: "INFY.NS", name: "Infosys", price: 1789.60, change: -15.30, changePercent: -0.85 },
  { symbol: "HINDUNILVR.NS", name: "HUL", price: 2345.80, change: -18.60, changePercent: -0.79 },
  { symbol: "TCS.NS", name: "TCS", price: 3912.10, change: -28.45, changePercent: -0.72 },
  { symbol: "HDFCBANK.NS", name: "HDFC Bank", price: 1678.25, change: 12.80, changePercent: 0.77 },
];

export const STOCK_SUGGESTIONS = [
  { symbol: "RELIANCE.NS", name: "Reliance Industries", sector: "Energy" },
  { symbol: "TCS.NS", name: "Tata Consultancy Services", sector: "IT" },
  { symbol: "HDFCBANK.NS", name: "HDFC Bank", sector: "Banking" },
  { symbol: "INFY.NS", name: "Infosys", sector: "IT" },
  { symbol: "WIPRO.NS", name: "Wipro", sector: "IT" },
  { symbol: "ICICIBANK.NS", name: "ICICI Bank", sector: "Banking" },
  { symbol: "BAJFINANCE.NS", name: "Bajaj Finance", sector: "Finance" },
  { symbol: "HINDUNILVR.NS", name: "Hindustan Unilever", sector: "FMCG" },
  { symbol: "TATAMOTORS.NS", name: "Tata Motors", sector: "Auto" },
  { symbol: "SUNPHARMA.NS", name: "Sun Pharma", sector: "Pharma" },
  { symbol: "KOTAKBANK.NS", name: "Kotak Mahindra Bank", sector: "Banking" },
  { symbol: "AXISBANK.NS", name: "Axis Bank", sector: "Banking" },
  { symbol: "ONGC.NS", name: "ONGC", sector: "Energy" },
  { symbol: "NTPC.NS", name: "NTPC", sector: "Power" },
  { symbol: "POWERGRID.NS", name: "Power Grid Corp", sector: "Power" },
  { symbol: "MARUTI.NS", name: "Maruti Suzuki", sector: "Auto" },
  { symbol: "NESTLEIND.NS", name: "Nestle India", sector: "FMCG" },
  { symbol: "ULTRACEMCO.NS", name: "UltraTech Cement", sector: "Cement" },
  { symbol: "ASIANPAINT.NS", name: "Asian Paints", sector: "Paints" },
  { symbol: "TITAN.NS", name: "Titan Company", sector: "Consumer" },
  { symbol: "BHARTIARTL.NS", name: "Bharti Airtel", sector: "Telecom" },
  { symbol: "LT.NS", name: "Larsen & Toubro", sector: "Construction" },
  { symbol: "SBIN.NS", name: "State Bank of India", sector: "Banking" },
  { symbol: "M&M.NS", name: "Mahindra & Mahindra", sector: "Auto" },
  { symbol: "HCLTECH.NS", name: "HCL Technologies", sector: "IT" },
];

// Generate realistic historical data with trend + noise
export function generateHistoricalData(basePrice, range) {
  const now = new Date();
  const data = [];
  
  const configs = {
    "1D": { points: 78, interval: 5 * 60 * 1000, volatility: 0.002 },
    "1W": { points: 7 * 24, interval: 60 * 60 * 1000, volatility: 0.004 },
    "1M": { points: 30, interval: 24 * 60 * 60 * 1000, volatility: 0.008 },
    "3M": { points: 90, interval: 24 * 60 * 60 * 1000, volatility: 0.010 },
    "1Y": { points: 252, interval: 24 * 60 * 60 * 1000, volatility: 0.015 },
    "5Y": { points: 260, interval: 7 * 24 * 60 * 60 * 1000, volatility: 0.020 },
  };
  
  const cfg = configs[range] || configs["1M"];
  let price = basePrice * 0.75;
  
  for (let i = cfg.points; i >= 0; i--) {
    const time = new Date(now - i * cfg.interval);
    // Add slight upward trend bias
    const trend = 0.0001;
    const noise = (Math.random() - 0.48) * cfg.volatility;
    price = price * (1 + trend + noise);
    
    const open = price;
    const high = price * (1 + Math.random() * cfg.volatility);
    const low = price * (1 - Math.random() * cfg.volatility);
    const close = low + Math.random() * (high - low);
    const volume = Math.floor(Math.random() * 1000000 + 500000);
    
    data.push({
      date: time.toISOString(),
      timestamp: time.getTime(),
      open: parseFloat(open.toFixed(2)),
      high: parseFloat(high.toFixed(2)),
      low: parseFloat(low.toFixed(2)),
      close: parseFloat(close.toFixed(2)),
      volume,
    });
  }
  
  return data;
}
