(() => {
  "use strict";

  const CATEGORIES = [
    { id: "characters", file: "characters.json", label: "Characters", titleField: "name_en",
      badges: e => [e.role, ...(e.totem_slots || [])].filter(Boolean).slice(0, 3),
      sub: e => e.unlock_condition ? `Unlock: ${e.unlock_condition}` : null },
    { id: "totems", file: "totems.json", label: "Totems", titleField: "name_en",
      badges: e => [e.category, e.rarity].filter(Boolean),
      sub: e => e.effect },
    { id: "magic", file: "magic.json", label: "Magic", titleField: "name_en",
      badges: e => [e.element].filter(Boolean),
      sub: e => e.effect },
    { id: "recipes", file: "recipes.json", label: "Recipes", titleField: "name_en",
      badges: e => [e.station].filter(Boolean),
      sub: e => (e.ingredients || []).join(", ") },
    { id: "foods", file: "foods.json", label: "Food", titleField: "name_en",
      badges: e => [e.station].filter(Boolean),
      sub: e => (e.ingredients || []).join(", ") },
    { id: "weapons", file: "weapons.json", label: "Weapons", titleField: "name_en",
      badges: e => [e.weapon_type, e.craft_category, formatTier(e.tier)].filter(Boolean),
      sub: e => (e.attack && e.attack.min != null) ? `ATK ${e.attack.min} ~ ${e.attack.max}` : "Stats not yet verified" },
    { id: "armor", file: "armor.json", label: "Armor", titleField: "name_en",
      badges: e => [e.armor_type, e.craft_category].filter(Boolean),
      sub: e => e.defense != null ? `DEF ${e.defense} · HP +${e.hp_bonus_pct}%` : "Stats not yet verified" },
    { id: "accessories", file: "accessories.json", label: "Accessories", titleField: "name_en",
      badges: e => [e.armor_type, e.craft_category].filter(Boolean),
      sub: e => e.defense != null ? `DEF ${e.defense} · HP +${e.hp_bonus_pct}%` : "Stats not yet verified" },
    { id: "materials", file: "materials.json", label: "Materials", titleField: "name_en",
      badges: e => [e.category].filter(Boolean),
      sub: e => e.obtained_from },
    { id: "monsters", file: "monsters.json", label: "Monsters", titleField: "name_en",
      badges: e => [e.category, e.subcategory].filter(Boolean),
      sub: e => (e.map || []).join(", ") || null },
    { id: "bosses", file: "bosses.json", label: "Bosses", titleField: "name_en",
      badges: e => [e.category].filter(Boolean),
      sub: e => e.location },
    { id: "buildings", file: "buildings.json", label: "Buildings", titleField: "name_en",
      badges: e => [e.category].filter(Boolean),
      sub: e => e.description || (e.craft_recipe ? e.craft_recipe.join(", ") : null) },
    { id: "maps", file: "maps.json", label: "Maps", titleField: "name_en",
      badges: e => [e.region_type, e.shorthand].filter(Boolean),
      sub: e => e.description },
    { id: "quests", file: "quests.json", label: "Quests", titleField: "objective",
      badges: e => [e.quest_type].filter(Boolean),
      sub: e => e.reward ? `Reward: ${e.reward}` : null },
    { id: "items", file: "items.json", label: "Items", titleField: "name_en",
      badges: e => [e.item_type].filter(Boolean),
      sub: e => e.effect || e.description },
  ];

  const DATA = {};
  let currentCategory = null;
  let searchQuery = "";

  const navList = document.getElementById("navList");
  const statGrid = document.getElementById("statGrid");
  const homeView = document.getElementById("homeView");
  const listView = document.getElementById("listView");
  const listTitle = document.getElementById("listTitle");
  const listCount = document.getElementById("listCount");
  const cardGrid = document.getElementById("cardGrid");
  const emptyState = document.getElementById("emptyState");
  const searchInput = document.getElementById("searchInput");
  const modalBackdrop = document.getElementById("modalBackdrop");
  const modalBody = document.getElementById("modalBody");
  const modalClose = document.getElementById("modalClose");
  const navToggle = document.getElementById("navToggle");
  const sidebar = document.getElementById("sidebar");

  function formatTier(tier) {
    if (!tier) return null;
    // tier is either a number-like string ("1", "1.5", "1.5/2.5/3.5") or a
    // non-numeric label ("artifact") — only prefix "T" for the numeric form.
    return /^[\d./]+$/.test(tier) ? `T${tier}` : tier;
  }

  function labelize(key) {
    return key.replace(/_/g, " ").replace(/\b\w/g, c => c.toUpperCase());
  }

  function formatValue(val) {
    if (val === null || val === undefined) return "—";
    if (Array.isArray(val)) {
      if (val.length === 0) return "—";
      if (typeof val[0] === "object") return val.map(v => JSON.stringify(v)).join("\n");
      return val.join(", ");
    }
    if (typeof val === "object") {
      return Object.entries(val).map(([k, v]) => `${k}: ${v}`).join(", ");
    }
    if (typeof val === "boolean") return val ? "Yes" : "No";
    return String(val);
  }

  async function loadAll() {
    // Data ships pre-bundled in data.js (window.WD_DATA) so the site works
    // fully offline via file:// (e.g. opened directly on a phone) without
    // needing fetch()/a server. Regenerate data.js with
    // `node scripts/build-data-js.js` after editing any data/*.json file.
    const bundled = window.WD_DATA || {};
    CATEGORIES.forEach(cat => {
      DATA[cat.id] = bundled[cat.id] || [];
      if (!bundled[cat.id]) console.error(`Missing bundled data for ${cat.id}`);
    });
  }

  function renderHome() {
    statGrid.innerHTML = "";
    CATEGORIES.forEach(cat => {
      const card = document.createElement("button");
      card.className = "stat-card";
      card.innerHTML = `<div class="num">${(DATA[cat.id] || []).length}</div><div class="label">${cat.label}</div>`;
      card.addEventListener("click", () => navigateTo(cat.id));
      statGrid.appendChild(card);
    });
  }

  function renderNav() {
    navList.innerHTML = "";
    CATEGORIES.forEach(cat => {
      const li = document.createElement("li");
      const btn = document.createElement("button");
      btn.dataset.id = cat.id;
      btn.innerHTML = `<span>${cat.label}</span><span class="nav-count">${(DATA[cat.id] || []).length}</span>`;
      btn.addEventListener("click", () => navigateTo(cat.id));
      li.appendChild(btn);
      navList.appendChild(li);
    });
  }

  function setActiveNav(id) {
    navList.querySelectorAll("button").forEach(b => {
      b.classList.toggle("active", b.dataset.id === id);
    });
  }

  function navigateTo(id) {
    currentCategory = id;
    searchQuery = "";
    searchInput.value = "";
    location.hash = id ? `#${id}` : "";
    render();
    if (window.innerWidth <= 780) sidebar.classList.remove("open");
  }

  function render() {
    if (!currentCategory) {
      homeView.hidden = false;
      listView.hidden = true;
      setActiveNav(null);
      return;
    }
    homeView.hidden = true;
    listView.hidden = false;
    setActiveNav(currentCategory);

    const cat = CATEGORIES.find(c => c.id === currentCategory);
    const records = DATA[cat.id] || [];
    const q = searchQuery.trim().toLowerCase();
    const filtered = q
      ? records.filter(r => JSON.stringify(r).toLowerCase().includes(q))
      : records;

    listTitle.textContent = cat.label;
    listCount.textContent = `${filtered.length} / ${records.length}`;
    cardGrid.innerHTML = "";
    emptyState.hidden = filtered.length !== 0;

    filtered.forEach((entry, idx) => {
      const card = document.createElement("button");
      card.className = "item-card";
      const title = entry[cat.titleField] || entry.id || "Untitled";
      const badges = (cat.badges(entry) || []).filter(Boolean);
      const sub = cat.sub ? cat.sub(entry) : null;
      card.innerHTML = `
        ${entry.image_url ? `<img class="card-thumb" src="${escapeAttr(entry.image_url)}" alt="" loading="lazy" onerror="this.remove()">` : ""}
        <div class="card-title">${escapeHtml(String(title))}</div>
        ${sub ? `<div class="card-sub">${escapeHtml(truncate(String(sub), 90))}</div>` : ""}
        ${badges.length ? `<div class="badge-row">${badges.map(b => `<span class="badge">${escapeHtml(String(b))}</span>`).join("")}</div>` : ""}
      `;
      card.addEventListener("click", () => openModal(cat, entry));
      cardGrid.appendChild(card);
    });
  }

  function truncate(str, n) {
    return str.length > n ? str.slice(0, n - 1) + "…" : str;
  }

  function escapeHtml(str) {
    const div = document.createElement("div");
    div.textContent = str;
    return div.innerHTML;
  }

  function escapeAttr(str) {
    return escapeHtml(str).replace(/"/g, "&quot;");
  }

  function openModal(cat, entry) {
    const title = entry[cat.titleField] || entry.id || "Untitled";
    const nameTh = entry.name_th ? `<span class="name-th">${escapeHtml(entry.name_th)}</span>` : "";
    const heroImg = entry.image_url
      ? `<img class="modal-hero" src="${escapeAttr(entry.image_url)}" alt="" onerror="this.remove()">`
      : "";
    const rows = Object.entries(entry)
      .filter(([k]) => !["id", "name_en", "name_th", "source", "image_url"].includes(k))
      .map(([k, v]) => `
        <div class="field-row">
          <div class="field-key">${labelize(k)}</div>
          <div class="field-val">${escapeHtml(formatValue(v))}</div>
        </div>`)
      .join("");

    const sources = Array.isArray(entry.source) ? entry.source : [];
    const sourceLinks = sources.map(u => `<a href="${u}" target="_blank" rel="noopener">${new URL(u).pathname.replace(/^\/wiki\//, "").replace(/_/g, " ") || u}</a>`).join("");

    modalBody.innerHTML = `
      ${heroImg}
      <h3>${escapeHtml(String(title))} ${nameTh}</h3>
      <div class="field-list">${rows}</div>
      ${sourceLinks ? `<div class="source-links">Source: ${sourceLinks}</div>` : ""}
    `;
    modalBackdrop.classList.add("open");
  }

  function closeModal() {
    modalBackdrop.classList.remove("open");
  }

  modalClose.addEventListener("click", closeModal);
  modalBackdrop.addEventListener("click", e => {
    if (e.target === modalBackdrop) closeModal();
  });
  document.addEventListener("keydown", e => {
    if (e.key === "Escape") closeModal();
  });

  searchInput.addEventListener("input", e => {
    searchQuery = e.target.value;
    if (currentCategory) render();
  });

  navToggle.addEventListener("click", () => sidebar.classList.toggle("open"));

  window.addEventListener("hashchange", () => {
    const id = location.hash.replace(/^#/, "");
    currentCategory = CATEGORIES.some(c => c.id === id) ? id : null;
    searchQuery = "";
    searchInput.value = "";
    render();
  });

  (async function init() {
    await loadAll();
    renderNav();
    renderHome();
    const id = location.hash.replace(/^#/, "");
    currentCategory = CATEGORIES.some(c => c.id === id) ? id : null;
    render();
  })();
})();
