document.getElementById('year').textContent = new Date().getFullYear();
const toggle = document.getElementById('menuToggle');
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
  });
}

document.addEventListener("DOMContentLoaded", () => {
  displayMamaWatchlist();
});