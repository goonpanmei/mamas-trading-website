const yearElement = document.getElementById('year');
if (yearElement) {
  yearElement.textContent = new Date().getFullYear();
}
const toggle = document.getElementById('menuToggle');
const nav = document.getElementById('nav');

if (toggle && nav) {
  toggle.addEventListener('click', () => nav.classList.toggle('open'));

  nav.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => nav.classList.remove('open'));
  });
}
const nav = document.getElementById('nav');
toggle.addEventListener('click', () => nav.classList.toggle('open'));
nav.querySelectorAll('a').forEach(link => link.addEventListener('click', () => nav.classList.remove('open')));
// MAMA'S TRADING - PERSONAL WATCHLIST

let mamaWatchlist = JSON.parse(
  localStorage.getItem("mamaWatchlist") || "[]"
);

function addToMamaWatchlist(symbol) {
  symbol = symbol.trim().toUpperCase();

  if (!symbol) return;

  if (!/^[A-Z0-9.-]{1,20}$/.test(symbol)) {
    alert("Please enter a valid stock symbol.");
    return;
  }

  if (mamaWatchlist.includes(symbol)) {
    alert("Stock already exists in your watchlist.");
    /* CONNECT MAMA'S AI ANALYSIS DASHBOARD */

function runMamaAIAnalysis() {
  const symbol = document
    .getElementById("ai-stock-symbol")
    .value.trim().toUpperCase();

  const input = document
    .getElementById("ai-prices")
    .value;

  const results = document
    .getElementById("mama-ai-results");

  if (!symbol) {
    results.textContent = "Please enter a stock symbol.";
    return;
  }

  const prices = input
    .split(/[,\s]+/)
    .filter(Boolean)
    .map(Number);

  const analysis = mamaAnalyzeStock(prices);

  if (analysis.error) {
    results.textContent = analysis.error;
    return;
  }

  results.innerHTML = `
    <h3>${symbol} Analysis</h3>
    <h2>${analysis.recommendation}</h2>
    <p>RSI: ${analysis.rsi}</p>
    <p>EMA 20: ${analysis.ema20}</p>
    <p>EMA 50: ${analysis.ema50}</p>
    <p>MACD: ${analysis.macd}</p>
    <p>MACD Direction: ${analysis.macdSignal}</p>
    <p>Indicator Score: ${analysis.indicatorScore}</p>
    <small>${analysis.note}</small>
  `;
}
    return;
  }

  mamaWatchlist.push(symbol);

  localStorage.setItem(
    "mamaWatchlist",
    JSON.stringify(mamaWatchlist)
  );

  displayMamaWatchlist();
}

function removeFromMamaWatchlist(symbol) {
  mamaWatchlist = mamaWatchlist.filter(
    stock => stock !== symbol
  );

  localStorage.setItem(
    "mamaWatchlist",
    JSON.stringify(mamaWatchlist)
  );

  displayMamaWatchlist();
}

function displayMamaWatchlist() {
  const list = document.getElementById("mama-watchlist");

  if (!list) return;

  list.innerHTML = "";

  mamaWatchlist.forEach(symbol => {
    const item = document.createElement("div");

    item.innerHTML = `
      <span>${symbol}</span>
      <button onclick="removeFromMamaWatchlist('${symbol}')">
        Remove
      </button>
    `;

    list.appendChild(item);
    /* MAMA'S TRADING - TECHNICAL ANALYSIS ENGINE */

function calculateEMA(prices, period) {
  if (prices.length < period) return null;

  const multiplier = 2 / (period + 1);
  let ema = prices.slice(0, period)
    .reduce((a, b) => a + b, 0) / period;

  for (let i = period; i < prices.length; i++) {
    ema = (prices[i] - ema) * multiplier + ema;
  }

  return ema;
}

function calculateRSI(prices, period = 14) {
  if (prices.length <= period) return null;

  let gains = 0;
  let losses = 0;

  for (let i = 1; i <= period; i++) {
    const change = prices[i] - prices[i - 1];
    if (change > 0) gains += change;
    else losses -= change;
  }

  let avgGain = gains / period;
  let avgLoss = losses / period;

  for (let i = period + 1; i < prices.length; i++) {
    const change = prices[i] - prices[i - 1];

    avgGain = (avgGain * (period - 1) + Math.max(change, 0)) / period;
    avgLoss = (avgLoss * (period - 1) + Math.max(-change, 0)) / period;
  }

  if (avgLoss === 0) return 100;

  const rs = avgGain / avgLoss;
  return 100 - (100 / (1 + rs));
}

function mamaAnalyzeStock(prices) {
  if (!Array.isArray(prices) ||
      prices.some(p => !Number.isFinite(p) || p <= 0) ||
      prices.length < 50) {
    return { error: "At least 50 valid closing prices are required." };
  }

  const rsi = calculateRSI(prices);
  const ema20 = calculateEMA(prices, 20);
  const ema50 = calculateEMA(prices, 50);

  const macdLine = calculateEMA(prices, 12) -
                   calculateEMA(prices, 26);

  const signal = macdLine > 0 ? "BULLISH" : "BEARISH";

  let score = 0;

  if (rsi > 50 && rsi < 70) score++;
  if (rsi < 30) score++;
  if (ema20 > ema50) score++;
  if (macdLine > 0) score++;

  let recommendation = "HOLD";

  if (score >= 3) recommendation = "BUY";
  if (score <= 1) recommendation = "SELL";

  return {
    recommendation,
    rsi: rsi.toFixed(2),
    ema20: ema20.toFixed(2),
    ema50: ema50.toFixed(2),
    macd: macdLine.toFixed(2),
    macdSignal: signal,
    indicatorScore: score + "/4",
    note: "Educational technical indicator analysis, not a price prediction."
  };
}
  });
}

document.addEventListener("DOMContentLoaded", () => {
  displayMamaWatchlist();
});
