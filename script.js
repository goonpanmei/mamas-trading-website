/* =====================================
   MAMA'S TRADING - MAIN SCRIPT
===================================== */

// FOOTER YEAR
const yearElement = document.getElementById("year");

if (yearElement) {
  yearElement.textContent = new Date().getFullYear();
}

// MOBILE MENU
const toggle = document.getElementById("menuToggle");
const nav = document.getElementById("nav");

if (toggle && nav) {
  toggle.addEventListener("click", () => {
    nav.classList.toggle("open");
  });

  nav.querySelectorAll("a").forEach(link => {
    link.addEventListener("click", () => {
      nav.classList.remove("open");
    });
  });
}

/* =====================================
   PERSONAL WATCHLIST
===================================== */

let mamaWatchlist = [];

try {
  mamaWatchlist = JSON.parse(
    localStorage.getItem("mamaWatchlist") || "[]"
  );

  if (!Array.isArray(mamaWatchlist)) {
    mamaWatchlist = [];
  }
} catch (error) {
  mamaWatchlist = [];
}

function addToMamaWatchlist(symbol) {
  symbol = String(symbol || "").trim().toUpperCase();

  if (!symbol) return;

  if (!/^[A-Z0-9.-]{1,20}$/.test(symbol)) {
    alert("Please enter a valid stock symbol.");
    return;
  }

  if (mamaWatchlist.includes(symbol)) {
    alert("Stock already exists in your watchlist.");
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
    const name = document.createElement("span");
    const button = document.createElement("button");

    name.textContent = symbol;
    button.textContent = "Remove";

    button.addEventListener("click", () => {
      removeFromMamaWatchlist(symbol);
    });

    item.appendChild(name);
    item.appendChild(button);
    list.appendChild(item);
  });
}

/* =====================================
   TECHNICAL ANALYSIS ENGINE
===================================== */

// EXPONENTIAL MOVING AVERAGE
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

// RELATIVE STRENGTH INDEX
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

    avgGain =
      (avgGain * (period - 1) + Math.max(change, 0)) / period;

    avgLoss =
      (avgLoss * (period - 1) + Math.max(-change, 0)) / period;
  }

  if (avgLoss === 0) {
    return avgGain === 0 ? 50 : 100;
  }

  const rs = avgGain / avgLoss;

  return 100 - (100 / (1 + rs));
}

// STOCK ANALYSIS
function mamaAnalyzeStock(prices) {
  if (
    !Array.isArray(prices) ||
    prices.length < 50 ||
    prices.some(p => !Number.isFinite(p) || p <= 0)
  ) {
    return {
      error: "Please enter at least 50 valid closing prices."
    };
  }

  const rsi = calculateRSI(prices);
  const ema20 = calculateEMA(prices, 20);
  const ema50 = calculateEMA(prices, 50);

  const macd =
    calculateEMA(prices, 12) -
    calculateEMA(prices, 26);

  const macdSignal =
    macd > 0 ? "BULLISH" :
    macd < 0 ? "BEARISH" : "NEUTRAL";

  let score = 0;

  if (rsi > 50 && rsi < 70) score++;
  if (rsi < 30) score++;
  if (ema20 > ema50) score++;
  if (macd > 0) score++;

  let recommendation = "HOLD";

  if (score >= 3) recommendation = "BUY";
  if (score <= 1) recommendation = "SELL";

  return {
    recommendation,
    rsi: rsi.toFixed(2),
    ema20: ema20.toFixed(2),
    ema50: ema50.toFixed(2),
    macd: macd.toFixed(2),
    macdSignal,
    indicatorScore: score + "/4",
    note: "Educational technical analysis, not a price prediction."
  };
}

/* =====================================
   MAMA'S AI ANALYSIS BUTTON
===================================== */
/* MAMA'S TRADING - AUTOMATIC HISTORICAL DATA */

async function runMamaAIAnalysis() {
  const symbolElement =
    document.getElementById("ai-stock-symbol");

  const pricesElement =
    document.getElementById("ai-prices");

  const results =
    document.getElementById("mama-ai-results");

  if (!symbolElement || !pricesElement || !results) {
    alert("AI analysis elements are missing.");
    return;
  }

  const symbol = symbolElement.value.trim().toUpperCase();

  if (!/^[A-Z0-9&.-]{1,30}$/.test(symbol)) {
    results.textContent = "Enter a valid NSE stock symbol.";
    return;
  }

  let prices;

  // Use manually entered prices if provided.
  if (pricesElement.value.trim()) {
    prices = pricesElement.value
      .split(/[,\s]+/)
      .filter(Boolean)
      .map(Number);

  } else {
    // Automatically fetch historical prices.
    results.textContent =
      "Fetching historical prices for " + symbol + "...";

    try {
      const end = new Date();
      const start = new Date();
      start.setDate(start.getDate() - 120);

      const formatDate = date =>
        date.toISOString().slice(0, 10);

      const url =
        "https://api.tejhq.dev/v1/ohlcv/nse/" +
        encodeURIComponent(symbol) +
        "?from=" + formatDate(start) +
        "&to=" + formatDate(end);

      const response = await fetch(url);

      if (!response.ok) {
        throw new Error("API error: " + response.status);
      }

      const json = await response.json();

      prices = (json.data || [])
        .filter(row =>
          Number.isFinite(Number(row.close)) &&
          Number(row.close) > 0
        )
        .sort((a, b) =>
          a.date.localeCompare(b.date)
        )
        .map(row => Number(row.close));

      if (prices.length < 50) {
        throw new Error(
          "Not enough historical prices. Found " +
          prices.length + " valid trading days."
        );
      }

      // Show fetched prices in the textarea.
      pricesElement.value = prices.join(", ");

    } catch (error) {
      results.textContent =
        "Could not fetch prices: " + error.message;
      return;
    }
  }

  const analysis = mamaAnalyzeStock(prices);

  if (analysis.error) {
    results.textContent = analysis.error;
    return;
  }

  results.innerHTML = `
    <h3>${symbol} Analysis</h3>
    <p>Historical prices: ${prices.length}</p>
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
