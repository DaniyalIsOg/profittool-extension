/* ProfitTool extension popup.
   Catalogue: 40 tools, every URL verified live on https://profittool.io/tools
   on 4 Dec 2026 (22 from the site brief + 18 confirmed from the tools index).
   Descriptions use the site's own wording, shortened. No invented URLs or stats.
   Mini-tools run fully offline. Favourites + recents are stored only in
   chrome.storage.local on the user's own browser. */
'use strict';

var SITE = 'https://profittool.io';
var TOOLS = [
  // SEO
  { name: 'Meta Tag Generator', cat: 'SEO', url: SITE + '/tools/meta-tag-generator', desc: 'Generate SEO-optimised title, description, Open Graph and Twitter meta tags with live preview and character counting.' },
  { name: 'Keyword Density Checker', cat: 'SEO', url: SITE + '/tools/keyword-density', desc: 'Analyse any text for keyword frequency, density percentages and top single/bi/tri-gram phrases. Ideal for on-page SEO.' },
  { name: 'URL Slug Generator', cat: 'SEO', url: SITE + '/tools/slugify', desc: 'Turn any title into an SEO-friendly URL slug. Strips accents, lowercases, replaces spaces with hyphens and drops special characters.' },
  // Text
  { name: 'Word & Character Counter', cat: 'Text', url: SITE + '/tools/word-counter', desc: 'Count words, characters (with and without spaces), sentences, paragraphs, and estimated reading time in real time as you type.' },
  { name: 'Case Converter', cat: 'Text', url: SITE + '/tools/case-converter', desc: 'Instantly convert text between UPPERCASE, lowercase, Title Case, Sentence case, camelCase, snake_case and kebab-case.' },
  { name: 'Lorem Ipsum Generator', cat: 'Text', url: SITE + '/tools/lorem-ipsum', desc: 'Generate placeholder paragraphs, sentences or words with a single click. Copy-ready dummy text for mockups.' },
  { name: 'Base64 Encoder / Decoder', cat: 'Text', url: SITE + '/tools/base64', desc: 'Encode text to Base64 or decode Base64 back to text. Unicode-safe, runs entirely in your browser.' },
  { name: 'Text Diff Checker', cat: 'Text', url: SITE + '/tools/text-diff', desc: 'Compare two blocks of text line by line and see additions, deletions and unchanged lines colour-coded.' },
  { name: 'Reverse Text', cat: 'Text', url: SITE + '/tools/reverse-text', desc: 'Reverse text character by character or flip word order. Handy for puzzles, palindrome checks, and creative social captions.' },
  { name: 'Remove Duplicate Lines', cat: 'Text', url: SITE + '/tools/remove-duplicates', desc: 'Instantly delete duplicate rows from any list. Case-sensitive toggle, keep-order option, works for emails, keywords, URLs and CSV columns.' },
  { name: 'Sort Lines Alphabetically', cat: 'Text', url: SITE + '/tools/sort-lines', desc: 'Sort any list of lines A to Z or Z to A with case-insensitive locale-aware ordering. Perfect for keywords, imports and bibliographies.' },
  { name: 'HTML Entity Encoder', cat: 'Text', url: SITE + '/tools/html-encoder', desc: 'Convert reserved HTML characters into safe entities, or decode entities back to characters. Prevents XSS in CMS pastes.' },
  // Image
  { name: 'Image Compressor', cat: 'Image', url: SITE + '/tools/image-compressor', desc: 'Compress JPG, PNG, and WebP images directly in your browser without uploading to any server.' },
  { name: 'Image Resizer', cat: 'Image', url: SITE + '/tools/image-resizer', desc: 'Resize any image to exact pixel dimensions or by percentage. Perfect for social media, thumbnails and product photos.' },
  { name: 'Favicon Generator', cat: 'Image', url: SITE + '/tools/favicon-generator', desc: 'Turn a source image into a full set of favicons — 16, 32, 48, 64, 128, 180, 192 and 512 px — ready for websites and PWAs.' },
  { name: 'Image Cropper', cat: 'Image', url: SITE + '/tools/image-cropper', desc: 'Crop any image to precise pixel coordinates directly in your browser. Great for thumbnails, avatars and framing product shots without uploading files.' },
  { name: 'Image Format Converter', cat: 'Image', url: SITE + '/tools/image-format-converter', desc: 'Convert between PNG, JPEG and WebP right in the browser. Shrink file sizes without losing visible quality.' },
  // Developer
  { name: 'JSON Formatter & Minifier', cat: 'Developer', url: SITE + '/tools/json-formatter', desc: 'Beautify or minify JSON with 2 / 4 / tab indent, syntax error hinting and one-click copy.' },
  { name: 'JWT Decoder', cat: 'Developer', url: SITE + '/tools/jwt-decoder', desc: 'Decode and pretty-print the header and payload of any JSON Web Token — client-side only, signatures stay private.' },
  { name: 'Regex Tester', cat: 'Developer', url: SITE + '/tools/regex-tester', desc: 'Test regular expressions against sample text with live match highlighting and flag support.' },
  { name: 'UUID Generator', cat: 'Developer', url: SITE + '/tools/uuid-generator', desc: 'Generate one or hundreds of RFC 4122 v4 UUIDs at once — perfect for testing, seeding and API design.' },
  { name: 'Unix Timestamp Converter', cat: 'Developer', url: SITE + '/tools/timestamp-converter', desc: 'Convert between Unix timestamps, ISO 8601 and human-readable dates — perfect for API debugging and log analysis.' },
  { name: 'JSON to CSV Converter', cat: 'Developer', url: SITE + '/tools/json-to-csv', desc: 'Turn any JSON array of objects into a clean CSV file with proper escaping — ready for spreadsheets or BI tools.' },
  { name: 'Color Converter (HEX/RGB/HSL)', cat: 'Developer', url: SITE + '/tools/color-converter', desc: 'Convert between HEX, RGB and HSL with a live color picker and copy-to-clipboard buttons for every format.' },
  // Network
  { name: 'DNS Lookup', cat: 'Network', url: SITE + '/tools/dns-lookup', desc: 'Resolve A, AAAA, MX, TXT, NS and CNAME records for any domain via Google Public DNS.' },
  { name: 'IP Address Lookup', cat: 'Network', url: SITE + '/tools/ip-lookup', desc: 'Look up any IPv4 or IPv6 address to see its country, city, ISP, ASN, timezone and approximate coordinates.' },
  { name: 'What Is My IP', cat: 'Network', url: SITE + '/tools/my-ip', desc: 'Instantly reveal your public IP address, ISP, city, region and country — no signup required.' },
  { name: 'HTTP Header Checker', cat: 'Network', url: SITE + '/tools/http-headers', desc: 'Fetch and inspect the HTTP response headers of any URL — great for debugging caching, security and CORS.' },
  // Calculators
  { name: 'BMI Calculator', cat: 'Calculators', url: SITE + '/tools/bmi-calculator', desc: 'Calculate your Body Mass Index in metric or imperial units, with WHO category breakdown and healthy range guidance.' },
  { name: 'Percentage Calculator', cat: 'Calculators', url: SITE + '/tools/percentage-calculator', desc: 'Solve every percentage problem: X% of Y, what percent is X of Y, and percentage increase/decrease between two numbers.' },
  { name: 'Age Calculator', cat: 'Calculators', url: SITE + '/tools/age-calculator', desc: 'Enter a date of birth and see the exact age in years, months and days — plus totals in weeks, months and hours.' },
  { name: 'Tip Calculator', cat: 'Calculators', url: SITE + '/tools/tip-calculator', desc: 'Calculate tips and split a bill evenly across any number of people — with adjustable tip percentage.' },
  { name: 'Loan EMI Calculator', cat: 'Calculators', url: SITE + '/tools/loan-emi', desc: 'Compute monthly EMI, total interest and total repayment for any principal, rate and tenure.' },
  { name: 'Compound Interest Calculator', cat: 'Calculators', url: SITE + '/tools/compound-interest', desc: 'See exactly how much your investment grows over time with any rate, tenure and compounding frequency.' },
  { name: 'Length Converter', cat: 'Calculators', url: SITE + '/tools/length-converter', desc: 'Convert millimetres, centimetres, metres, kilometres, inches, feet, yards and miles in one place.' },
  { name: 'Temperature Converter', cat: 'Calculators', url: SITE + '/tools/temp-converter', desc: 'Convert between Celsius, Fahrenheit and Kelvin with live triple output — perfect for cooking and science.' },
  { name: 'Weight Converter', cat: 'Calculators', url: SITE + '/tools/weight-converter', desc: 'Convert milligrams, grams, kilograms, tonnes, ounces, pounds and stones in the browser.' },
  // Security
  { name: 'Hash Generator (SHA)', cat: 'Security', url: SITE + '/tools/hash-generator', desc: 'Generate SHA-1, SHA-256, SHA-384 or SHA-512 hashes for any text with the browser\u2019s WebCrypto API.' },
  { name: 'Password Generator', cat: 'Security', url: SITE + '/tools/password-generator', desc: 'Generate cryptographically strong passwords with adjustable length and character classes — never leaves your browser.' },
  { name: 'Password Strength Checker', cat: 'Security', url: SITE + '/tools/password-strength', desc: 'Grade any password on length, mixed case, numbers and symbols with instant visual feedback — nothing is sent anywhere.' }
];

var CATEGORIES = ['All', 'SEO', 'Text', 'Image', 'Developer', 'Network', 'Calculators', 'Security'];
var state = { query: '', cat: 'All', favs: [], recents: [] };

function storageGet(keys, cb) {
  if (typeof chrome !== 'undefined' && chrome.storage && chrome.storage.local) {
    chrome.storage.local.get(keys, cb);
  } else { cb({}); }
}
function storageSet(obj) {
  if (typeof chrome !== 'undefined' && chrome.storage && chrome.storage.local) {
    chrome.storage.local.set(obj);
  }
}
function openTool(url) {
  if (typeof chrome !== 'undefined' && chrome.tabs) {
    chrome.tabs.create({ url: url });
  } else {
    window.open(url, '_blank');
  }
  state.recents = [url].concat(state.recents.filter(function (u) { return u !== url; })).slice(0, 5);
  storageSet({ profittool_recents: state.recents });
  renderFavsRecents();
}

function toolItem(tool) {
  var li = document.createElement('li');
  var fav = state.favs.indexOf(tool.url) !== -1;
  var star = document.createElement('button');
  star.className = 'star' + (fav ? ' fav' : '');
  star.textContent = fav ? '★' : '☆';
  star.title = fav ? 'Remove from favourites' : 'Add to favourites';
  star.setAttribute('aria-label', (fav ? 'Remove ' : 'Favourite ') + tool.name);
  star.addEventListener('click', function () {
    if (fav) { state.favs = state.favs.filter(function (u) { return u !== tool.url; }); }
    else { state.favs.push(tool.url); }
    storageSet({ profittool_favs: state.favs });
    renderAll();
  });
  var a = document.createElement('a');
  a.className = 'tool-link';
  a.href = tool.url;
  a.addEventListener('click', function (e) { e.preventDefault(); openTool(tool.url); });
  var name = document.createElement('strong');
  name.textContent = tool.name;
  var desc = document.createElement('span');
  desc.textContent = tool.desc;
  a.appendChild(name); a.appendChild(desc);
  var cat = document.createElement('span');
  cat.className = 'cat'; cat.textContent = tool.cat;
  li.appendChild(star); li.appendChild(a); li.appendChild(cat);
  return li;
}

function renderList() {
  var q = state.query.trim().toLowerCase();
  var list = document.getElementById('tool-list');
  list.innerHTML = '';
  var filtered = TOOLS.filter(function (t) {
    var okCat = state.cat === 'All' || t.cat === state.cat;
    var okQ = !q || t.name.toLowerCase().indexOf(q) !== -1 ||
      t.desc.toLowerCase().indexOf(q) !== -1 || t.cat.toLowerCase().indexOf(q) !== -1;
    return okCat && okQ;
  });
  filtered.forEach(function (t) { list.appendChild(toolItem(t)); });
  document.getElementById('count').textContent = '(' + filtered.length + ' of ' + TOOLS.length + ')';
  document.getElementById('empty').hidden = filtered.length !== 0;
  document.getElementById('list-heading').firstChild.textContent =
    state.cat === 'All' ? 'All tools ' : state.cat + ' tools ';
}

function renderFavsRecents() {
  var favTools = TOOLS.filter(function (t) { return state.favs.indexOf(t.url) !== -1; });
  var favSection = document.getElementById('fav-section');
  favSection.hidden = favTools.length === 0;
  var favList = document.getElementById('fav-list');
  favList.innerHTML = '';
  favTools.forEach(function (t) { favList.appendChild(toolItem(t)); });

  var recentTools = state.recents.map(function (u) {
    return TOOLS.filter(function (t) { return t.url === u; })[0];
  }).filter(Boolean);
  var recSection = document.getElementById('recent-section');
  recSection.hidden = recentTools.length === 0;
  var recList = document.getElementById('recent-list');
  recList.innerHTML = '';
  recentTools.forEach(function (t) { recList.appendChild(toolItem(t)); });
}

function renderChips() {
  var wrap = document.getElementById('chips');
  wrap.innerHTML = '';
  CATEGORIES.forEach(function (c) {
    var b = document.createElement('button');
    b.className = 'chip' + (state.cat === c ? ' active' : '');
    b.textContent = c;
    b.addEventListener('click', function () { state.cat = c; renderChips(); renderList(); });
    wrap.appendChild(b);
  });
}

function renderAll() { renderChips(); renderList(); renderFavsRecents(); }

/* ---- Mini-tool 1: Word & Character Counter (offline) ---- */
function updateCounter() {
  var text = document.getElementById('counter-input').value;
  var words = text.trim() ? text.trim().split(/\s+/).length : 0;
  var sentences = text.trim() ? (text.match(/[.!?]+/g) || []).length : 0;
  document.getElementById('stat-words').textContent = words;
  document.getElementById('stat-chars').textContent = text.length;
  document.getElementById('stat-chars-ns').textContent = text.replace(/\s/g, '').length;
  document.getElementById('stat-sentences').textContent = sentences;
  document.getElementById('stat-read').textContent = Math.ceil(words / 200) + ' min';
}

/* ---- Mini-tool 2: Case Converter (offline) ---- */
function toTitle(s) {
  return s.toLowerCase().replace(/\b\w/g, function (c) { return c.toUpperCase(); });
}
function convertCase(mode) {
  var text = document.getElementById('case-input').value;
  var out = text;
  if (mode === 'upper') out = text.toUpperCase();
  else if (mode === 'lower') out = text.toLowerCase();
  else if (mode === 'title') out = toTitle(text);
  else if (mode === 'sentence') out = text.toLowerCase().replace(/(^\s*\w|[.!?]\s*\w)/g, function (c) { return c.toUpperCase(); });
  else if (mode === 'camel') out = toTitle(text).replace(/[^a-zA-Z0-9 ]/g, '').replace(/ (\w)/g, function (_, c) { return c.toUpperCase(); }).replace(/ /g, '').replace(/^./, function (c) { return c.toLowerCase(); });
  else if (mode === 'snake') out = text.toLowerCase().replace(/[^a-z0-9]+/gi, '_').replace(/^_+|_+$/g, '');
  else if (mode === 'kebab') out = text.toLowerCase().replace(/[^a-z0-9]+/gi, '-').replace(/^-+|-+$/g, '');
  document.getElementById('case-output').value = out;
}

/* ---- Mini-tool 3: Slug Generator (offline) ---- */
function makeSlug(text) {
  return text.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '')
    .replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '') || 'your-seo-friendly-slug';
}
function updateSlug() {
  document.getElementById('slug-output').textContent = makeSlug(document.getElementById('slug-input').value);
}

function copyText(text, btn, doneLabel) {
  var done = function () { var old = btn.textContent; btn.textContent = doneLabel || 'Copied!'; setTimeout(function () { btn.textContent = old; }, 1200); };
  if (navigator.clipboard && navigator.clipboard.writeText) {
    navigator.clipboard.writeText(text).then(done, done);
  } else {
    var ta = document.createElement('textarea');
    ta.value = text; document.body.appendChild(ta); ta.select();
    try { document.execCommand('copy'); } catch (e) {}
    document.body.removeChild(ta); done();
  }
}

document.addEventListener('DOMContentLoaded', function () {
  storageGet(['profittool_favs', 'profittool_recents'], function (res) {
    state.favs = res.profittool_favs || [];
    state.recents = res.profittool_recents || [];
    renderAll();
  });

  document.getElementById('search').addEventListener('input', function (e) {
    state.query = e.target.value; renderList();
  });

  // Mini-tool tabs
  document.querySelectorAll('.mini-tab').forEach(function (tab) {
    tab.addEventListener('click', function () {
      document.querySelectorAll('.mini-tab').forEach(function (t) { t.classList.remove('active'); });
      document.querySelectorAll('.mini-panel').forEach(function (p) { p.classList.remove('active'); });
      tab.classList.add('active');
      document.getElementById('panel-' + tab.dataset.tab).classList.add('active');
    });
  });

  document.getElementById('counter-input').addEventListener('input', updateCounter);
  document.querySelectorAll('[data-case]').forEach(function (btn) {
    btn.addEventListener('click', function () { convertCase(btn.dataset.case); });
  });
  document.getElementById('case-input').addEventListener('input', function () {
    document.getElementById('case-output').value = '';
  });
  document.getElementById('case-copy').addEventListener('click', function (e) {
    copyText(document.getElementById('case-output').value, e.target);
  });
  document.getElementById('slug-input').addEventListener('input', updateSlug);
  document.getElementById('slug-copy').addEventListener('click', function (e) {
    copyText(document.getElementById('slug-output').textContent, e.target, 'Slug copied!');
  });
  updateCounter(); updateSlug();
});
