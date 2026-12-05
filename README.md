# AI Trader India v0.2

## New in v0.2
- Search starter list of NSE equity symbols
- Attempts to load genuine historical daily OHLCV from the public TejHQ endpoint
- Displays historical close chart, recent candles, RSI(14), EMA(20), and MACD line
- Does not silently fall back to fictional prices if the data fetch fails

## Important limitations
- This is daily end-of-day data, not live intraday quotes or tick data.
- The public API may be unavailable or blocked by browser CORS when opened directly from a local `content://` file.
- If browser fetch is blocked, the next engineering step is a small server-side proxy/backend; do not place API secrets in the app frontend.
- Technical indicators are descriptive calculations, not a trained AI model or buy/sell recommendations.
- No broker connection or order execution.

## Run
Extract the ZIP and host the files on an HTTPS static host, then open the URL in Chrome. Direct local-file opening may block network requests and service-worker installation.
