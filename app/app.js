/* Black Friday Deal Finder 2026 — data checked Nov 28, 2026.
   Every price below was published by the store or a deal tracker named in
   `source`. Nothing here is invented. Discount % and verdict are computed
   from sale / usual, never hand-typed. Prices change hourly — verify at checkout. */
"use strict";

var CHECKED = "Nov 28, 2026";
var DEALS = [
  { name: "Apple AirPods Pro 3", cat: "Audio", store: "Amazon", sale: 149, usual: 249,
    note: "Lowest price reported this week; $179 earlier in the sale, then $149.",
    source: "9to5Toys / Thurrott", url: "https://9to5toys.com/2026/11/24/amazon-2026-black-friday-week-day-6-new-deals/" },
  { name: "Apple AirPods Max 2", cat: "Audio", store: "Amazon", sale: 419, usual: 549,
    note: "Dropped from $429 to $419 during the sale.",
    source: "9to5Toys", url: "https://9to5toys.com/2026/11/24/amazon-2026-black-friday-week-day-6-new-deals/" },
  { name: "Apple Watch Series 12 GPS, 42mm", cat: "Wearables", store: "Amazon", sale: 299, usual: 399,
    note: "All-time low reported by 9to5Toys on Nov 24.",
    source: "9to5Toys", url: "https://9to5toys.com/2026/11/24/amazon-2026-black-friday-week-day-6-new-deals/" },
  { name: "Apple Watch SE 3 GPS, 40mm", cat: "Wearables", store: "Amazon", sale: 179, usual: 249,
    note: "$70 off list price.",
    source: "Thurrott", url: "https://www.thurrott.com/amazon/344305/black-friday-2026-our-selection-of-the-best-amazon-deals" },
  { name: "Apple iPad (A16, 128GB, Wi-Fi)", cat: "Computing", store: "Amazon", sale: 379, usual: 449,
    note: "Same $379 price reported at Walmart.",
    source: "Thurrott / DealNews", url: "https://www.thurrott.com/amazon/344305/black-friday-2026-our-selection-of-the-best-amazon-deals" },
  { name: "Apple MacBook Air 13-inch (M5, 16GB, 512GB)", cat: "Computing", store: "Amazon", sale: 999, usual: 1299,
    note: "Best Buy lists the same model at $999 (was $1,299).",
    source: "9to5Toys (Best Buy)", url: "https://9to5toys.com/2026/11/26/best-buy-main-event-black-friday-sale-now-live/" },
  { name: "Amazon Fire TV Stick 4K", cat: "Smart Home", store: "Amazon", sale: 20, usual: 60,
    note: "$40 off; the cheapest Fire TV Stick 4K price of the sale.",
    source: "Thurrott", url: "https://www.thurrott.com/amazon/344305/black-friday-2026-our-selection-of-the-best-amazon-deals" },
  { name: "Amazon Echo Dot Max", cat: "Smart Home", store: "Amazon", sale: 50, usual: 120,
    note: "Nearly 60% off list price.",
    source: "Thurrott", url: "https://www.thurrott.com/amazon/344305/black-friday-2026-our-selection-of-the-best-amazon-deals" },
  { name: "Amazon Echo Show 8", cat: "Smart Home", store: "Amazon", sale: 100, usual: 200,
    note: "Half price: $100 off.",
    source: "Thurrott", url: "https://www.thurrott.com/amazon/344305/black-friday-2026-our-selection-of-the-best-amazon-deals" },
  { name: "Amazon Kindle Scribe (32GB)", cat: "Computing", store: "Amazon", sale: 350, usual: 500,
    note: "$150 off list price.",
    source: "Thurrott", url: "https://www.thurrott.com/amazon/344305/black-friday-2026-our-selection-of-the-best-amazon-deals" },
  { name: "Beats Studio Pro over-ear headphones", cat: "Audio", store: "Amazon", sale: 140, usual: 300,
    note: "From $140 at Amazon; Walmart lists it even lower at $99 (see Walmart entry).",
    source: "9to5Toys", url: "https://9to5toys.com/2026/11/24/amazon-2026-black-friday-week-day-6-new-deals/" },
  { name: "Dyson V9 Motorbar cordless vacuum", cat: "Home & Kitchen", store: "Amazon", sale: 269.95, usual: 599.99,
    note: "55% off; the same $269.95–$270 price at Target and Amazon.",
    source: "Popular Science", url: "https://www.popsci.com/gear/amazon-black-friday-deals-2026/" },
  { name: "Ninja Air Fryer XL", cat: "Home & Kitchen", store: "Amazon", sale: 89.99, usual: 179.99,
    note: "Half price, per Popular Science.",
    source: "Popular Science", url: "https://www.popsci.com/gear/amazon-black-friday-deals-2026/" },
  { name: "KitchenAid Artisan 5-quart tilt-head stand mixer", cat: "Home & Kitchen", store: "Amazon", sale: 349, usual: 499.99,
    note: "Almond Cream colour at this price; other colours may differ.",
    source: "Popular Science", url: "https://www.popsci.com/gear/amazon-black-friday-deals-2026/" },
  { name: "Hisense 65-inch H5R1 Series 4K Roku TV (2026 model)", cat: "TV & Home Cinema", store: "Walmart", sale: 228, usual: 398,
    note: "Walmart Black Friday Top 100 listing: save $170.",
    source: "Walmart.com Top 100", url: "https://www.walmart.com/shop/deals/top100?athAsset=eyJhdGhjcGlkIjoiNjhhYTgzY2ItYTFjZi00N2UxLTk5NmQtYmU1YTZiMDNkNmM4IiwiYXRoZWUiOnsiYSI6MjMuMCwiYiI6MTIzOC4wLCJ3IjowLjAxOTQwODI1MDI2MTkyNzQ2fX0=&athena=true" },
  { name: "Ninja SLUSHi 96-oz frozen drink machine (FS310)", cat: "Home & Kitchen", store: "Walmart", sale: 169, usual: 319,
    note: "Save $150, per Walmart Top 100.",
    source: "Walmart.com Top 100", url: "https://www.walmart.com/shop/deals/top100?athAsset=eyJhdGhjcGlkIjoiNjhhYTgzY2ItYTFjZi00N2UxLTk5NmQtYmU1YTZiMDNkNmM4IiwiYXRoZWUiOnsiYSI6MjMuMCwiYiI6MTIzOC4wLCJ3IjowLjAxOTQwODI1MDI2MTkyNzQ2fX0=&athena=true" },
  { name: "Crocs Adult Baya Clogs", cat: "Fashion", store: "Walmart", sale: 24.99, usual: 49.99,
    note: "Half price; options from $24.99.",
    source: "Walmart.com Top 100", url: "https://www.walmart.com/shop/deals/top100?athAsset=eyJhdGhjcGlkIjoiNjhhYTgzY2ItYTFjZi00N2UxLTk5NmQtYmU1YTZiMDNkNmM4IiwiYXRoZWUiOnsiYSI6MjMuMCwiYiI6MTIzOC4wLCJ3IjowLjAxOTQwODI1MDI2MTkyNzQ2fX0=&athena=true" },
  { name: "HyperX OMEN 15.3-inch gaming laptop (Ryzen 9, RTX 5070, 16GB, 1TB)", cat: "Computing", store: "Walmart", sale: 1299, usual: 2389,
    note: "Save $1,090 — the biggest dollar saving on this page. Sponsored listing on Walmart.",
    source: "Walmart.com Top 100", url: "https://www.walmart.com/shop/deals/top100?athAsset=eyJhdGhjcGlkIjoiNjhhYTgzY2ItYTFjZi00N2UxLTk5NmQtYmU1YTZiMDNkNmM4IiwiYXRoZWUiOnsiYSI6MjMuMCwiYiI6MTIzOC4wLCJ3IjowLjAxOTQwODI1MDI2MTkyNzQ2fX0=&athena=true" },
  { name: "Xbox Wireless Controller — Carbon Black", cat: "Gaming", store: "Walmart", sale: 49, usual: 64,
    note: "For Xbox Series X|S, One, PC and mobile.",
    source: "Walmart.com Top 100", url: "https://www.walmart.com/shop/deals/top100?athAsset=eyJhdGhjcGlkIjoiNjhhYTgzY2ItYTFjZi00N2UxLTk5NmQtYmU1YTZiMDNkNmM4IiwiYXRoZWUiOnsiYSI6MjMuMCwiYiI6MTIzOC4wLCJ3IjowLjAxOTQwODI1MDI2MTkyNzQ2fX0=&athena=true" },
  { name: "LEGO Technic Koenigsegg Jesko Absolut Grey Hypercar", cat: "Toys", store: "Walmart", sale: 25, usual: 50,
    note: "Half price in Walmart's Top 100 Toys deals.",
    source: "DealNews (Walmart)", url: "https://www.dealnews.com/s321/Walmart/t3/Store-Sales-and-Events/" },
  { name: "Shark Detect Lift-Away upright vacuum", cat: "Home & Kitchen", store: "Walmart", sale: 144, usual: 380,
    note: "Starts at $144, down from $380.",
    source: "DealNews (Walmart)", url: "https://www.dealnews.com/s321/Walmart/t3/Store-Sales-and-Events/" },
  { name: "Beats Studio Pro over-ear headphones", cat: "Audio", store: "Walmart", sale: 99, usual: 299,
    note: "Cheaper at Walmart ($99) than at Amazon ($140) for the same model.",
    source: "DealNews (Walmart)", url: "https://www.dealnews.com/s321/Walmart/t3/Store-Sales-and-Events/" },
  { name: "HP OmniBook 5 — 14-inch 2K OLED touchscreen laptop", cat: "Computing", store: "Best Buy", sale: 449.99, usual: 799.99,
    note: "Best Buy: save $350, sale price $449.99.",
    source: "Best Buy (corporate)", url: "https://corporate.bestbuy.com/2026/black-friday-sale-deals" },
  { name: "TCL 65-inch TV", cat: "TV & Home Cinema", store: "Best Buy", sale: 229.99, usual: 469.99,
    note: "Best Buy: save $240, sale price $229.99.",
    source: "Best Buy (corporate)", url: "https://corporate.bestbuy.com/2026/black-friday-sale-deals" },
  { name: "Insignia 55-inch QF Series QLED TV", cat: "TV & Home Cinema", store: "Best Buy", sale: 169.99, usual: 399.99,
    note: "Doorbuster: save $230, only $169.99 after savings.",
    source: "9to5Toys (Best Buy)", url: "https://9to5toys.com/2026/11/26/best-buy-main-event-black-friday-sale-now-live/" },
  { name: "Samsung Galaxy S26 FE (128GB, unlocked)", cat: "Computing", store: "Best Buy", sale: 499.99, usual: 699.99,
    note: "Best Buy: save $200, sale price $499.99.",
    source: "Best Buy (corporate)", url: "https://corporate.bestbuy.com/2026/black-friday-sale-deals" },
  { name: "Hisense 98-inch QD5 4K Smart Fire TV", cat: "TV & Home Cinema", store: "Best Buy", sale: 799.99, usual: 2499.99,
    note: "$1,700 off — the deepest cut on this page by dollars and percent.",
    source: "DealNews (Best Buy)", url: "https://www.dealnews.com/Best-Buy-Top-100-Black-Friday-Deals-Up-to-1-700-off-free-shipping/22411151.html" },
  { name: "Bose QuietComfort Headphones", cat: "Audio", store: "Target", sale: 169.99, usual: 359.99,
    note: "Target early Black Friday price, per MacRumors.",
    source: "MacRumors (Target)", url: "https://www.macrumors.com/2026/11/18/targets-early-black-friday/?ref=imeionline.com" },
  { name: "Samsung 65-inch 4K Crystal Series Smart TV", cat: "TV & Home Cinema", store: "Target", sale: 299.99, usual: 399.99,
    note: "Target early Black Friday price, per MacRumors.",
    source: "MacRumors (Target)", url: "https://www.macrumors.com/2026/11/18/targets-early-black-friday/?ref=imeionline.com" },
  { name: "Nintendo Switch 2 + Mario Kart World bundle", cat: "Gaming", store: "Walmart", sale: 499.99, usual: 549.99,
    note: "The ONLY console with an official Black Friday cut in 2026 (Nov 22–Dec 5). Also $499.99 at Amazon, Best Buy and Target. PS5 and Xbox consoles have NO discount this year — they are not listed.",
    source: "2ndShift / Nintendo", url: "https://www.2ndshift.gg/black-friday-gaming-deals/" }
];

function pct(d) { return Math.round((1 - d.sale / d.usual) * 100); }
function save(d) { return d.usual - d.sale; }
function verdict(d) {
  var p = pct(d);
  if (p >= 50) return ["hot", "Real deal · " + p + "% off"];
  if (p >= 30) return ["good", "Good deal · " + p + "% off"];
  if (p >= 15) return ["ok", "Okay · " + p + "% off"];
  return ["weak", "Weak · " + p + "% off"];
}
function money(n) {
  return "$" + n.toLocaleString("en-US", { minimumFractionDigits: (n % 1 ? 2 : 0), maximumFractionDigits: 2 });
}

var grid = document.getElementById("deals");
var empty = document.getElementById("empty");
var resultCount = document.getElementById("resultCount");

function render() {
  var q = document.getElementById("search").value.trim().toLowerCase();
  var cat = document.getElementById("category").value;
  var store = document.getElementById("store").value;
  var minD = parseInt(document.getElementById("minDiscount").value, 10);
  var sort = document.getElementById("sort").value;
  var realOnly = document.getElementById("realOnly").checked;

  var list = DEALS.filter(function (d) {
    if (q && (d.name + " " + d.cat + " " + d.store).toLowerCase().indexOf(q) === -1) return false;
    if (cat && d.cat !== cat) return false;
    if (store && d.store !== store) return false;
    if (pct(d) < minD) return false;
    if (realOnly && pct(d) < 30) return false;
    return true;
  });

  list.sort(function (a, b) {
    if (sort === "pct") return pct(b) - pct(a);
    if (sort === "save") return save(b) - save(a);
    if (sort === "priceAsc") return a.sale - b.sale;
    return b.sale - a.sale;
  });

  grid.innerHTML = "";
  list.forEach(function (d) {
    var v = verdict(d);
    var card = document.createElement("article");
    card.className = "card";
    var h = document.createElement("h2"); h.textContent = d.name;
    var top = document.createElement("div"); top.className = "top";
    var st = document.createElement("span"); st.className = "store"; st.textContent = d.store;
    var vb = document.createElement("span"); vb.className = "verdict " + v[0]; vb.textContent = v[1];
    top.appendChild(st); top.appendChild(vb);
    var c = document.createElement("p"); c.className = "cat"; c.textContent = d.cat;
    var pr = document.createElement("div"); pr.className = "prices";
    var s = document.createElement("span"); s.className = "sale"; s.textContent = money(d.sale);
    var w = document.createElement("span"); w.className = "was"; w.textContent = money(d.usual);
    var p = document.createElement("span"); p.className = "pct"; p.textContent = "−" + pct(d) + "%";
    pr.appendChild(s); pr.appendChild(w); pr.appendChild(p);
    var sv = document.createElement("p"); sv.className = "save";
    sv.textContent = "You save " + money(Math.round(save(d) * 100) / 100) + " vs usual price.";
    var n = document.createElement("p"); n.className = "note"; n.textContent = d.note;
    var m = document.createElement("p"); m.className = "meta";
    m.textContent = "Source: " + d.source + " · Price checked " + CHECKED + " · Verify at checkout.";
    var links = document.createElement("div"); links.className = "links";
    var a = document.createElement("a"); a.className = "btn"; a.href = d.url; a.target = "_blank"; a.rel = "noopener";
    a.textContent = "See the deal";
    links.appendChild(a);
    card.appendChild(top); card.appendChild(h); card.appendChild(c);
    card.appendChild(pr); card.appendChild(sv); card.appendChild(n);
    card.appendChild(m); card.appendChild(links);
    grid.appendChild(card);
  });

  empty.hidden = list.length > 0;
  resultCount.textContent = list.length + " of " + DEALS.length + " deals shown";
}

["search", "category", "store", "minDiscount", "sort", "realOnly"].forEach(function (id) {
  document.getElementById(id).addEventListener("input", render);
  document.getElementById(id).addEventListener("change", render);
});
document.getElementById("reset").addEventListener("click", function () {
  document.getElementById("search").value = "";
  document.getElementById("category").value = "";
  document.getElementById("store").value = "";
  document.getElementById("minDiscount").value = "0";
  document.getElementById("sort").value = "pct";
  document.getElementById("realOnly").checked = false;
  render();
});

/* Header stats, computed from the data — never hand-typed. */
(function stats() {
  var avg = Math.round(DEALS.reduce(function (s, d) { return s + pct(d); }, 0) / DEALS.length);
  var max = DEALS.reduce(function (m, d) { return save(d) > save(m) ? d : m; }, DEALS[0]);
  document.getElementById("statCount").textContent = DEALS.length;
  document.getElementById("statAvg").textContent = avg + "%";
  document.getElementById("statMaxSave").textContent = money(Math.round(save(max)));
})();

/* Countdown to the end of Cyber Monday, Nov 30 2026 23:59 ET. */
(function countdown() {
  var el = document.getElementById("countdown");
  var end = new Date("2026-11-30T23:59:59-05:00").getTime();
  function tick() {
    var ms = end - Date.now();
    if (ms <= 0) { el.textContent = "Cyber Monday has ended — prices above were checked Nov 28, 2026."; return; }
    var h = Math.floor(ms / 3600000), m = Math.floor(ms % 3600000 / 60000);
    var d = Math.floor(h / 24); h = h % 24;
    el.textContent = "Cyber Monday ends in " + d + "d " + h + "h " + m + "m — deals end Nov 30, 2026.";
  }
  tick(); setInterval(tick, 60000);
})();

render();
