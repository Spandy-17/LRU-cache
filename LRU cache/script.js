/* ---------- THEME ---------- */
function toggleTheme() {
  document.body.classList.toggle("dark");
}

/* ---------- LRU CACHE (LOGIC UNCHANGED) ---------- */
let capacity = 0;
let cache = new Map();

function createCache() {
  capacity = parseInt(document.getElementById("capacity").value);
  cache.clear();
  displayCache();
  showMessage(`Cache initialized with size ${capacity}`);
}

function put() {
  let key = document.getElementById("key").value;
  let value = document.getElementById("value").value;
  if (!key || !value) return;

  if (cache.has(key)) {
    cache.delete(key);
  } else if (cache.size === capacity) {
    let lru = cache.keys().next().value;
    cache.delete(lru);
    showMessage(`Evicted LRU key: ${lru}`);
  }

  cache.set(key, value);
  displayCache(key);
  showMessage(`PUT (${key}, ${value})`);
}

function get() {
  let key = document.getElementById("getKey").value;

  if (!cache.has(key)) {
    showMessage(`MISS: ${key}`);
    return;
  }

  let value = cache.get(key);
  cache.delete(key);
  cache.set(key, value);
  displayCache(key);
  showMessage(`HIT: ${key} → ${value}`);
}

function clearCache() {
  cache.clear();
  displayCache();
  showMessage("Cache reset");
}

/* ---------- VISUALIZATION ---------- */
function displayCache(activeKey = null) {
  const cacheDiv = document.getElementById("cache");
  cacheDiv.innerHTML = "";

  Array.from(cache.entries()).reverse().forEach(([k, v]) => {
    const box = document.createElement("div");
    box.className = "cache-block";
    box.innerHTML = `<strong>${k}</strong><span>${v}</span>`;

    if (k === activeKey) {
      box.classList.add("active");
    }

    cacheDiv.appendChild(box);
  });
}

function showMessage(msg) {
  const el = document.getElementById("message");
  el.textContent = msg;
  el.classList.remove("flash");
  void el.offsetWidth;
  el.classList.add("flash");
}
