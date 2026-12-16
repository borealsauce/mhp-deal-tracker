const DATA_URL = "data/listings.json";
const SAVED_URL = "data/saved.json";
const EST_URL = "data/est_inputs.json";
const POH_POOL_URL = "data/poh_pool.json";
const LS = {
  status: "mhpDealTracker.status.v1",
  chase: "mhpDealTracker.chase.v1",
  sorts: "mhpDealTracker.sorts.v1",
  mode: "mhpDealTracker.sortMode.v1",
  view: "mhpDealTracker.view.v1",
  tab: "mhpDealTracker.tab.v1",
  score: "mhpDealTracker.scoreOverride.v1",
  colOrder: "mhpDealTracker.colOrder.v1",
  colWidths: "mhpDealTracker.colWidths.v1",
  cardSize: "mhpDealTracker.cardSize.v1",
  mapWidth: "mhpDealTracker.mapWidth.v1",
  showMap: "mhpDealTracker.showMap.v2",
  onlyOnMap: "mhpDealTracker.onlyOnMap.v1",
  notes: "mhpDealTracker.notes.v1",
  cap: "mhpDealTracker.capOverride.v1",
  deleted: "mhpDealTracker.deleted.v1",
  showDeleted: "mhpDealTracker.showDeleted.v1",
  value: "mhpDealTracker.valueOverride.v1",
  pohCity: "mhpDealTracker.pohCityOnly.v1",
};

const GROUPS = {
  seller_financing: { label: "Seller financing", color: "#12875A", pill: "sf", short: "Seller financing" },
  other_passes: { label: "No seller financing", color: "#2B6CB0", pill: "pass", short: "No SF" },
  missing_info: { label: "Missing info — chase broker", color: "#C05621", pill: "miss", short: "Missing info" },
  saved_mhp: { label: "Crexi saved — MHP", color: "#12875A", pill: "sf", short: "Saved MHP" },
  saved_nnn: { label: "Crexi saved — NNN", color: "#6B4C9A", pill: "nnn", short: "Saved NNN" },
  poh_pool: { label: "Wider Crexi pool", color: "#7C3AED", pill: "pool", short: "Wider pool" },
};

const MAIN_STATUS = ["", "Interested", "Contacted", "Pass"];
const CHASE_STATUS = ["Not contacted", "Asked", "Got info"];

/* Deal score 1–10: weighted average of available factors only (missing
   factors are skipped and weights are renormalized). Never invents a
   value for a blank field. Tooltip shows the breakdown.

   Factor                         Weight
   City / public water & sewer       20
   Occupancy (80–85%+ favored)       20
   TOH share of known homes          20
   3-mile population (isolation)     15
   Cap rate                          10
   Seller financing (a plus)         10
   Price per pad                      5
*/
const SCORE_WEIGHTS = {
  utilities: 20,
  occupancy: 20,
  tohShare: 20,
  pop3: 15,
  cap: 10,
  sf: 10,
  ppl: 5,
};

const COLS = {
  status: { label: "Status", type: "status" },
  chase: { label: "Chase status", type: "chase" },
  name: { label: "Park", type: "text" },
  city: { label: "City", type: "text" },
  state: { label: "State", type: "text" },
  price: { label: "Price", type: "num" },
  pads: { label: "Pads", type: "pads" },
  toh: { label: "TOH", type: "num" },
  poh: { label: "POH", type: "num" },
  rto: { label: "RTO", type: "num" },
  score: { label: "Score", type: "score" },
  cap: { label: "Cap", type: "pct" },
  occupancy: { label: "Occupancy", type: "pct" },
  utilities: { label: "Utilities", type: "text" },
  pop3: { label: "3/5/10-mi pop", type: "num" },
  sf_terms: { label: "Seller financing", type: "text" },
  is_new: { label: "New / seen", type: "bool" },
  missing: { label: "Missing fields", type: "missing" },
  broker: { label: "Broker", type: "broker" },
  phone: { label: "Phone", type: "text" },
  email: { label: "Email", type: "text" },
  note: { label: "Note", type: "text" },
  type: { label: "Type", type: "text" },
  est_value: { label: "Est. Value", type: "num" },
  purchase_cap: { label: "Purchase Cap", type: "pct" },
  market_cap: { label: "Market Comps Cap Rate", type: "pct" },
  vs_ask: { label: "Value vs Ask", type: "num" },
  current_rent: { label: "Current Rent", type: "num" },
  local_mkt_rent: { label: "Avg Local Mkt Rent", type: "num" },
  rent_upside: { label: "Rent Upside %", type: "pct" },
  mynotes: { label: "My Notes", type: "notes" },
  noi: { label: "NOI", type: "num" },
  mkt_noi: { label: "Marketed NOI", type: "num" },
  uw_noi: { label: "Underwritten NOI", type: "num" },
  uw_vs_mkt: { label: "UW vs Mkt", type: "pct" },
  ppl: { label: "Price / pad", type: "num" },
  acres: { label: "Acres", type: "num" },
  added: { label: "Date added", type: "num" },
  dom: { label: "Days on Mkt", type: "num" },
  sel: { label: "", type: "sel" },
  act: { label: "", type: "act" },
};

/* Fields shown in the sort dropdown (card and table). */
const SORT_FIELDS = [
  "price","est_value","purchase_cap","market_cap","vs_ask","current_rent","local_mkt_rent","rent_upside","score","dom",
  "pads","toh","poh","rto","occupancy","cap","mkt_noi","uw_noi","uw_vs_mkt","noi","ppl","acres","pop3",
  "city","state","name","is_new","added","mynotes","note",
  "utilities","sf_terms","status","type","missing","broker","chase",
];

const MAIN_COLS = ["sel","status","name","city","state","price","est_value","purchase_cap","market_cap","vs_ask","current_rent","local_mkt_rent","rent_upside","mkt_noi","uw_noi","uw_vs_mkt","pads","toh","poh","rto","score","dom","cap","occupancy","utilities","pop3","sf_terms","is_new","note","mynotes","act"];
const MISS_COLS = ["sel","chase","name","city","state","price","est_value","purchase_cap","market_cap","vs_ask","current_rent","local_mkt_rent","rent_upside","mkt_noi","uw_noi","uw_vs_mkt","missing","broker","phone","email","pads","toh","poh","rto","score","dom","occupancy","utilities","pop3","is_new","note","mynotes","act"];
const SAVED_COLS = ["sel","status","name","type","city","state","price","est_value","purchase_cap","market_cap","vs_ask","current_rent","local_mkt_rent","rent_upside","mkt_noi","uw_noi","uw_vs_mkt","pads","toh","poh","rto","score","dom","cap","occupancy","utilities","pop3","sf_terms","note","mynotes","act"];
const SKIP_SORT = { sel: true, act: true };

let DATA = { listings: [], saved: [], as_of_label: "" };
let EST = { listings: {}, defaults: { occupancy_pct: 85, tier_caps: { rural: 10.5, secondary: 9, metro: 7.5 } } };
let map, markersLayer, markerById = {};
let selectedId = null;
let sorts = [];
let sortMode = "multi";
let view = "cards";
let tab = "all_qualified";
let colOrder = { main: null, miss: null };
let colWidths = {};
let cardSize = "m";
let mapWidth = 48;
let showMap = true;
let onlyOnMap = false;
let lastMapIdKey = "";
let showDeleted = false;
let pohCityOnly = false;
let selectedKeys = new Set();
let toastTimer = null;
let lastDeleted = [];

function loadJSON(key, fallback) {
  try { const v = localStorage.getItem(key); return v ? JSON.parse(v) : fallback; }
  catch { return fallback; }
}
function saveJSON(key, val) { localStorage.setItem(key, JSON.stringify(val)); }

function statusMap() { return loadJSON(LS.status, {}); }
function chaseMap() { return loadJSON(LS.chase, {}); }
function scoreOverrideMap() { return loadJSON(LS.score, {}); }
function getStatus(id) { return statusMap()[id] || ""; }
function getChase(id) { return chaseMap()[id] || "Not contacted"; }
function setStatus(id, v) { const m = statusMap(); if (v) m[id] = v; else delete m[id]; saveJSON(LS.status, m); }
function setChase(id, v) { const m = chaseMap(); m[id] = v; saveJSON(LS.chase, m); }
function getScoreOverride(id) {
  const v = scoreOverrideMap()[id];
  return (typeof v === "number" && !isNaN(v)) ? v : null;
}
function setScoreOverride(id, v) {
  const m = scoreOverrideMap();
  if (v == null) delete m[id];
  else m[id] = v;
  saveJSON(LS.score, m);
}

function money(p) {
  if (p == null || p === "") return "Unpriced";
  return "$" + Number(p).toLocaleString("en-US", { maximumFractionDigits: 0 });
}
function moneyCompact(p) {
  if (p == null || p === "" || isNaN(Number(p))) return "Unpriced";
  const v = Number(p);
  const sign = v < 0 ? "-" : "";
  const abs = Math.abs(v);
  if (abs >= 1000000) {
    const m = abs / 1000000;
    const s = (m >= 10 ? m.toFixed(1) : m.toFixed(2)).replace(/\.?0+$/, "");
    return sign + "$" + s + "M";
  }
  if (abs >= 1000) {
    const k = abs / 1000;
    const s = (k >= 100 ? String(Math.round(k)) : k.toFixed(k >= 10 ? 0 : 1)).replace(/\.0$/, "");
    return sign + "$" + s + "k";
  }
  return sign + "$" + Math.round(abs).toLocaleString("en-US");
}
function listingKey(row) {
  if (row && row.id != null && row.id !== "") return String(row.id);
  return String((row && (row.url || row.name)) || "");
}
function findRow(id) {
  const k = String(id);
  const lists = [DATA.listings || [], DATA.saved || [], DATA.pohPool || []];
  for (const list of lists) {
    const hit = list.find(x => String(x.id) === k);
    if (hit) return hit;
  }
  return null;
}
function notesMap() { return loadJSON(LS.notes, {}); }
function getNotes(row) {
  const m = notesMap();
  const key = listingKey(row);
  if (m[key]) return m[key];
  if (row && row.url && m[row.url]) return m[row.url];
  return "";
}
function setNotes(row, text) {
  const m = notesMap();
  const key = listingKey(row);
  const v = String(text || "");
  if (v) m[key] = v;
  else delete m[key];
  if (row && row.url && row.url !== key) {
    if (v) m[row.url] = v;
    else delete m[row.url];
  }
  saveJSON(LS.notes, m);
}
function capOverrideMap() { return loadJSON(LS.cap, {}); }
function getCapOverride(row) {
  const m = capOverrideMap();
  const v = m[listingKey(row)];
  return (typeof v === "number" && !isNaN(v) && v > 0) ? v : null;
}
function setCapOverride(row, v) {
  const m = capOverrideMap();
  const key = listingKey(row);
  if (v == null) delete m[key];
  else m[key] = v;
  saveJSON(LS.cap, m);
}
function deletedState() {
  const raw = loadJSON(LS.deleted, { keys: [] });
  if (Array.isArray(raw)) return { keys: raw.map(String) };
  return { keys: Array.isArray(raw.keys) ? raw.keys.map(String) : [] };
}
function deletedKeySet() { return new Set(deletedState().keys); }
function persistDeleted(set) { saveJSON(LS.deleted, { keys: Array.from(set) }); }
function isDeleted(row) {
  const d = deletedKeySet();
  if (d.has(listingKey(row))) return true;
  if (row && row.url && d.has(String(row.url))) return true;
  return false;
}
function markDeleted(rows) {
  const d = deletedKeySet();
  const batch = [];
  rows.forEach(row => {
    const keys = [];
    const k = listingKey(row);
    if (k) { d.add(k); keys.push(k); }
    if (row.url) { d.add(String(row.url)); keys.push(String(row.url)); }
    batch.push({ keys, name: row.name || k });
    selectedKeys.delete(k);
  });
  persistDeleted(d);
  return batch;
}
function unmarkDeleted(batch) {
  const d = deletedKeySet();
  (batch || []).forEach(item => (item.keys || []).forEach(k => d.delete(String(k))));
  persistDeleted(d);
}
function deletedInUniverse() {
  return activeUniverse().filter(isDeleted);
}

function parseMoneyish(s) {
  if (s == null || s === "") return null;
  if (typeof s === "number" && !isNaN(s)) return s;
  const m = String(s).replace(/,/g, "").match(/-?\d+(?:\.\d+)?/);
  return m ? parseFloat(m[0]) : null;
}
function isMhpRow(row) {
  if (row && row.saved_group && row.saved_group !== "MHP") return false;
  return true;
}
function normCity(c) {
  if (!c) return "";
  const s = String(c).trim().replace(/\s+/g, " ");
  if (/^ca[nñ]on city$/i.test(s)) return "Canon City";
  if (s === s.toUpperCase() || s === s.toLowerCase()) {
    return s.toLowerCase().replace(/\b[a-z]/g, ch => ch.toUpperCase());
  }
  return s;
}
function cityKey(row) { return normCity(row && row.city) + "|" + (row && row.state || ""); }
function listingFacts(row) {
  const m = (EST.listings || {});
  return m[listingKey(row)] || m[String(row && row.id)] || {};
}
function valueOverrideMap() { return loadJSON(LS.value, {}); }
function getValueOverride(row) {
  const v = valueOverrideMap()[listingKey(row)];
  return (typeof v === "number" && !isNaN(v) && v > 0) ? v : null;
}
function setValueOverride(row, v) {
  const m = valueOverrideMap();
  const key = listingKey(row);
  if (v == null) delete m[key];
  else m[key] = v;
  saveJSON(LS.value, m);
}
function clearEstOverrides(row) {
  setValueOverride(row, null);
  setCapOverride(row, null);
}

function numericPadsField(row) {
  const facts = listingFacts(row);
  if (facts.pads != null && facts.pads > 0) {
    return { n: Number(facts.pads), detail: facts.pads_source || ("pads from listing details: " + facts.pads), assumed: false };
  }
  const raw = row && row.pads;
  if (typeof raw === "number" && raw > 0) return { n: raw, detail: raw + " pads (listing field)", assumed: false };
  const s = String(raw == null ? "" : raw).trim();
  if (!s || /^n\/a/i.test(s)) return null;
  const n = firstNum(s);
  if (n != null && n > 0) return { n, detail: s, assumed: false };
  return null;
}

function lotRentInfo(row) {
  const facts = listingFacts(row);
  if (facts.lot_rent != null && facts.lot_rent > 0) {
    return { rent: Number(facts.lot_rent), detail: facts.lot_rent_source || ("stated lot rent $" + facts.lot_rent), assumed: false, comps: [] };
  }
  if (row && row.lot_rent != null && row.lot_rent !== "") {
    const n = parseMoneyish(row.lot_rent);
    if (n != null) return { rent: n, detail: "stated lot rent $" + n, assumed: false, comps: [] };
  }
  const blob = [row && row.note, row && row.sf_terms].filter(Boolean).join(" ");
  if (blob) {
    let m = blob.match(/\$\s*([0-9][0-9,]*(?:\.\d+)?)\s*(?:[-–]|to)\s*\$?\s*([0-9][0-9,]*(?:\.\d+)?)\s*(?:avg(?:erage)?\s+)?(?:monthly\s+)?lot rents?/i);
    if (m) return { rent: (parseMoneyish(m[1]) + parseMoneyish(m[2])) / 2, detail: "midpoint of $" + m[1] + "–$" + m[2] + " lot rent (from notes)", assumed: false, comps: [] };
    m = blob.match(/\$\s*([0-9][0-9,]*(?:\.\d+)?)\s*(?:avg(?:erage)?\s+)?(?:monthly\s+)?(?:in\s+)?lot rents?/i);
    if (m) return { rent: parseMoneyish(m[1]), detail: "$" + m[1] + " lot rent (from notes)", assumed: false, comps: [] };
    m = blob.match(/lot rents?\s*(?:of|is|are|:)?\s*\$\s*([0-9][0-9,]*(?:\.\d+)?)/i);
    if (m) return { rent: parseMoneyish(m[1]), detail: "$" + m[1] + " lot rent (from notes)", assumed: false, comps: [] };
  }
  const ck = cityKey(row);
  const city = (EST.city_lot_rent || {})[ck];
  if (city && city.rent) {
    return { rent: Number(city.rent), detail: "Area lot-rent estimate $" + Math.round(city.rent) + " (" + (city.source || "city comps") + ")", assumed: true, comps: city.comps || [] };
  }
  const st = (EST.state_lot_rent || {})[row && row.state];
  if (st && st.rent) {
    return { rent: Number(st.rent), detail: "State lot-rent estimate $" + Math.round(st.rent) + " for " + row.state + " (" + (st.source || "state comps") + ")", assumed: true, comps: st.comps || [] };
  }
  return null;
}
function occupiedPadsInfo(row) {
  const facts = listingFacts(row);
  if (facts.occupied != null && facts.occupied > 0) {
    return { n: Number(facts.occupied), detail: facts.occupied_source || (facts.occupied + " occupied (listing details)"), assumed: false };
  }
  const pads = numericPadsField(row);
  if (facts.occupancy_pct != null && pads) {
    const n = Math.round(pads.n * Number(facts.occupancy_pct) / 100);
    return { n, detail: n + " occupied (" + facts.occupancy_pct + "% × " + pads.n + " pads)", assumed: false };
  }
  const occRaw = String((row && row.occupancy) || (row && row.note) || "");
  const of = occRaw.match(/(\d+)\s+of\s+(\d+)/i);
  if (of) return { n: +of[1], detail: of[1] + " of " + of[2] + " occupied", assumed: false };
  const vacant = occRaw.match(/(\d+)\s+vacant/i);
  if (vacant && pads) return { n: pads.n - +vacant[1], detail: pads.n + " pads − " + vacant[1] + " vacant", assumed: false };
  const occupied = occRaw.match(/(\d+)\s+occupied/i);
  if (occupied) {
    const occNum = firstNum(row && row.occupancy);
    // "n/a (19 occupied)" or occupancy that is a count, not a percent
    if (occNum == null || occNum === +occupied[1] || /^n\/a/i.test(occRaw) || occNum > 100) {
      return { n: +occupied[1], detail: occupied[1] + " occupied", assumed: false };
    }
  }
  const occ = firstNum(row && row.occupancy);
  if (pads && occ != null && occ > 0) {
    const pct = occ > 1.5 ? occ : occ * 100;
    if (pct <= 100) {
      const n = Math.round(pads.n * pct / 100);
      return { n, detail: n + " occupied (" + dash(row.occupancy) + ")", assumed: false };
    }
  }
  if (pads) {
    const pct = (EST.defaults && EST.defaults.occupancy_pct) || 85;
    const n = Math.round(pads.n * pct / 100);
    return { n, detail: n + " occupied (assumed " + pct + "% of " + pads.n + " pads — occupancy not stated)", assumed: true };
  }
  return null;
}
function padEstimateLastResort(row) {
  const pads = numericPadsField(row);
  if (pads) return pads;
  const price = row && row.price != null && row.price !== "" ? Number(row.price) : null;
  if (price == null || !(price > 0)) return null;
  const st = (EST.state_ppl || {})[row.state];
  const ppl = st && st.ppl ? st.ppl : ((EST.defaults && EST.defaults.overall_ppl) || 75000);
  const n = Math.max(1, Math.round(price / ppl));
  const src = st && st.source ? st.source : ((EST.defaults && EST.defaults.overall_ppl_note) || "overall median price/pad");
  return { n, detail: n + " pads estimated as ask " + money(price) + " ÷ " + money(ppl) + "/pad (" + src + ")", assumed: true, lastResort: true };
}
function isWellSeptic(row) {
  const u = String((row && row.utilities) || "").toLowerCase();
  return /\bwell\b|private well|septic/.test(u);
}
function pohShare(row) {
  const facts = listingFacts(row);
  const toh = typeof row.toh === "number" ? row.toh : (typeof facts.toh === "number" ? facts.toh : null);
  const poh = typeof row.poh === "number" ? row.poh : (typeof facts.poh === "number" ? facts.poh : null);
  if (toh != null && poh != null && toh + poh > 0) return poh / (toh + poh);
  return null;
}
/* ---------- POH + all city services ----------
   Match = park-owned homes > 0 (or listing states POH exist but count unknown:
   poh_present) AND city/public water AND city/public sewer (no well, septic,
   lagoon, and sewer not merely "not stated"). Unknown POH or utilities = no match. */
const EXCLUDED_STATES_POH = { CA: 1, ME: 1, NH: 1, VT: 1, MA: 1, RI: 1, CT: 1, NY: 1, NJ: 1, PA: 1 };

function cityServicesStatus(row) {
  if (row && row.city_services === true) return "city";
  const u = (row && row.utilities || "").trim();
  const l = u.toLowerCase();
  if (!l || l === "n/a" || /^n\/a\s*\(/.test(l) || /source not stated/.test(l) || /type not stated/.test(l) || /central utilities/.test(l)) {
    return "unknown";
  }
  const privateWater = /\bwell\b|private well/.test(l);
  const privateSewer = /septic|lagoon/.test(l);
  const sewerMissing = /sewer not stated/.test(l);
  const both = /city water\s*[&/]\s*(city\s*)?sewer|municipal water\s*[&/]\s*sewer|public water\s*[&/]\s*sewer|all public utilities|all municipal utilities|city utilities|all public water\s*[&/]\s*sewer|city of .+\s*\+\s*.*sewer|city water\s*\/\s*sewer/.test(l);
  const water = /city water|municipal water|public water|county water|all public|all municipal|city utilities|city\/county water|city of /.test(l);
  const sewer = /city sewer|municipal.*sewer|public sewer|county sewer|& sewer|and sewer|all public|all municipal|city utilities|public water\s*[&/]\s*sewer/.test(l);
  if (privateWater || privateSewer) return "private";
  if (both || (water && sewer && !sewerMissing)) return "city";
  if (water || sewer) return "partial";
  return "unknown";
}

function pohStatus(row) {
  const facts = listingFacts(row);
  const poh = typeof (row && row.poh) === "number" ? row.poh : (typeof facts.poh === "number" ? facts.poh : null);
  if (poh != null) return poh > 0 ? "yes" : "no";
  if (row && row.poh_present === true) return "yes";
  return "unknown";
}

function isPohCityMatch(row) {
  if (EXCLUDED_STATES_POH[String((row && row.state) || "").toUpperCase()]) return false;
  return pohStatus(row) === "yes" && cityServicesStatus(row) === "city";
}

function isPohCityUnknown(row) {
  if (isPohCityMatch(row)) return false;
  const p = pohStatus(row), c = cityServicesStatus(row);
  if (p === "no" || c === "private") return false;
  return p === "unknown" || c === "unknown" || c === "partial";
}

function dedupeById(list) {
  const seen = new Set();
  const out = [];
  (list || []).forEach(r => {
    const k = listingKey(r);
    if (seen.has(k)) return;
    seen.add(k);
    out.push(r);
  });
  return out;
}

/* POH Parks tab: tracker listings + Crexi Saved MHP + wider Crexi pool, deduped,
   CA and Northeast removed, only POH + city-services matches. */
function pohParksUniverse() {
  const all = dedupeById([].concat(DATA.listings || [], (DATA.saved || []).filter(x => x.saved_group === "MHP"), DATA.pohPool || []));
  return all.filter(x => !EXCLUDED_STATES_POH[String(x.state || "").toUpperCase()]);
}

function tohShareApprox(row) {
  const facts = listingFacts(row);
  const toh = typeof row.toh === "number" ? row.toh : (typeof facts.toh === "number" ? facts.toh : null);
  const poh = typeof row.poh === "number" ? row.poh : (typeof facts.poh === "number" ? facts.poh : null);
  const pads = numericPadsField(row);
  if (toh != null && poh != null && toh + poh > 0) return toh / (toh + poh);
  if (toh != null && pads) return toh / pads.n;
  return null;
}
function expenseRatio(row) {
  const _f = listingFacts(row);
  if (_f && _f.expense_ratio > 0 && _f.expense_ratio < 1) return { ratio: Number(_f.expense_ratio), detail: (Math.round(_f.expense_ratio * 1000) / 10) + "% expense (" + (_f.expense_source || "underwritten line items") + ")" };
  const well = isWellSeptic(row);
  const poh = pohShare(row);
  const toh = tohShareApprox(row);
  const util = factorUtilities(row);
  const city = !!(util && util.points === 10);
  if (poh != null && poh > 0.5) {
    return { ratio: 0.45, detail: "45% expense (POH share " + Math.round(poh * 100) + "%)" };
  }
  if (well) return { ratio: 0.45, detail: "45% expense (well/septic)" };
  if (toh != null && toh >= 0.5 && city) {
    return { ratio: 0.35, detail: "35% expense (TOH-heavy, city utilities)" };
  }
  return { ratio: 0.45, detail: "45% expense default (need TOH-heavy city-utility mix for 35%)" };
}
function popTierName(pop3) {
  if (pop3 == null || pop3 === "") return "secondary";
  const p = Number(pop3);
  if (isNaN(p)) return "secondary";
  if (p < 5000) return "rural";
  if (p <= 50000) return "secondary";
  return "metro";
}
function marketCapInfo(row) {
  const p = row.pop3 == null || row.pop3 === "" ? null : Number(row.pop3);
  const tier = popTierName(p);
  const defaults = (EST.defaults && EST.defaults.tier_caps) || { rural: 10.5, secondary: 9, metro: 7.5 };
  let base = defaults[tier] != null ? defaults[tier] : 9;
  let reason;
  let comps = [];
  const stTier = (EST.state_tier_caps || {})[(row.state || "") + "|" + tier];
  const stCap = (EST.state_caps || {})[row.state || ""];
  if (stTier && stTier.n >= 2 && stTier.cap) {
    base = Number(stTier.cap);
    reason = stTier.source + (p != null && !isNaN(p) ? " 3-mi pop " + p.toLocaleString("en-US") + "." : "");
    comps = stTier.comps || [];
  } else if (stCap && stCap.n >= 3 && stCap.cap) {
    base = Number(stCap.cap);
    reason = stCap.source + " Used in place of the " + base + "% " + tier + " default because city-tier comps were thin.";
    comps = stCap.comps || [];
  } else if (p == null || isNaN(p)) {
    reason = "3-mi pop unknown — used " + base + "% " + tier + " default" + (stTier && stTier.n ? " (only " + stTier.n + " listed cap in this state/tier)" : "");
    comps = (stTier && stTier.comps) || (stCap && stCap.comps) || [];
  } else {
    const label = tier === "rural" ? "rural/small town" : (tier === "metro" ? "larger metro/suburban" : "small metro/secondary");
    reason = label + " default " + base + "% (3-mi pop " + p.toLocaleString("en-US") + ")" + (stTier && stTier.n ? "; only " + stTier.n + " listed cap in this state/tier, so the default was kept" : "; not enough listed caps in this state/tier");
    comps = (stTier && stTier.comps) || (stCap && stCap.comps) || [];
  }
  const poh = pohShare(row);
  const pohAdj = (poh != null && poh > 0.5) ? 1 : 0;
  const utilAdj = isWellSeptic(row) ? 0.5 : 0;
  return {
    cap: base + pohAdj + utilAdj,
    base, pohAdj, utilAdj, reason, comps, tier,
    pohNote: pohAdj ? ("+1% because POH share is " + Math.round(poh * 100) + "%") : null,
    utilNote: utilAdj ? "+0.5% because utilities are well/septic" : null,
  };
}
function formatCompLine(c, kind) {
  if (!c) return "";
  const where = [c.name, (c.city ? c.city + ", " + (c.state || "") : c.state)].filter(Boolean).join(" — ");
  const fig = kind === "cap"
    ? ((c.cap != null ? c.cap + "%" : "") + " listed cap")
    : (c.rent != null ? ("$" + Math.round(c.rent) + " lot rent") : (c.detail || ""));
  return [where, fig, c.detail].filter((x, i, a) => x && a.indexOf(x) === i).join(", ");
}
function statedNoi(row) {
  const facts = listingFacts(row);
  const fromFacts = facts.noi != null ? Number(facts.noi) : null;
  const fromRow = parseMoneyish(row && row.noi);
  if (fromRow != null && fromRow > 0) return { noi: fromRow, detail: "Stated NOI " + money(fromRow), confidence: "high" };
  if (fromFacts != null && fromFacts > 0) return { noi: fromFacts, detail: facts.noi_source || ("Stated NOI " + money(fromFacts) + " (from listing text)"), confidence: "high" };
  return null;
}
function derivedNoi(row) {
  const facts = listingFacts(row);
  if (facts.gross_annual != null && facts.gross_annual > 0) {
    const exp = expenseRatio(row);
    const noi = Number(facts.gross_annual) * (1 - exp.ratio);
    return {
      noi,
      detail: "Stated gross " + money(facts.gross_annual) + " (" + (facts.gross_source || "listing text") + ") × (1 − " + exp.detail + ") = " + money(Math.round(noi)),
      confidence: "medium",
      assumedRent: false,
      assumedOcc: false,
    };
  }
  let occ = occupiedPadsInfo(row);
  let pads = numericPadsField(row);
  let lastResortPads = false;
  if (!occ) {
    const est = padEstimateLastResort(row);
    if (est) {
      pads = est;
      lastResortPads = !!est.lastResort;
      const pct = (EST.defaults && EST.defaults.occupancy_pct) || 85;
      occ = { n: Math.round(est.n * pct / 100), detail: Math.round(est.n * pct / 100) + " occupied (assumed " + pct + "% of " + est.detail + ")", assumed: true };
    }
  }
  const rent = lotRentInfo(row);
  function impliedFromListedCap() {
    const cap = facts.listing_cap != null ? Number(facts.listing_cap) : firstNum(row && row.cap);
    const ask = row && row.price != null && row.price !== "" ? Number(row.price) : null;
    if (cap != null && cap > 0 && ask != null && ask > 0) {
      const noi = ask * (cap / 100);
      return {
        noi,
        detail: "NOI implied from the listing’s " + cap + "% cap × ask " + money(ask) + " = " + money(Math.round(noi)) + (facts.listing_cap_source ? " (" + facts.listing_cap_source + ")" : "") + ". Lot-rent comps were not used as the main income, because this looks POH-heavy or mixed-use.",
        confidence: "low",
        assumedRent: true,
        assumedOcc: true,
        impliedFromCap: true,
      };
    }
    return null;
  }
  const pohHeavy = (pohShare(row) != null && pohShare(row) > 0.5) || !!facts.mixed_use;
  if (pohHeavy && (!rent || rent.assumed)) {
    const implied = impliedFromListedCap();
    if (implied) return implied;
  }
  if (!occ || !rent || occ.n <= 0 || rent.rent <= 0) {
    const implied = impliedFromListedCap();
    if (implied) return implied;
    return null;
  }
  const exp = expenseRatio(row);
  const gi = occ.n * rent.rent * 12;
  const noi = gi * (1 - exp.ratio);
  const assumedRent = !!rent.assumed;
  const assumedOcc = !!occ.assumed;
  let confidence = "medium";
  if (assumedRent || lastResortPads) confidence = "low";
  else if (!assumedOcc && !rent.assumed) confidence = "medium";
  return {
    noi,
    detail: occ.detail + " × " + rent.detail + " × 12 × (1 − " + exp.detail + ") = " + money(Math.round(noi)),
    confidence,
    assumedRent,
    assumedOcc,
    lastResortPads,
    comps: rent.comps || [],
  };
}

/* ---------- Marketed in-place NOI vs. our underwritten NOI ---------- */
function underwrittenNoi(row) {
  if (!isMhpRow(row)) return null;
  const facts = listingFacts(row);
  const pads = numericPadsField(row);
  const statedRent = lotRentInfo(row);
  const hasStatedRent = !!(statedRent && !statedRent.assumed);
  if (facts.gross_annual != null && facts.gross_annual > 0) {
    const exp = expenseRatio(row);
    const noi = Number(facts.gross_annual) * (1 - exp.ratio);
    return {
      noi,
      method: "gross",
      gross: Number(facts.gross_annual),
      grossSource: facts.gross_source || "listing text",
      exp,
      pads: pads ? pads.n : null,
      confidence: "medium",
      detail: "Stated gross " + money(facts.gross_annual) + " (" + (facts.gross_source || "listing text") + ") × (1 − " + exp.detail + ") = " + money(Math.round(noi)),
    };
  }
  let occ = occupiedPadsInfo(row);
  let lastResortPads = false;
  if (!occ) {
    const est = padEstimateLastResort(row);
    if (est) {
      lastResortPads = !!est.lastResort;
      const pct = (EST.defaults && EST.defaults.occupancy_pct) || 85;
      occ = { n: Math.round(est.n * pct / 100), detail: Math.round(est.n * pct / 100) + " occupied (assumed " + pct + "% of " + est.detail + ")", assumed: true };
    }
  }
  const rent = statedRent;
  if (!occ || !rent || occ.n <= 0 || rent.rent <= 0) return null;
  const exp = expenseRatio(row);
  const gi = occ.n * rent.rent * 12;
  const noi = gi * (1 - exp.ratio);
  let confidence = "medium";
  if (rent.assumed || lastResortPads) confidence = "low";
  const toh = typeof row.toh === "number" ? row.toh : (typeof facts.toh === "number" ? facts.toh : null);
  const poh = typeof row.poh === "number" ? row.poh : (typeof facts.poh === "number" ? facts.poh : null);
  return {
    noi,
    method: "lot_rent",
    occ, rent, exp,
    pads: pads ? pads.n : null,
    toh, poh,
    gross: gi,
    confidence,
    detail: occ.detail + " × " + rent.detail + " × 12 × (1 − " + exp.detail + ") = " + money(Math.round(noi)),
    pohHeavy: (pohShare(row) != null && pohShare(row) > 0.5) || !!facts.mixed_use,
    hasStatedRent,
  };
}

function noiCompareInfo(row) {
  const stated = isMhpRow(row) ? statedNoi(row) : null;
  const uw = underwrittenNoi(row);
  let mkt = stated ? stated.noi : null;
  let uwv = uw ? uw.noi : null;
  const _uwOv = efOut(row, "uw_noi");
  if (_uwOv != null) uwv = _uwOv;
  let variance = null;
  if (mkt != null && mkt > 0 && uwv != null) variance = ((uwv - mkt) / mkt) * 100;
  const _uvOv = efOut(row, "uw_vs_mkt");
  if (_uvOv != null) variance = _uvOv;
  let color = "";
  if (variance != null) {
    if (variance >= -5) color = "up";
    else if (variance >= -20) color = "mid";
    else color = "down";
  }
  const lines = [];
  lines.push("Marketed in-place NOI: " + (stated ? money(Math.round(mkt)) + " (" + stated.detail + ")" : "not published by the listing"));
  if (uw) {
    lines.push("Underwritten NOI (ours): " + money(Math.round(uwv)));
    const _lt = listingFacts(row).ltl;
    if (_lt) {
      lines.push("Loss to lease (" + _lt.toh + " TOH lots): gross potential rent at market $" + _lt.market + " = " + money(_lt.gpr) + "/yr − loss to lease " + money(_lt.loss) + " = in-place $" + _lt.inplace + "/mo = " + money(_lt.toh_inplace) + "/yr.");
      lines.push("Plus " + _lt.poh + " POH on rent-to-own at $700/mo total = " + money(_lt.poh_income) + "/yr. Gross income " + money(_lt.gross) + " − vacancy/credit/RTO loss " + money(_lt.vac) + " = " + money(_lt.egi) + ".");
    }
    if (uw.method === "gross") {
      lines.push("Method: stated gross income " + money(uw.gross) + " (" + uw.grossSource + ") × (1 − expense ratio).");
      if (uw.pads != null) lines.push("Pads: " + uw.pads + ".");
    } else {
      lines.push("Method: occupied pads × monthly lot rent × 12 × (1 − expense ratio).");
      lines.push("Pads: " + (uw.pads != null ? uw.pads : "n/a") + (uw.toh != null || uw.poh != null ? " (TOH " + (uw.toh != null ? uw.toh : "n/a") + ", POH " + (uw.poh != null ? uw.poh : "n/a") + ")" : "") + ".");
      lines.push("Occupied: " + uw.occ.detail + ".");
      lines.push("Lot rent: " + uw.rent.detail + (uw.rent.assumed ? " — area estimate, listing does not state lot rent" : " — stated by listing") + ".");
      lines.push("Gross lot-rent income: " + uw.occ.n + " × $" + Math.round(uw.rent.rent) + " × 12 = " + money(Math.round(uw.gross)) + ".");
      if (uw.pohHeavy) lines.push("POH-heavy / mixed-use: lot-rent math excludes park-owned home rent, so UW NOI can read low versus the broker.");
    }
    lines.push("Expense ratio: " + uw.exp.detail + ".");
    lines.push("Calculation: " + uw.detail + ".");
  } else {
    lines.push("Underwritten NOI (ours): not enough data for a bottom-up estimate (no pads/occupancy or lot rent).");
  }
  if (variance != null) {
    const diff = uwv - mkt;
    lines.push("UW vs Mkt: " + (variance > 0 ? "+" : "") + variance.toFixed(1) + "% (" + (diff >= 0 ? "+" : "−") + money(Math.abs(Math.round(diff))) + ").");
  }
  return { mkt, stated, uw, uwv, variance, color, tooltip: lines.join("\n") };
}

function varianceLabel(v) {
  if (v == null || isNaN(v)) return "—";
  const sign = v > 0 ? "+" : "";
  return sign + (Math.abs(v) >= 10 ? v.toFixed(0) : v.toFixed(1)) + "%";
}

/* ---- Avg Local Market Rent -------------------------------------------------
   Monthly lot rent ($/lot) for the deal's local market, computed live so it
   survives data refreshes. Every MHP row gets a number. Order of preference:
   1) mean of comps within local_rent_radius_mi (default 50): researched local
      comps in est_inputs.json (local_rent_comps) + tracker deals that state a
      lot rent (the deal itself is excluded), needs >= 2 comps;
   2) mean of same-state, same 3-mi-pop-tier comps (Crexi rent_comps + tracker),
      needs >= 2;
   3) state comps mean (>= 2), else est_inputs state_lot_rent (median of Crexi
      stated rents, or the RealMobileHomes state average);
   4) national mean of the RealMobileHomes state averages. */
let _lmrPool = null;
let _lmrCache = {};
function haversineMi(lat1, lng1, lat2, lng2) {
  const R = 3958.8, rad = Math.PI / 180;
  const dLat = (lat2 - lat1) * rad, dLng = (lng2 - lng1) * rad;
  const a = Math.sin(dLat / 2) ** 2 + Math.cos(lat1 * rad) * Math.cos(lat2 * rad) * Math.sin(dLng / 2) ** 2;
  return 2 * R * Math.asin(Math.sqrt(a));
}
function localRentPool() {
  if (_lmrPool) return _lmrPool;
  const byId = new Map();
  const add = c => {
    if (!c || !(Number(c.rent) > 0)) return;
    const k = c.id != null ? "id:" + c.id : "nm:" + c.name + "|" + c.city + "|" + c.state;
    if (byId.has(k)) {
      const prev = byId.get(k);
      if (prev.lat == null && c.lat != null) { prev.lat = c.lat; prev.lng = c.lng; }
      return;
    }
    byId.set(k, c);
  };
  (EST.local_rent_comps || []).forEach(c => add({ id: null, name: c.name, city: c.city, state: c.state, rent: Number(c.rent), lat: c.lat, lng: c.lng, pop3: null, kind: "researched" }));
  const rows = [].concat(DATA.listings || [], DATA.saved || [], DATA.pohPool || []);
  rows.forEach(r => {
    if (!isMhpRow(r)) return;
    const lr = lotRentInfo(r);
    if (!lr || lr.assumed || !(lr.rent > 0)) return;
    add({ id: r.id, name: r.name, city: r.city, state: r.state, rent: Number(lr.rent), lat: r.lat, lng: r.lng, pop3: r.pop3, kind: "tracker" });
  });
  (EST.rent_comps || []).forEach(c => add({ id: c.id, name: c.name, city: c.city, state: c.state, rent: Number(c.rent), lat: null, lng: null, pop3: c.pop3, kind: "crexi" }));
  _lmrPool = Array.from(byId.values());
  return _lmrPool;
}
function localMarketRentInfo(row) {
  if (!row || !isMhpRow(row)) return null;
  const key = listingKey(row);
  if (Object.prototype.hasOwnProperty.call(_lmrCache, key)) return _lmrCache[key];
  const pool = localRentPool().filter(c => !(c.id != null && String(c.id) === String(row.id)));
  const mean = a => a.reduce((t, c) => t + c.rent, 0) / a.length;
  const place = (row.city ? row.city + ", " : "") + (row.state || "");
  const radius = Number(EST.local_rent_radius_mi) || 50;
  let rent = null, basis = "", comps = [], tier = "";
  if (row.lat != null && row.lng != null) {
    const near = pool.filter(c => c.lat != null && c.lng != null)
      .map(c => Object.assign({ mi: haversineMi(row.lat, row.lng, c.lat, c.lng) }, c))
      .filter(c => c.mi <= radius).sort((a, b) => a.mi - b.mi);
    if (near.length >= 2) {
      rent = mean(near); tier = "local";
      comps = near;
      basis = near.length + " comps within " + radius + " mi of " + place;
    }
  }
  if (rent == null && row.state) {
    const stateComps = pool.filter(c => c.state === row.state);
    const p3 = row.pop3 == null || row.pop3 === "" ? null : Number(row.pop3);
    if (p3 != null && !isNaN(p3)) {
      const t = popTierName(p3);
      const tc = stateComps.filter(c => c.pop3 != null && c.pop3 !== "" && popTierName(c.pop3) === t);
      if (tc.length >= 2) { rent = mean(tc); tier = "state-tier"; comps = tc; basis = tc.length + " " + row.state + " " + t + "-market comps"; }
    }
    if (rent == null && stateComps.length >= 2) {
      rent = mean(stateComps); tier = "state"; comps = stateComps; basis = stateComps.length + " " + row.state + " comps";
    }
    if (rent == null) {
      const st = (EST.state_lot_rent || {})[row.state];
      const own = stateComps.length;
      const base = st ? Number(st.rmh_avg || st.rent) : 0;
      if (base > 0) {
        rent = base; tier = "state-avg"; comps = [];
        basis = "RealMobileHomes " + row.state + " state average lot rent (" + own + " other " + row.state + " tracker/Crexi comp" + (own === 1 ? "" : "s") + ", too few to average)";
      }
    }
  }
  if (rent == null) {
    const vals = Object.values(EST.state_lot_rent || {}).map(x => Number(x.rmh_avg || x.rent)).filter(v => v > 0);
    rent = vals.length ? vals.reduce((a, b) => a + b, 0) / vals.length : 550;
    tier = "national"; comps = []; basis = "national average of state averages";
  }
  rent = Math.round(rent);
  const lines = ["Avg local market lot rent: " + money(rent) + "/mo", "Basis: " + basis + " (" + tier + ")"];
  comps.slice(0, 6).forEach(c => {
    lines.push("• " + (c.name || "Comp") + ", " + c.city + " " + c.state + ": " + money(Math.round(c.rent)) + (c.mi != null ? " (" + Math.round(c.mi) + " mi)" : ""));
  });
  if (comps.length > 6) lines.push("• +" + (comps.length - 6) + " more");
  const info = { rent, tier, n: comps.length, basis, tooltip: lines.join("\n") };
  const _lmOv = efOut(row, "local_mkt_rent");
  if (_lmOv != null) { info.rent = _lmOv; info.tooltip = "Your edited avg local market lot rent: " + money(_lmOv) + "/mo"; }
  _lmrCache[key] = info;
  return info;
}
/* ---- Current Rent + Rent Upside % -----------------------------------------
   Current Rent = the deal's in-place monthly lot/site/pad rent, curated from the
   Crexi listing text in build_est_inputs.py (CURRENT_LOT_RENTS) and stored in
   est_inputs.json -> current_lot_rent, so it survives refreshes. Market, pro-forma
   and assumed rents are never used. Blank when the listing does not state it.
   Rent Upside % = (Avg Local Mkt Rent - Current Rent) / Current Rent * 100. */
function currentRentInfo(row) {
  if (!row || !isMhpRow(row)) return null;
  const m = EST.current_lot_rent || {};
  const c = m[listingKey(row)] || m[String(row.id)];
  const _crOv = efOut(row, "current_rent");
  if (_crOv != null) return { rent: _crOv, label: null, tooltip: "Your edited current lot rent: " + money(Math.round(_crOv)) + "/mo" };
  if (!c || !(Number(c.rent) > 0)) return null;
  const rent = Number(c.rent);
  const shown = c.label ? c.label + "/mo (midpoint " + money(Math.round(rent)) + ")" : money(Math.round(rent)) + "/mo";
  const lines = ["Current lot rent: " + shown];
  if (c.source) lines.push(c.source);
  return { rent, label: c.label || null, tooltip: lines.join("\n") };
}
function rentUpsideInfo(row) {
  const cr = currentRentInfo(row);
  const lm = localMarketRentInfo(row);
  if (!cr || !lm || !(cr.rent > 0)) return null;
  let pct = ((lm.rent - cr.rent) / cr.rent) * 100;
  const _ruOv = efOut(row, "rent_upside");
  if (_ruOv != null) pct = _ruOv;
  const color = pct >= 5 ? "up" : (pct <= -5 ? "down" : "mid");
  const tooltip = "Rent upside: " + upsideLabel(pct) + "\nCurrent rent " + money(Math.round(cr.rent)) + "/mo -> avg local market rent " + money(lm.rent) + "/mo";
  return { pct, color, tooltip };
}
function upsideLabel(p) {
  const sign = p > 0 ? "+" : (p < 0 ? "\u2212" : "");
  const a = Math.abs(p);
  return sign + (a >= 10 ? a.toFixed(0) : a.toFixed(1)) + "%";
}

function localRentCardHTML(row) {
  const lm = localMarketRentInfo(row);
  if (!lm) return "";
  const cr = currentRentInfo(row);
  const up = rentUpsideInfo(row);
  const cur = cr
    ? `<span class="noi-k" title="${esc(cr.tooltip)}">Current rent</span> <b title="${esc(cr.tooltip)}">${esc(money(Math.round(cr.rent)))}/mo</b><span class="noi-sep">·</span>`
    : `<span class="noi-k">Current rent</span> <b>—</b><span class="noi-sep">·</span>`;
  const ups = up ? `<span class="noi-sep">·</span><span class="noi-k">Upside</span> <b class="rent-up ${up.color}" title="${esc(up.tooltip)}">${esc(upsideLabel(up.pct))}</b>` : "";
  return `<div class="noi-line lmr-line">${cur}<span class="noi-k" title="${esc(lm.tooltip)}">Avg local mkt rent</span> <b title="${esc(lm.tooltip)}">${esc(money(lm.rent))}/mo</b>${ups}</div>`;
}

function noiCompareCardHTML(row) {
  if (!isMhpRow(row)) return "";
  const c = noiCompareInfo(row);
  if (c.mkt == null && c.uwv == null) return "";
  const mkt = c.mkt == null ? "—" : moneyCompact(Math.round(c.mkt));
  const uw = c.uwv == null ? "—" : moneyCompact(Math.round(c.uwv));
  const vr = c.variance == null ? "" : ` <span class="noi-var ${c.color}">${esc(varianceLabel(c.variance))}</span>`;
  return `<div class="noi-line" title="${esc(c.tooltip)}"><span class="noi-k">Mkt NOI</span> <b>${esc(mkt)}</b><span class="noi-sep">·</span><span class="noi-k">UW NOI</span> <b>${esc(uw)}</b>${vr}</div>`;
}
function estValueInfo(row) {
  if (!isMhpRow(row)) {
    return {
      value: null, calculatedValue: null, vsAsk: null, color: null, cap: null, capOverride: null,
      purchaseCap: null, insufficient: true, edited: false, confidence: null,
      tooltip: "Estimated value is for mobile home parks only. NNN / retail rows are left blank.",
    };
  }
  const stated = statedNoi(row);
  const derived = stated ? null : derivedNoi(row);
  let noi = stated ? stated.noi : (derived ? derived.noi : null);
  let noiSource = stated ? stated.detail : (derived ? derived.detail : null);
  const _uwNoiOv = isMhpRow(row) ? efOut(row, "uw_noi") : null;
  if (_uwNoiOv != null) { noi = _uwNoiOv; noiSource = "Your edited UW NOI " + money(Math.round(_uwNoiOv)); }
  const confidence = stated ? "high" : (derived ? derived.confidence : null);
  if (noi == null || noi <= 0) {
    return {
      value: null, calculatedValue: null, vsAsk: null, color: null, cap: null, capOverride: null,
      purchaseCap: null, insufficient: true, edited: false, confidence: null,
      tooltip: "Still not enough data to estimate a value (need NOI, lot rent, or pads/price).",
    };
  }
  const mkt = marketCapInfo(row);
  const capOverride = getCapOverride(row);
  const cap = capOverride != null ? capOverride : mkt.cap;
  const calculatedValue = noi / (cap / 100);
  const valueOverride = getValueOverride(row);
  const value = valueOverride != null ? valueOverride : calculatedValue;
  const ask = (row.price == null || row.price === "") ? null : Number(row.price);
  let purchaseCap = (ask != null && ask > 0) ? (noi / ask) * 100 : null;
  const _pcOv = efOut(row, "purchase_cap");
  if (_pcOv != null) purchaseCap = _pcOv;
  const edited = valueOverride != null || capOverride != null || _pcOv != null || efOut(row, "vs_ask") != null;
  let vsAsk = null, color = null;
  if (ask != null && ask > 0) {
    vsAsk = ((value - ask) / ask) * 100;
    const _vsOv = efOut(row, "vs_ask");
    if (_vsOv != null) vsAsk = _vsOv;
    if (value >= ask) color = "up";
    else if (ask > value * 1.2) color = "down";
    else color = "mid";
  }
  const lines = [
    "Est. Value = adjusted NOI ÷ market comps cap rate.",
    "Basis: " + noiSource + ".",
    "Confidence: " + (confidence === "high" ? "High (stated NOI)" : confidence === "medium" ? "Medium (stated rent, occupancy, or gross income)" : "Low (area lot-rent, assumed occupancy, pad estimate, or cap-implied NOI)") + ".",
    capOverride != null
      ? ("Your cap-rate override: " + cap.toFixed(2) + "% (computed market comps cap rate was " + mkt.cap.toFixed(2) + "%).")
       : ("Market comps cap rate " + cap.toFixed(2) + "% (" + mkt.reason
        + (mkt.pohNote ? "; " + mkt.pohNote : "")
        + (mkt.utilNote ? "; " + mkt.utilNote : "") + ")."),
  ];
  const capComps = (mkt.comps || []).slice(0, 4);
  if (capComps.length) {
    lines.push("Cap comps: " + capComps.map(c => formatCompLine(c, "cap")).join("; ") + ".");
  }
  const rentComps = ((derived && derived.comps) || lotRentInfo(row) && lotRentInfo(row).comps || []).slice(0, 4);
  if (!stated && rentComps.length) {
    lines.push("Rent comps: " + rentComps.map(c => formatCompLine(c, "rent")).join("; ") + ".");
  }
  lines.push("Calculated Est. Value: " + money(Math.round(calculatedValue)) + ".");
  if (valueOverride != null) lines.push("Your value override: " + money(Math.round(valueOverride)) + ".");
  if (purchaseCap != null) lines.push("Purchase cap (adjusted NOI ÷ ask): " + purchaseCap.toFixed(2) + "%.");
  if (ask != null && ask > 0) {
    lines.push("Ask: " + money(ask) + ". Value vs ask: " + (vsAsk >= 0 ? "+" : "") + vsAsk.toFixed(1) + "%.");
    if (color === "down" && !edited) lines.push("Ask is more than 20% above estimated value.");
  } else {
    lines.push("No asking price, so Purchase Cap and Value vs Ask are blank.");
  }
  lines.push("Click the value to type your own dollar estimate, click Market Comps Cap Rate to change the cap rate, or reset to the calculated value.");
  return {
    value, calculatedValue, vsAsk, color, cap, capOverride, valueOverride,
    purchaseCap, noi, noiSource, confidence, edited, insufficient: false,
    tooltip: lines.join("\n"),
  };
}
function promptCap(row) {
  const info = estValueInfo(row);
  const current = info.capOverride != null ? String(info.capOverride) : "";
  const computed = marketCapInfo(row).cap;
  const hint = "Computed market comps cap rate is " + computed.toFixed(2) + "%. Enter a cap rate % to override, or leave blank to use the computed cap.";
  const raw = window.prompt(hint, current);
  if (raw == null) return;
  const trimmed = String(raw).trim().replace(/%$/, "");
  if (!trimmed) {
    setCapOverride(row, null);
    render();
    return;
  }
  const n = parseFloat(trimmed);
  if (isNaN(n) || n <= 0 || n >= 40) {
    window.alert("Enter a cap rate between 0 and 40, as a percent (for example 9.5).");
    return;
  }
  setCapOverride(row, Math.round(n * 100) / 100);
  render();
}
function promptValue(row) {
  const info = estValueInfo(row);
  const computed = info.calculatedValue != null ? Math.round(info.calculatedValue) : null;
  const current = info.valueOverride != null ? String(Math.round(info.valueOverride)) : (computed != null ? String(computed) : "");
  const hint = (computed != null ? ("Calculated value is " + money(computed) + ". ") : "") + "Enter your estimated value in dollars, or leave blank to reset to the calculated value.";
  const raw = window.prompt(hint, current);
  if (raw == null) return;
  const trimmed = String(raw).trim().replace(/[$,]/g, "");
  if (!trimmed) {
    setValueOverride(row, null);
    render();
    return;
  }
  const n = parseFloat(trimmed);
  if (isNaN(n) || n <= 0) {
    window.alert("Enter a positive dollar amount (for example 725000).");
    return;
  }
  setValueOverride(row, Math.round(n));
  render();
}
function vsAskLabel(info) {
  if (info.insufficient || info.vsAsk == null) return "—";
  const n = info.vsAsk;
  const sign = n > 0 ? "+" : "";
  return sign + (Math.abs(n) >= 10 ? n.toFixed(0) : n.toFixed(1)) + "%";
}
function pctLabel(n, digits) {
  if (n == null || isNaN(n)) return "—";
  const d = digits == null ? 1 : digits;
  return n.toFixed(d) + "%";
}
function confDot(conf) {
  if (!conf) return "";
  const label = conf === "high" ? "High confidence (stated NOI)" : conf === "medium" ? "Medium confidence (stated rent or income)" : "Low confidence (assumed rent, occupancy, or pads)";
  return `<span class="conf-dot conf-${conf}" title="${esc(label)}"></span>`;
}
function editedClass(info) { return info && info.edited ? " est-edited" : ""; }

function enrichFromSaved() {
  const byId = {};
  (DATA.saved || []).forEach(s => { if (s && s.id != null) byId[String(s.id)] = s; });
  (DATA.listings || []).forEach(r => {
    const s = byId[String(r.id)];
    if (!s) return;
    ["noi", "acres", "cap", "thumbnail", "utilities", "sf_terms"].forEach(k => {
      if ((r[k] == null || r[k] === "" || String(r[k]).toLowerCase() === "n/a") && s[k]) r[k] = s[k];
    });
    if ((r.pads == null || r.pads === "" || String(r.pads).toLowerCase().startsWith("n/a")) && s.pads && !String(s.pads).toLowerCase().startsWith("n/a")) r.pads = s.pads;
    if ((r.occupancy == null || r.occupancy === "" || String(r.occupancy).toLowerCase().startsWith("n/a")) && s.occupancy && !String(s.occupancy).toLowerCase().startsWith("n/a")) r.occupancy = s.occupancy;
    if (typeof r.toh !== "number" && typeof s.toh === "number") r.toh = s.toh;
    if (typeof r.poh !== "number" && typeof s.poh === "number") r.poh = s.poh;
    if (typeof r.rto !== "number" && typeof s.rto === "number") r.rto = s.rto;
  });
}

function showToast(msg, undoFn) {
  const el = document.getElementById("toast");
  const msgEl = document.getElementById("toastMsg");
  const undo = document.getElementById("toastUndo");
  if (!el || !msgEl || !undo) return;
  if (toastTimer) { clearTimeout(toastTimer); toastTimer = null; }
  msgEl.textContent = msg;
  el.hidden = false;
  undo.onclick = ev => {
    ev.preventDefault();
    el.hidden = true;
    if (toastTimer) { clearTimeout(toastTimer); toastTimer = null; }
    if (undoFn) undoFn();
  };
  toastTimer = setTimeout(() => {
    el.hidden = true;
    toastTimer = null;
  }, 6000);
}

function deleteRows(rows) {
  const list = (rows || []).filter(r => r && !isDeleted(r));
  if (!list.length) return;
  const batch = markDeleted(list);
  lastDeleted = batch;
  const names = list.map(r => r.name).filter(Boolean);
  const msg = list.length === 1
    ? ("Deleted " + (names[0] || "listing"))
    : ("Deleted " + list.length + " listings");
  showToast(msg, () => {
    unmarkDeleted(batch);
    render();
    renderCounts();
  });
  render();
  renderCounts();
}
function restoreRows(rows) {
  const batch = (rows || []).map(r => ({
    keys: [listingKey(r), r.url].filter(Boolean).map(String),
    name: r.name,
  }));
  unmarkDeleted(batch);
  render();
  renderCounts();
}

function popFmt(n) { return n == null ? "n/a" : Number(n).toLocaleString("en-US"); }
function dash(s) { return s && String(s).trim() && String(s).toLowerCase() !== "n/a" ? s : "n/a"; }
function countFmt(v) { return v == null || v === "" ? "n/a" : String(v); }
function firstNum(s) {
  if (s == null || s === "") return null;
  if (typeof s === "number" && !isNaN(s)) return s;
  const m = String(s).replace(/,/g, "").match(/-?\d+(?:\.\d+)?/);
  return m ? parseFloat(m[0]) : null;
}
function byId(id) { return document.getElementById(id); }
function esc(s) {
  return String(s == null ? "" : s)
    .replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;");
}

function defaultCols() {
  if (tab === "missing_info") return MISS_COLS.slice();
  if (tab === "poh_parks") return MAIN_COLS.slice();
  if (tab === "crexi_saved") return SAVED_COLS.slice();
  return MAIN_COLS.slice();
}
function orderKey() {
  if (tab === "missing_info") return "miss";
  if (tab === "poh_parks") return "poh";
  if (tab === "crexi_saved") return "saved";
  return "main";
}

function mergeColOrder(defaults, saved) {
  if (!Array.isArray(saved) || !saved.length) return defaults.slice();
  const defSet = new Set(defaults);
  const cols = saved.filter(k => defSet.has(k));
  for (let i = 0; i < defaults.length; i++) {
    const k = defaults[i];
    if (cols.includes(k)) continue;
    let ins = 0;
    for (let j = i - 1; j >= 0; j--) {
      const idx = cols.indexOf(defaults[j]);
      if (idx >= 0) { ins = idx + 1; break; }
    }
    cols.splice(ins, 0, k);
  }
  return cols;
}

function currentCols() {
  const defs = defaultCols();
  return mergeColOrder(defs, colOrder[orderKey()]);
}

function persistColOrder(cols) {
  colOrder[orderKey()] = cols.slice();
  saveJSON(LS.colOrder, colOrder);
}

function tabListings(list) {
  if (tab === "seller_financing") return list.filter(x => x.group === "seller_financing");
  if (tab === "other_passes") return list.filter(x => x.group === "other_passes");
  if (tab === "missing_info") return list.filter(x => x.group === "missing_info");
  return list.filter(x => x.group !== "missing_info");
}

function activeUniverse() {
  if (tab === "crexi_saved") return DATA.saved || [];
  if (tab === "poh_parks") return pohParksUniverse();
  return DATA.listings;
}

function savedGroupValue() {
  const el = document.getElementById("savedGroup");
  return el ? el.value : "MHP";
}

function filterCore() {
  const qEl = byId("q");
  const stEl = byId("state");
  const pminEl = byId("pmin");
  const pmaxEl = byId("pmax");
  const onlyNewEl = byId("onlyNew");
  const q = ((qEl && qEl.value) || "").trim().toLowerCase();
  const st = stEl ? stEl.value : "";
  const pmin = firstNum(pminEl ? pminEl.value : "");
  const pmax = firstNum(pmaxEl ? pmaxEl.value : "");
  const onlyNew = !!(onlyNewEl && onlyNewEl.checked);
  let list;
  if (tab === "crexi_saved") {
    list = (DATA.saved || []).slice();
    const g = savedGroupValue();
    if (g) list = list.filter(x => x.saved_group === g);
  } else if (tab === "poh_parks") {
    list = pohParksUniverse().filter(isPohCityMatch);
  } else {
    list = tabListings(DATA.listings.slice());
    if (onlyNew) list = list.filter(x => x.is_new);
  }
  if (st) list = list.filter(x => x.state === st);
  if (pmin != null) list = list.filter(x => x.price != null && x.price >= pmin);
  if (pmax != null) list = list.filter(x => x.price != null && x.price <= pmax);
  if (showDeleted) list = list.filter(isDeleted);
  else list = list.filter(x => !isDeleted(x));
  if (pohCityOnly && tab !== "poh_parks") list = list.filter(isPohCityMatch);
  if (q) {
    list = list.filter(x => {
      const blob = [x.name, x.city, x.state, x.note, getNotes(x), x.sf_terms, x.broker_name, x.brokerage, x.utilities, x.property_type, x.saved_group, (x.missing_fields||[]).join(" "), x.toh, x.poh].join(" ").toLowerCase();
      return blob.includes(q);
    });
  }
  return sortList(list);
}
function inMapViewport(row) {
  if (!map || row.lat == null || row.lng == null) return false;
  try {
    return map.getBounds().contains([row.lat, row.lng]);
  } catch (e) {
    return false;
  }
}
function applyMapViewportFilter(list) {
  if (!onlyOnMap || !showMap) return list;
  return list.filter(inMapViewport);
}
function filtered() {
  return applyMapViewportFilter(filterCore());
}

/* ---------- Deal score ---------- */

function factorUtilities(row) {
  const u = (row.utilities || "").trim();
  const l = u.toLowerCase();
  if (!l || l === "n/a" || /^n\/a\s*\(/.test(l) || /source not stated/.test(l) || /type not stated/.test(l) || /central utilities/.test(l)) {
    return null;
  }
  const privateWater = /\bwell\b|private well/.test(l);
  const privateSewer = /septic/.test(l);
  const sewerMissing = /sewer not stated/.test(l);
  const both = /city water\s*[&/]\s*(city\s*)?sewer|municipal water\s*[&/]\s*sewer|public water\s*[&/]\s*sewer|all public utilities|all municipal utilities|city utilities|all public water\s*[&/]\s*sewer|city of .+\s*\+\s*.*sewer|city water\s*\/\s*sewer/.test(l);
  const water = /city water|municipal water|public water|county water|all public|all municipal|city utilities|city\/county water|city of /.test(l);
  const sewer = /city sewer|municipal.*sewer|public sewer|county sewer|& sewer|and sewer|all public|all municipal|city utilities/.test(l);
  if (privateWater && privateSewer) {
    return { points: 2, detail: "Well and/or septic (not city services): " + u };
  }
  if (privateWater || privateSewer) {
    return { points: 6, detail: "Mixed city and private utilities: " + u };
  }
  if (both || (water && sewer && !sewerMissing)) {
    return { points: 10, detail: "City/public water and sewer" };
  }
  if (water && sewerMissing) {
    return { points: 6, detail: "City/public water; sewer not stated" };
  }
  if (water || sewer) {
    return { points: 6, detail: u };
  }
  return { points: 2, detail: "Stated, but not clearly city services: " + u };
}

function factorOccupancy(row) {
  const n = firstNum(row.occupancy);
  if (n == null) return null;
  const pct = n > 1.5 ? n : n * 100;
  let band;
  if (pct >= 85) band = "≥85%";
  else if (pct >= 80) band = "80–85%";
  else if (pct >= 70) band = "70–80%";
  else band = "<70%";
  const points = pct >= 85 ? 10 : pct >= 80 ? 7 : pct >= 70 ? 4 : 1;
  const raw = dash(row.occupancy);
  const detail = (raw && raw !== "n/a" && raw !== String(pct) && raw !== pct + "%") ? raw + " (" + band + ")" : pct + "% (" + band + ")";
  return { points, detail };
}

function factorPop3(row) {
  const n = row.pop3;
  if (n == null || n === "") return null;
  const p = Number(n);
  if (isNaN(p)) return null;
  const label = p.toLocaleString("en-US") + " within 3 mi";
  if (p >= 15000) return { points: 10, detail: label };
  if (p >= 8000) return { points: 8, detail: label };
  if (p >= 5000) return { points: 6, detail: label + " (borderline)" };
  if (p >= 3000) return { points: 3, detail: label + " (isolated)" };
  return { points: 1, detail: label + " (isolated)" };
}

function factorSf(row) {
  const terms = (row.sf_terms || "").trim();
  const l = terms.toLowerCase();
  // A blank / "not mentioned" field is not stated — it is not a "no".
  if (!terms || /^not mentioned$/i.test(terms) || /^n\/a$/i.test(terms)) {
    return { points: 4, detail: "Not mentioned (neutral — not a no)" };
  }
  if (/^no\b/.test(l) || /not offered/.test(l) || /not open to seller financing/.test(l) || /will not be considered/.test(l)) {
    return { points: 1, detail: "Seller financing not offered" };
  }
  // "Yes, owner financing considered" is a plus, but weaker than firm terms.
  if (/consider/.test(l)) {
    return { points: 7, detail: "Seller may consider financing: " + terms };
  }
  if (row.sf === "A" || /^yes\b/.test(l) || /seller financing|owner financing|seller carries|seller finance/.test(l)) {
    return { points: 10, detail: terms || "Seller financing offered" };
  }
  return { points: 4, detail: terms };
}

function factorTohShare(row) {
  const toh = row.toh;
  const poh = row.poh;
  if (typeof toh !== "number" || typeof poh !== "number") return null;
  const homes = toh + poh;
  if (homes <= 0) return null;
  const pct = (toh / homes) * 100;
  const detail = toh + " TOH / " + homes + " known homes (" + Math.round(pct) + "%)";
  if (pct >= 80) return { points: 10, detail };
  if (pct >= 50) return { points: 7, detail };
  if (pct >= 20) return { points: 4, detail };
  return { points: 2, detail };
}

function factorCap(row) {
  const n = firstNum(row.cap);
  if (n == null) return null;
  const detail = n + "% cap";
  if (n >= 10) return { points: 10, detail };
  if (n >= 8) return { points: 7, detail };
  if (n >= 6) return { points: 4, detail };
  return { points: 2, detail };
}

function factorPpl(row) {
  const price = row.price;
  const pads = firstNum(row.pads);
  if (price == null || price === "" || pads == null || pads <= 0) return null;
  const ppl = price / pads;
  const label = "$" + Math.round(ppl).toLocaleString("en-US") + "/pad";
  if (ppl <= 40000) return { points: 10, detail: label };
  if (ppl <= 60000) return { points: 7, detail: label };
  if (ppl <= 80000) return { points: 4, detail: label };
  return { points: 2, detail: label };
}

function isMhpScoreRow(row) {
  if (row.saved_group && row.saved_group !== "MHP") return false;
  return true;
}

function scoreInfo(row) {
  if (!isMhpScoreRow(row)) {
    const override = getScoreOverride(row.id);
    return {
      factors: [{ key: "mhp", label: "MHP score", weight: 0, points: null, detail: "This 1–10 score is designed for mobile home parks. Set your own rating for NNN / retail." }],
      used: 0,
      total: 0,
      computed: null,
      override,
      value: override != null ? override : null,
    };
  }
  const factors = [
    { key: "utilities", label: "City services", weight: SCORE_WEIGHTS.utilities, ...((factorUtilities(row) || { points: null, detail: "Not stated — skipped" })) },
    { key: "occupancy", label: "Occupancy", weight: SCORE_WEIGHTS.occupancy, ...((factorOccupancy(row) || { points: null, detail: "Not stated — skipped" })) },
    { key: "tohShare", label: "TOH share", weight: SCORE_WEIGHTS.tohShare, ...((factorTohShare(row) || { points: null, detail: "Need both TOH and POH — skipped" })) },
    { key: "pop3", label: "3-mi population", weight: SCORE_WEIGHTS.pop3, ...((factorPop3(row) || { points: null, detail: "Not stated — skipped" })) },
    { key: "cap", label: "Cap rate", weight: SCORE_WEIGHTS.cap, ...((factorCap(row) || { points: null, detail: "Not stated — skipped" })) },
    { key: "sf", label: "Seller financing", weight: SCORE_WEIGHTS.sf, ...((factorSf(row) || { points: null, detail: "Not stated — skipped" })) },
    { key: "ppl", label: "Price per pad", weight: SCORE_WEIGHTS.ppl, ...((factorPpl(row) || { points: null, detail: "Need price and pads — skipped" })) },
  ];
  // The spread above may overwrite weight if factor returns weight — it doesn't.
  const used = factors.filter(f => f.points != null);
  const tw = used.reduce((s, f) => s + f.weight, 0);
  let computed = null;
  if (tw) {
    const raw = used.reduce((s, f) => s + f.points * f.weight, 0) / tw;
    computed = Math.min(10, Math.max(1, Math.round(raw * 10) / 10));
  }
  const override = getScoreOverride(row.id);
  const flags = Array.isArray(row.score_flags) ? row.score_flags : [];
  return { factors, used: used.length, total: factors.length, computed, override, flags, value: override != null ? override : computed };
}

function scoreColor(v) {
  if (v == null) return "none";
  if (v >= 7.5) return "green";
  if (v >= 5) return "yellow";
  return "red";
}

function scoreTooltip(info) {
  const lines = ["Deal score 1–10 (available factors only; weights renormalized)."];
  (info.flags || []).forEach(f => lines.push("Note: " + f));
  info.factors.forEach(f => {
    const pts = f.points == null ? "skipped" : (f.points + "/10");
    lines.push(f.label + " (wt " + f.weight + "): " + pts + " — " + f.detail);
  });
  lines.push("Computed from " + info.used + " of " + info.total + " factors: " + (info.computed != null ? info.computed : "n/a"));
  if (info.override != null) lines.push("Your override: " + info.override);
  lines.push("Click the score to set or clear your own 1–10 rating.");
  return lines.join("\n");
}

function promptScore(row) {
  const info = scoreInfo(row);
  const current = info.override != null ? String(info.override) : "";
  const hint = info.computed != null ? `Computed score is ${info.computed}. Enter a number 1–10, or leave blank to use the computed score.` : "No computed score (too little data). Enter a number 1–10, or leave blank.";
  const raw = window.prompt(hint, current);
  if (raw == null) return;
  const trimmed = String(raw).trim();
  if (!trimmed) {
    setScoreOverride(row.id, null);
    render();
    return;
  }
  const n = parseFloat(trimmed);
  if (isNaN(n) || n < 1 || n > 10) {
    window.alert("Score must be a number from 1 to 10.");
    return;
  }
  setScoreOverride(row.id, Math.round(n * 10) / 10);
  render();
}

function parseListedOn(row) {
  const s = row && row.listed_on;
  if (!s) return null;
  const d = new Date(s);
  return isNaN(d.getTime()) ? null : d;
}
function daysOnMarket(row) {
  const _dOv = (typeof efOut === "function") ? efOut(row, "dom") : null;
  if (_dOv != null) return _dOv;
  const d = parseListedOn(row);
  if (!d) return null;
  const now = new Date();
  const start = new Date(d.getFullYear(), d.getMonth(), d.getDate());
  const today = new Date(now.getFullYear(), now.getMonth(), now.getDate());
  const days = Math.round((today - start) / 86400000);
  return days < 0 ? 0 : days;
}
function listedOnLabel(d) {
  return d.toLocaleDateString("en-US", { year: "numeric", month: "short", day: "numeric" });
}
function domTooltip(row) {
  const d = parseListedOn(row);
  const n = daysOnMarket(row);
  if (d == null || n == null) {
    return "Days on market unknown — no Crexi list date (activatedOn) in the data.";
  }
  const src = row.listed_on_source || "Crexi activatedOn";
  const unit = n === 1 ? "day" : "days";
  return n + " " + unit + " on market. Listed " + listedOnLabel(d) + " (" + src + "). Counted from that date to today.";
}
function domBadgeHTML(row) {
  const n = daysOnMarket(row);
  if (n == null) return "";
  return `<span class="dom-badge" title="${esc(domTooltip(row))}">${n} DOM</span>`;
}

function scoreBadgeHTML(row, extraClass) {
  const info = scoreInfo(row);
  const v = info.value;
  const color = scoreColor(v);
  const label = v == null ? "—" : (Number.isInteger(v) ? String(v) : v.toFixed(1));
  const ov = info.override != null ? " overridden" : "";
  return `<button type="button" class="score-badge score-${color}${ov} ${extraClass || ""}" data-score-edit="${row.id}" title="${esc(scoreTooltip(info))}" onclick="event.stopPropagation()">${esc(label)}</button>`;
}

function sortValue(row, key) {
  if (key === "status") return getStatus(row.id) || "";
  if (key === "chase") return getChase(row.id) || "";
  if (key === "missing") return (row.missing_fields || []).length;
  if (key === "broker") return (row.broker_name || row.brokerage || "").toLowerCase();
  if (key === "phone") return row.broker_phone || "";
  if (key === "email") return row.broker_email || "";
  if (key === "is_new") return row.is_new ? 1 : 0;
  if (key === "score") return scoreInfo(row).value;
  if (key === "toh" || key === "poh" || key === "rto") return typeof row[key] === "number" ? row[key] : null;
  if (key === "pads" || key === "cap" || key === "occupancy") return firstNum(row[key === "pads" ? "pads" : key === "cap" ? "cap" : "occupancy"]);
  if (key === "price" || key === "pop3") return row[key];
  if (key === "est_value") {
    const info = estValueInfo(row);
    return info.value;
  }
  if (key === "purchase_cap") {
    const info = estValueInfo(row);
    return info.purchaseCap;
  }
  if (key === "market_cap") {
    const info = estValueInfo(row);
    return info.cap;
  }
  if (key === "vs_ask") {
    const info = estValueInfo(row);
    return info.vsAsk;
  }
  if (key === "mynotes") return (getNotes(row) || "").toLowerCase();
  if (key === "local_mkt_rent") { const lm = localMarketRentInfo(row); return lm ? lm.rent : null; }
  if (key === "current_rent") { const cr = currentRentInfo(row); return cr ? cr.rent : null; }
  if (key === "rent_upside") { const up = rentUpsideInfo(row); return up ? up.pct : null; }
  if (key === "mkt_noi") return noiCompareInfo(row).mkt;
  if (key === "uw_noi") return noiCompareInfo(row).uwv;
  if (key === "uw_vs_mkt") return noiCompareInfo(row).variance;
  if (key === "noi") {
    const fromRow = parseMoneyish(row.noi);
    if (fromRow != null) return fromRow;
    const ev = estValueInfo(row);
    return ev && ev.noi != null ? ev.noi : null;
  }
  if (key === "ppl") {
    const price = row.price;
    const pads = firstNum(row.pads);
    if (price == null || price === "" || pads == null || pads <= 0) return null;
    return price / pads;
  }
  if (key === "acres") return firstNum(row.acres);
  if (key === "added") {
    const n = Number(row.id);
    return isNaN(n) ? null : n;
  }
  if (key === "dom") return daysOnMarket(row);
  const v = row[key];
  return v == null ? "" : String(v).toLowerCase();
}

function cmp(a, b, key, dir) {
  let va = sortValue(a, key), vb = sortValue(b, key);
  const aNull = va == null || va === "";
  const bNull = vb == null || vb === "";
  if (aNull && bNull) return 0;
  if (aNull) return 1;
  if (bNull) return -1;
  let c;
  if (typeof va === "number" && typeof vb === "number") c = va - vb;
  else c = String(va).localeCompare(String(vb), undefined, { numeric: true, sensitivity: "base" });
  return dir === "desc" ? -c : c;
}

function sortList(list) {
  const keys = sorts.length ? sorts : [{ key: "price", dir: "desc" }];
  return list.slice().sort((a, b) => {
    for (const s of keys) {
      const c = cmp(a, b, s.key, s.dir);
      if (c) return c;
    }
    return String(a.name).localeCompare(String(b.name));
  });
}

function onHeaderClick(key) {
  if (SKIP_SORT[key]) return;
  if (sortMode === "single") {
    if (sorts.length === 1 && sorts[0].key === key) {
      sorts[0].dir = sorts[0].dir === "asc" ? "desc" : "asc";
    } else {
      sorts = [{ key, dir: defaultDir(key) }];
    }
  } else {
    const i = sorts.findIndex(s => s.key === key);
    if (i >= 0) sorts[i].dir = sorts[i].dir === "asc" ? "desc" : "asc";
    else sorts.push({ key, dir: defaultDir(key) });
  }
  saveJSON(LS.sorts, sorts);
  render();
}

function defaultDir(key) {
  return (key === "price" || key === "cap" || key === "occupancy" || key === "pop3" || key === "is_new" || key === "score" || key === "toh" || key === "poh" || key === "rto" || key === "est_value" || key === "vs_ask" || key === "local_mkt_rent" || key === "current_rent" || key === "rent_upside" || key === "purchase_cap" || key === "market_cap" || key === "noi" || key === "mkt_noi" || key === "uw_noi" || key === "uw_vs_mkt" || key === "ppl" || key === "acres" || key === "added" || key === "dom") ? "desc" : "asc";
}
function clearSorts() { sorts = []; saveJSON(LS.sorts, sorts); render(); }
function setSortMode(mode) {
  sortMode = mode;
  saveJSON(LS.mode, mode);
  if (mode === "single" && sorts.length > 1) {
    sorts = [sorts[0]];
    saveJSON(LS.sorts, sorts);
  }
  render();
}

function headerIndicator(key) {
  const i = sorts.findIndex(s => s.key === key);
  if (i < 0) return "";
  const arrow = sorts[i].dir === "asc" ? "▲" : "▼";
  return `<span class="ind">${i + 1}${arrow}</span>`;
}

function statusSelect(id, kind) {
  if (kind === "chase") {
    const cur = getChase(id);
    const opts = CHASE_STATUS.map(s => `<option${s===cur?" selected":""}>${s}</option>`).join("");
    return `<select data-chase="${id}" onclick="event.stopPropagation()">${opts}</select>`;
  }
  const cur = getStatus(id);
  const opts = MAIN_STATUS.map(s => `<option value="${esc(s)}"${s===cur?" selected":""}>${s || "—"}</option>`).join("");
  return `<select data-status="${id}" onclick="event.stopPropagation()">${opts}</select>`;
}

function pills(row) {
  if (row.saved_group) {
    const g = GROUPS[row.group];
    let h = `<span class="pill saved">Saved</span>`;
    if (g) h += `<span class="pill ${g.pill}">${esc(row.saved_group)}</span>`;
    return h;
  }
  const g = GROUPS[row.group];
  let h = `<span class="pill ${row.is_new ? "new" : "seen"}">${row.is_new ? "New" : "Previously seen"}</span>`;
  if (g) h += `<span class="pill ${g.pill}">${esc(g.short)}</span>`;
  return h;
}

function cardPhoto(row) {
  const src = row.thumbnail || "";
  const ph = `<div class="card-ph">${esc(row.name)}</div>`;
  if (!src) return ph;
  return `<img class="card-img" src="${esc(src)}" alt="" loading="lazy" referrerpolicy="no-referrer">${ph}`;
}

function bcRow(k, v, title) {
  return `<div class="bc-r"${title ? ` title="${esc(title)}"` : ""}><span class="bc-k">${esc(k)}</span><span class="bc-v">${v}</span></div>`;
}
function bcDash(title) { return `<span class="bc-na"${title ? ` title="${esc(title)}"` : ""}>—</span>`; }

function blendedCardHTML(row) {
  return efWrapCard(row, blendedCardHTMLBase(row));
}
function blendedCardHTMLBase(row) {
  const miss = (row.missing_fields || []).map(esc).join(", ");
  const brokerBits = [];
  if (row.broker_name) brokerBits.push(esc(row.broker_name));
  if (row.brokerage) brokerBits.push(esc(row.brokerage));
  const contact = [];
  if (row.broker_phone) contact.push(esc(row.broker_phone));
  if (row.broker_email) contact.push(`<a href="mailto:${esc(row.broker_email)}" onclick="event.stopPropagation()">${esc(row.broker_email)}</a>`);
  const flagLines = (row.score_flags || []).map(f => `<div class="flag-line">${esc(f)}</div>`).join("");
  const isMhp = isMhpRow(row);
  const ev = estValueInfo(row);
  const key = listingKey(row);
  const ok = !ev.insufficient && ev.value != null;
  const resetBtn = ev.edited ? ` <button type="button" class="reset-est" data-est-reset="${esc(key)}" title="Reset to calculated value" onclick="event.stopPropagation()">Reset</button>` : "";

  // Headline KPI tiles
  const tile = (k, v, cls) => `<div class="bc-tile"><div class="bc-tk">${esc(k)}</div><div class="bc-tv ${cls || ""}">${v}</div></div>`;
  const askTile = tile("Ask", `<span class="ask-price">${row.price == null || row.price === "" ? `<span class="bc-na">Unpriced</span>` : esc(moneyCompact(row.price))}</span>${askCapSuffixHTML(row, false)}`);
  let estTile, vsTile;
  if (ok) {
    estTile = tile("Est. value", `${confDot(ev.confidence)}<button type="button" class="est-btn bc-edit${ev.edited ? " est-edited" : ""}" data-value-edit="${esc(key)}" title="${esc(ev.tooltip)}" onclick="event.stopPropagation()">${esc(moneyCompact(ev.value))}</button>${ev.edited ? ` <span class="edited-mark">edited</span>` : ""}${resetBtn}`);
    const vsCls = ev.edited ? "edited" : (ev.color || "");
    vsTile = tile("Value vs ask", `<span class="vs-ask ${vsCls}" title="${esc(ev.tooltip)}">${esc(vsAskLabel(ev))}</span>`);
  } else {
    estTile = tile("Est. value", bcDash(ev.tooltip));
    vsTile = tile("Value vs ask", bcDash(ev.tooltip));
  }
  const up = isMhp ? rentUpsideInfo(row) : null;
  const upTile = tile("Rent upside", up ? `<span class="rent-up ${up.color}" title="${esc(up.tooltip)}">${esc(upsideLabel(up.pct))}</span>` : bcDash(isMhp ? "Rent upside needs a stated current lot rent." : ""));

  // Spec column 1: valuation + rent & NOI
  let col1 = "";
  if (ok) {
    col1 += bcRow("Purchase cap", ev.purchaseCap == null ? bcDash() : `<span class="${ev.edited ? "est-edited" : ""}">${esc(pctLabel(ev.purchaseCap, 2))}</span>`, ev.tooltip);
    col1 += bcRow("Market Comps Cap Rate", ev.cap == null ? bcDash() : `<button type="button" class="est-cap-btn${ev.capOverride != null ? " est-edited" : ""}" data-cap-edit="${esc(key)}" title="${esc(ev.tooltip)}" onclick="event.stopPropagation()">${esc(pctLabel(ev.cap, 2))}</button>`, ev.tooltip);
  } else {
    col1 += bcRow("Purchase cap", bcDash(ev.tooltip));
    col1 += bcRow("Market Comps Cap Rate", bcDash(ev.tooltip));
  }
  if (isMhp) {
    const cr = currentRentInfo(row);
    const lm = localMarketRentInfo(row);
    const nc = noiCompareInfo(row);
    col1 += bcRow("Current rent", cr ? `<span title="${esc(cr.tooltip)}">${esc(money(Math.round(cr.rent)))}/mo</span>` : bcDash("Current lot rent is not stated in the listing."));
    col1 += bcRow("Avg local mkt rent", lm ? `<span title="${esc(lm.tooltip)}">${esc(money(lm.rent))}/mo</span>` : bcDash());
    col1 += bcRow("Marketed NOI", nc.mkt == null ? bcDash() : `<span title="${esc(nc.tooltip)}">${esc(money(Math.round(nc.mkt)))}</span>`);
    col1 += bcRow("UW NOI", nc.uwv == null ? bcDash() : `<span title="${esc(nc.tooltip)}">${esc(money(Math.round(nc.uwv)))}</span>`);
  } else {
    if (dash(row.cap) !== "n/a") col1 += bcRow("Cap", esc(dash(row.cap)));
    if (row.property_type || row.type) col1 += bcRow("Type", esc(row.property_type || row.type));
  }

  // Spec column 2: park facts
  const padsTxt = dash(row.pads);
  let col2 = bcRow("Pads", esc(padsTxt));
  if (isMhp) col2 += bcRow("TOH / POH / RTO", `${typeof row.toh === "number" ? row.toh : "—"} / ${typeof row.poh === "number" ? row.poh : "—"} / ${typeof row.rto === "number" ? row.rto : "—"}`);
  col2 += bcRow("Occupancy", esc(dash(row.occupancy)));
  col2 += bcRow("Utilities", esc(dash(row.utilities)));
  col2 += bcRow("3 / 5 / 10-mi pop", popTripleHTML(row, false));
  if (row.acres) col2 += bcRow("Acres", esc(row.acres));
  if (row.sf_terms) col2 += bcRow("Seller financing", esc(row.sf_terms));

  // Badge pills
  const chips = [];
  if (padsTxt !== "n/a") chips.push(`${esc(padsTxt)} pads`);
  if (isMhp && (typeof row.toh === "number" || typeof row.poh === "number" || typeof row.rto === "number")) chips.push(`TOH ${typeof row.toh === "number" ? row.toh : "—"} · POH ${typeof row.poh === "number" ? row.poh : "—"} · RTO ${typeof row.rto === "number" ? row.rto : "—"}`);
  if (dash(row.utilities) !== "n/a") chips.push(esc(row.utilities));
  if (row.pop3 != null || row.pop5 != null || row.pop10 != null) chips.push(`3/5/10-mi pop ${popTripleHTML(row, false)}`);
  const chipHTML = chips.length ? `<div class="bc-chips">${chips.map(c => `<span class="bc-chip">${c}</span>`).join("")}</div>` : "";

  const sf = String(row.sf_terms || "");
  const sfYes = row.sf === "A" && row.group !== "seller_financing";
  const dom = daysOnMarket(row);
  const deleted = isDeleted(row);
  const delBtn = deleted
    ? `<button type="button" class="icon-btn restore bc-del" data-restore="${esc(key)}" title="Restore listing" onclick="event.stopPropagation()">Restore</button>`
    : `<button type="button" class="icon-btn bc-del" data-delete="${esc(key)}" title="Delete listing" onclick="event.stopPropagation()" aria-label="Delete">×</button>`;
  const checked = selectedKeys.has(key) ? " checked" : "";
  const loc = `${esc(row.city)}, ${esc(row.state)}${row.address ? " · " + esc(row.address) : ""}`;

  return `<article class="card bc g-${row.group}${selectedId==row.id?" selected":""}${deleted?" deleted":""}" data-id="${row.id}">
    <div class="bc-head">
      ${scoreBadgeHTML(row, "bc-score")}
      <div class="bc-title">
        <h3><a href="${esc(row.url)}" target="_blank" rel="noopener" onclick="event.stopPropagation()">${esc(row.name)}</a></h3>
        <div class="meta">${loc}</div>
      </div>
      <div class="bc-badges">${pills(row)}${sfYes ? `<span class="pill sf bc-sf">Seller financing</span>` : ""}</div>
      ${dom == null ? "" : `<span class="bc-dom" title="${esc(domTooltip(row))}">${dom} days</span>`}
      ${delBtn}
    </div>
    <div class="bc-main">
      <div class="card-media bc-photo">${cardPhoto(row)}</div>
      <div class="bc-data">
        <div class="bc-tiles">${askTile}${estTile}${vsTile}${upTile}</div>
        <div class="bc-specs"><div class="bc-col">${col1}</div><div class="bc-col">${col2}</div></div>
        ${chipHTML}
      </div>
    </div>
    ${uwPanelHTML(row)}
    <div class="bc-foot">
      ${row.group === "missing_info" && miss ? `<div class="missing-line"><strong>Missing:</strong> ${miss}</div>` : ""}
      ${brokerBits.length || contact.length ? `<div class="broker"><strong>Broker:</strong> ${brokerBits.join(" — ") || "n/a"}${contact.length ? " · " + contact.join(" · ") : " · contact n/a on the public listing"}</div>` : (row.group==="missing_info" ? `<div class="broker"><strong>Broker:</strong> n/a on the public listing</div>` : "")}
      ${flagLines}
      <div class="bc-actions">
        <textarea class="my-notes" data-notes="${esc(key)}" rows="1" placeholder="Your notes…" onclick="event.stopPropagation()">${esc(getNotes(row))}</textarea>
        <label class="chk" onclick="event.stopPropagation()"><input type="checkbox" class="row-check" data-select="${esc(key)}"${checked}> Select</label>
        ${row.group==="missing_info" ? statusSelect(row.id,"chase") : statusSelect(row.id,"status")}
      </div>
    </div>
  </article>`;
}

function cardHTML(row) { return blendedCardHTML(row); }

function tableHTML(rows) {
  const cols = currentCols();
  const allSelected = rows.length && rows.every(r => selectedKeys.has(listingKey(r)));
  const head = cols.map(k => {
    const w = colWidths[k];
    const style = w ? ` style="width:${w}px"` : "";
    let label;
    if (k === "sel") {
      label = `<input type="checkbox" class="row-check" id="selectAll"${allSelected ? " checked" : ""} title="Select all visible">`;
    } else {
      label = `${esc(COLS[k].label)}${headerIndicator(k)}`;
    }
    return `<th data-key="${k}"${style}><span class="th-label">${label}</span><span class="col-resizer" data-resize="${k}"></span></th>`;
  }).join("");
  const body = rows.map(row => {
    const cells = cols.map(k => {
      const cls = (k === "sel") ? ' class="sel-cell"' : (k === "act" ? ' class="act-cell"' : "");
      return `<td${cls} data-col="${esc(k)}">${cellHTML(row, k)}</td>`;
    }).join("");
    const deleted = isDeleted(row) ? " deleted" : "";
    return `<tr class="tr g-${row.group}${selectedId==row.id?" selected":""}${deleted}" data-id="${row.id}">${cells}</tr>`;
  }).join("");
  return `<div class="table-wrap"><table class="grid"><thead><tr>${head}</tr></thead><tbody>${body}</tbody></table></div>`;
}

function cellHTML(row, k) {
  if (k === "status") return statusSelect(row.id, "status");
  if (k === "chase") return statusSelect(row.id, "chase");
  if (k === "name") return `<div class="name"><a href="${esc(row.url)}" target="_blank" rel="noopener" onclick="event.stopPropagation()">${esc(row.name)}</a></div>`;
  if (k === "price") return `<span class="p"><span class="ask-price">${money(row.price)}</span>${askCapSuffixHTML(row, true)}</span>`;
  if (k === "pop3") return popTripleHTML(row, true);
  if (k === "is_new") return row.is_new ? "New" : "Seen";
  if (k === "missing") return (row.missing_fields || []).length ? esc((row.missing_fields || []).join(", ")) : "—";
  if (k === "broker") return esc([row.broker_name, row.brokerage].filter(Boolean).join(" — ") || "n/a");
  if (k === "phone") return esc(row.broker_phone || "n/a");
  if (k === "email") return row.broker_email ? `<a href="mailto:${esc(row.broker_email)}" onclick="event.stopPropagation()">${esc(row.broker_email)}</a>` : "n/a";
  if (k === "pads") return esc(dash(row.pads));
  if (k === "toh" || k === "poh" || k === "rto") return esc(countFmt(row[k]));
  if (k === "score") return scoreBadgeHTML(row, "in-table");
  if (k === "dom") {
    const n = daysOnMarket(row);
    if (n == null) return `<span title="${esc(domTooltip(row))}">—</span>`;
    return `<span title="${esc(domTooltip(row))}">${n}</span>`;
  }
  if (k === "cap") return esc(dash(row.cap));
  if (k === "occupancy") return esc(dash(row.occupancy));
  if (k === "utilities") return esc(dash(row.utilities));
  if (k === "sf_terms") return esc(row.sf_terms || "n/a");
  if (k === "note") return esc(row.note || "");
  if (k === "city") return esc(row.city || "");
  if (k === "state") return esc(row.state || "");
  if (k === "type") return esc(row.property_type || row.type || "");
  if (k === "est_value") {
    const ev = estValueInfo(row);
    if (ev.insufficient) return `<span title="${esc(ev.tooltip)}">—</span>`;
    const reset = ev.edited ? ` <button type="button" class="reset-est" data-est-reset="${esc(listingKey(row))}" title="Reset to calculated value" onclick="event.stopPropagation()">Reset</button>` : "";
    const mark = ev.edited ? ` <span class="edited-mark">edited</span>` : "";
    return `<div class="est-cell${editedClass(ev)}">${confDot(ev.confidence)}<button type="button" class="est-btn" data-value-edit="${esc(listingKey(row))}" title="${esc(ev.tooltip)}" onclick="event.stopPropagation()">${esc(money(Math.round(ev.value)))}</button>${mark}${reset}</div>`;
  }
  if (k === "purchase_cap") {
    const ev = estValueInfo(row);
    if (ev.insufficient || ev.purchaseCap == null) return `<span title="${esc(ev.tooltip)}">—</span>`;
    return `<span class="${ev.edited ? "est-edited" : ""}" title="${esc("Purchase cap = adjusted NOI ÷ asking price. " + ev.tooltip)}">${esc(pctLabel(ev.purchaseCap, 2))}</span>`;
  }
  if (k === "market_cap") {
    const ev = estValueInfo(row);
    if (ev.insufficient || ev.cap == null) return `<span title="${esc(ev.tooltip)}">—</span>`;
    return `<button type="button" class="est-cap-btn${ev.capOverride != null ? " est-edited" : ""}" data-cap-edit="${esc(listingKey(row))}" title="${esc(ev.tooltip)}" onclick="event.stopPropagation()">${esc(pctLabel(ev.cap, 2))}</button>`;
  }
  if (k === "vs_ask") {
    const ev = estValueInfo(row);
    if (ev.insufficient || ev.vsAsk == null) return `<span title="${esc(ev.tooltip)}">—</span>`;
    const cls = ev.edited ? "vs-ask edited" : ("vs-ask " + (ev.color || ""));
    return `<span class="${cls}" title="${esc(ev.tooltip)}">${esc(vsAskLabel(ev))}</span>`;
  }
  if (k === "current_rent") {
    if (!isMhpRow(row)) return "—";
    const cr = currentRentInfo(row);
    if (!cr) return `<span title="Current lot rent is not stated in the listing.">—</span>`;
    return `<span class="lmr" title="${esc(cr.tooltip)}">${esc(money(Math.round(cr.rent)))}/mo</span>`;
  }
  if (k === "rent_upside") {
    if (!isMhpRow(row)) return "—";
    const up = rentUpsideInfo(row);
    if (!up) return `<span title="Rent upside needs a stated current lot rent.">—</span>`;
    return `<span class="rent-up ${up.color}" title="${esc(up.tooltip)}">${esc(upsideLabel(up.pct))}</span>`;
  }
  if (k === "local_mkt_rent") {
    const lm = localMarketRentInfo(row);
    if (!lm) return `<span title="Avg local market lot rent applies to mobile home parks only.">—</span>`;
    return `<span class="lmr" title="${esc(lm.tooltip)}">${esc(money(lm.rent))}/mo</span>`;
  }
  if (k === "mkt_noi") {
    const c = noiCompareInfo(row);
    return `<span title="${esc(c.tooltip)}">${c.mkt == null ? "—" : esc(money(Math.round(c.mkt)))}</span>`;
  }
  if (k === "uw_noi") {
    const c = noiCompareInfo(row);
    return `<span title="${esc(c.tooltip)}">${c.uwv == null ? "—" : esc(money(Math.round(c.uwv)))}</span>`;
  }
  if (k === "uw_vs_mkt") {
    const c = noiCompareInfo(row);
    if (c.variance == null) return `<span title="${esc(c.tooltip)}">—</span>`;
    return `<span class="noi-var ${c.color}" title="${esc(c.tooltip)}">${esc(varianceLabel(c.variance))}</span>`;
  }
  if (k === "mynotes") {
    return `<textarea class="my-notes" data-notes="${esc(listingKey(row))}" rows="2" placeholder="Your notes…" onclick="event.stopPropagation()">${esc(getNotes(row))}</textarea>`;
  }
  if (k === "sel") {
    const checked = selectedKeys.has(listingKey(row)) ? " checked" : "";
    return `<input type="checkbox" class="row-check" data-select="${esc(listingKey(row))}"${checked} onclick="event.stopPropagation()">`;
  }
  if (k === "act") {
    if (isDeleted(row)) {
      return `<button type="button" class="icon-btn restore" data-restore="${esc(listingKey(row))}" title="Restore listing" onclick="event.stopPropagation()">Restore</button>`;
    }
    return `<button type="button" class="icon-btn" data-delete="${esc(listingKey(row))}" title="Delete listing" onclick="event.stopPropagation()" aria-label="Delete">×</button>`;
  }
  return esc(row[k] ?? "");
}

function popupHTML(row) {
  const info = scoreInfo(row);
  const score = info.value == null ? "n/a" : info.value;
  const miss = (row.missing_fields || []).length ? `<div class="missing-line"><strong>Missing:</strong> ${esc(row.missing_fields.join(", "))}</div>` : "";
  return `<div class="popup">
    <div class="p">${money(row.price)}</div>
    <div class="n">${esc(row.name)}</div>
    <div class="meta">${esc(row.city)}, ${esc(row.state)}</div>
    <div class="facts"><span>${dash(row.pads)} pads</span><span>TOH ${countFmt(row.toh)}</span><span>POH ${countFmt(row.poh)}</span><span>RTO ${countFmt(row.rto)}</span><span>Score ${esc(score)}</span>${daysOnMarket(row)!=null?`<span>${daysOnMarket(row)} DOM</span>`:""}${estValueInfo(row).value!=null?`<span>Est. ${esc(money(Math.round(estValueInfo(row).value)))}</span>`:""}</div>
    ${miss}
    <div style="margin-top:6px"><a href="${esc(row.url)}" target="_blank" rel="noopener">Open on Crexi</a></div>
  </div>`;
}

function bindListEvents(root) {
  root.querySelectorAll("[data-id]").forEach(el => {
    el.addEventListener("click", ev => {
      if (ev.target.closest("a, button, select, textarea, input, label, .my-notes, .icon-btn")) return;
      selectListing(+el.dataset.id, true);
    });
  });
  root.querySelectorAll("select[data-status]").forEach(s => {
    s.addEventListener("change", () => { setStatus(+s.dataset.status, s.value); });
  });
  root.querySelectorAll("select[data-chase]").forEach(s => {
    s.addEventListener("change", () => { setChase(+s.dataset.chase, s.value); });
  });
  root.querySelectorAll("[data-score-edit]").forEach(btn => {
    btn.addEventListener("click", ev => {
      ev.stopPropagation();
      const row = findRow(btn.dataset.scoreEdit);
      if (row) promptScore(row);
    });
  });
  root.querySelectorAll("[data-cap-edit]").forEach(btn => {
    btn.addEventListener("click", ev => {
      ev.stopPropagation();
      const row = findRow(btn.dataset.capEdit);
      if (row) promptCap(row);
    });
  });
  root.querySelectorAll("[data-value-edit]").forEach(btn => {
    btn.addEventListener("click", ev => {
      ev.stopPropagation();
      const row = findRow(btn.dataset.valueEdit);
      if (row) promptValue(row);
    });
  });
  root.querySelectorAll("[data-est-reset]").forEach(btn => {
    btn.addEventListener("click", ev => {
      ev.stopPropagation();
      const row = findRow(btn.dataset.estReset);
      if (row) { clearEstOverrides(row); render(); }
    });
  });
  root.querySelectorAll("[data-delete]").forEach(btn => {
    btn.addEventListener("click", ev => {
      ev.stopPropagation();
      const row = findRow(btn.dataset.delete);
      if (row) deleteRows([row]);
    });
  });
  root.querySelectorAll("[data-restore]").forEach(btn => {
    btn.addEventListener("click", ev => {
      ev.stopPropagation();
      const row = findRow(btn.dataset.restore);
      if (row) restoreRows([row]);
    });
  });
  root.querySelectorAll("[data-select]").forEach(box => {
    box.addEventListener("click", ev => ev.stopPropagation());
    box.addEventListener("change", ev => {
      ev.stopPropagation();
      const key = box.dataset.select;
      if (box.checked) selectedKeys.add(key);
      else selectedKeys.delete(key);
      renderToolbarState();
    });
  });
  const selectAll = root.querySelector("#selectAll");
  if (selectAll) {
    selectAll.addEventListener("click", ev => ev.stopPropagation());
    selectAll.addEventListener("change", ev => {
      ev.stopPropagation();
      const rows = filtered();
      if (selectAll.checked) rows.forEach(r => selectedKeys.add(listingKey(r)));
      else rows.forEach(r => selectedKeys.delete(listingKey(r)));
      render();
    });
  }
  root.querySelectorAll("[data-notes]").forEach(ta => {
    ta.addEventListener("click", ev => ev.stopPropagation());
    ta.addEventListener("pointerdown", ev => ev.stopPropagation());
    ta.addEventListener("input", () => {
      const row = findRow(ta.dataset.notes);
      if (row) setNotes(row, ta.value);
    });
  });
  root.querySelectorAll(".card-img").forEach(img => {
    img.addEventListener("error", () => {
      img.style.display = "none";
      const media = img.closest(".card-media");
      if (media) media.classList.add("no-photo");
    });
    img.addEventListener("load", () => {
      const media = img.closest(".card-media");
      if (media) media.classList.add("has-photo");
    });
  });
  bindTableChrome(root);
}

function bindTableChrome(root) {
  const table = root.querySelector("table.grid");
  if (!table) return;
  table.querySelectorAll("th[data-key]").forEach(th => {
    const key = th.dataset.key;
    th.addEventListener("pointerdown", ev => {
      if (ev.target.closest(".col-resizer, input, button, textarea, a")) return;
      if (ev.button !== 0) return;
      ev.preventDefault();
      const startX = ev.clientX;
      let dragging = false;
      const ghostKeys = currentCols();
      const onMove = e => {
        if (!dragging && Math.abs(e.clientX - startX) > 6) {
          dragging = true;
          th.classList.add("dragging");
        }
        if (!dragging) return;
        const over = document.elementFromPoint(e.clientX, e.clientY);
        const target = over && over.closest("th[data-key]");
        table.querySelectorAll("th.drop-target").forEach(x => x.classList.remove("drop-target"));
        if (target && target !== th) target.classList.add("drop-target");
      };
      const onUp = e => {
        window.removeEventListener("pointermove", onMove);
        window.removeEventListener("pointerup", onUp);
        th.classList.remove("dragging");
        const target = table.querySelector("th.drop-target");
        table.querySelectorAll("th.drop-target").forEach(x => x.classList.remove("drop-target"));
        if (dragging && target && target.dataset.key && target.dataset.key !== key) {
          const cols = ghostKeys.slice();
          const from = cols.indexOf(key);
          const to = cols.indexOf(target.dataset.key);
          if (from >= 0 && to >= 0) {
            cols.splice(from, 1);
            cols.splice(to, 0, key);
            persistColOrder(cols);
            render();
          }
        } else if (!dragging) {
          onHeaderClick(key);
        }
      };
      window.addEventListener("pointermove", onMove);
      window.addEventListener("pointerup", onUp);
    });
  });
  table.querySelectorAll(".col-resizer").forEach(h => {
    h.addEventListener("pointerdown", ev => {
      ev.preventDefault();
      ev.stopPropagation();
      const th = h.closest("th");
      const key = th.dataset.key;
      const startX = ev.clientX;
      const startW = th.getBoundingClientRect().width;
      const onMove = e => {
        const w = Math.max(56, Math.round(startW + (e.clientX - startX)));
        th.style.width = w + "px";
        colWidths[key] = w;
      };
      const onUp = () => {
        window.removeEventListener("pointermove", onMove);
        window.removeEventListener("pointerup", onUp);
        saveJSON(LS.colWidths, colWidths);
      };
      window.addEventListener("pointermove", onMove);
      window.addEventListener("pointerup", onUp);
    });
  });
}

function csvEscape(v) {
  const s = v == null ? "" : String(v);
  if (/[",\r\n]/.test(s)) return '"' + s.replace(/"/g, '""') + '"';
  return s;
}

function exportCsv() {
  const rows = filtered();
  const cols = currentCols().filter(k => k !== "sel" && k !== "act");
  const headers = cols.map(k => COLS[k].label).concat(["URL"]);
  const lines = [headers.map(csvEscape).join(",")];
  rows.forEach(row => {
    const cells = cols.map(k => csvEscape(exportCell(row, k)));
    cells.push(csvEscape(row.url || ""));
    lines.push(cells.join(","));
  });
  const csv = "\uFEFF" + lines.join("\r\n") + "\r\n";
  const blob = new Blob([csv], { type: "text/csv;charset=utf-8" });
  const a = document.createElement("a");
  const stamp = (DATA.as_of || "").slice(0, 10) || new Date().toISOString().slice(0, 10);
  a.href = URL.createObjectURL(blob);
  a.download = "mhp-deal-tracker-" + stamp + ".csv";
  document.body.appendChild(a);
  a.click();
  setTimeout(() => { URL.revokeObjectURL(a.href); a.remove(); }, 500);
}

function exportCell(row, k) {
  if (k === "status") return getStatus(row.id) || "";
  if (k === "chase") return getChase(row.id);
  if (k === "name") return row.name || "";
  if (k === "price") return row.price == null || row.price === "" ? "" : row.price;
  if (k === "pop3") return row.pop3 == null && row.pop5 == null && row.pop10 == null ? "" : popTripleText(row);
  if (k === "is_new") return row.is_new ? "New" : "Seen";
  if (k === "missing") return (row.missing_fields || []).join("; ");
  if (k === "broker") return [row.broker_name, row.brokerage].filter(Boolean).join(" — ");
  if (k === "phone") return row.broker_phone || "";
  if (k === "email") return row.broker_email || "";
  if (k === "toh" || k === "poh" || k === "rto") return row[k] == null ? "" : row[k];
  if (k === "score") {
    const info = scoreInfo(row);
    return info.value == null ? "" : info.value;
  }
  if (k === "dom") {
    const n = daysOnMarket(row);
    return n == null ? "" : n;
  }
  if (k === "type") return row.property_type || row.type || "";
  if (k === "est_value") {
    const ev = estValueInfo(row);
    return ev.value == null ? "" : Math.round(ev.value);
  }
  if (k === "purchase_cap") {
    const ev = estValueInfo(row);
    return ev.purchaseCap == null ? "" : Math.round(ev.purchaseCap * 100) / 100;
  }
  if (k === "market_cap") {
    const ev = estValueInfo(row);
    return ev.cap == null ? "" : Math.round(ev.cap * 100) / 100;
  }
  if (k === "vs_ask") {
    const ev = estValueInfo(row);
    return ev.vsAsk == null ? "" : Math.round(ev.vsAsk * 10) / 10;
  }
  if (k === "local_mkt_rent") { const lm = localMarketRentInfo(row); return lm ? lm.rent : ""; }
  if (k === "current_rent") { const cr = currentRentInfo(row); return cr ? Math.round(cr.rent) : ""; }
  if (k === "rent_upside") { const up = rentUpsideInfo(row); return up ? Math.round(up.pct * 10) / 10 : ""; }
  if (k === "mkt_noi") { const v = noiCompareInfo(row).mkt; return v == null ? "" : Math.round(v); }
  if (k === "uw_noi") { const v = noiCompareInfo(row).uwv; return v == null ? "" : Math.round(v); }
  if (k === "uw_vs_mkt") { const v = noiCompareInfo(row).variance; return v == null ? "" : Math.round(v * 10) / 10; }
  if (k === "mynotes") return getNotes(row) || "";
  if (k === "sel" || k === "act") return "";
  if (k === "pads" || k === "cap" || k === "occupancy" || k === "utilities" || k === "sf_terms" || k === "note" || k === "city" || k === "state") {
    const v = row[k];
    return v == null ? "" : v;
  }
  return row[k] == null ? "" : row[k];
}

function renderList(rows) {
  const pane = document.getElementById("list");
  if (!rows.length) {
    pane.innerHTML = `<div class="empty">${showDeleted ? "No deleted listings in this view." : "No listings match these filters."}</div>`;
    return;
  }
  pane.innerHTML = view === "table" ? tableHTML(rows) : `<div class="cards">${rows.map(cardHTML).join("")}</div>`;
  bindListEvents(pane);
  if (view === "table") efDecorateTable(pane);
  efBind();
  if (view === "table") uwRenderSelected();
  uwBindAll(pane);
}

function pinIcon(color, selected) {
  const r = selected ? 9 : 7;
  const html = `<svg xmlns="http://www.w3.org/1998/svg" width="${r*2+8}" height="${r*2+8}" viewBox="0 0 ${r*2+8} ${r*2+8}">
    <circle cx="${r+4}" cy="${r+4}" r="${r+1}" fill="#fff"/>
    <circle cx="${r+4}" cy="${r+4}" r="${r}" fill="${color}" stroke="#fff" stroke-width="1.5"/>
  </svg>`;
  return L.divIcon({ className: "", html, iconSize: [r*2+8, r*2+8], iconAnchor: [r+4, r+4], popupAnchor: [0, -(r+2)] });
}

function updateMap(rows) {
  if (!map) return;
  if (markersLayer) markersLayer.clearLayers();
  markerById = {};
  const pts = [];
  rows.forEach(row => {
    if (row.lat == null || row.lng == null) return;
    const color = (GROUPS[row.group] || {}).color || "#666";
    const m = L.marker([row.lat, row.lng], { icon: pinIcon(color, row.id === selectedId), title: row.name });
    m.bindPopup(popupHTML(row), { maxWidth: 280 });
    m.on("click", () => selectListing(row.id, false));
    markersLayer.addLayer(m);
    markerById[row.id] = m;
    pts.push([row.lat, row.lng]);
  });
  const idKey = rows.map(r => r.id).slice().sort().join(",");
  const idsChanged = idKey !== lastMapIdKey;
  lastMapIdKey = idKey;
  if (pts.length && !selectedId && idsChanged) {
    map.fitBounds(L.latLngBounds(pts).pad(0.15));
  }
  if (selectedId && markerById[selectedId]) {
    markerById[selectedId].setIcon(pinIcon((GROUPS[(findRow(selectedId)||{}).group]||{}).color || "#666", true));
  }
}

function selectListing(id, fromList) {
  selectedId = id;
  document.querySelectorAll(".card, .tr").forEach(el => el.classList.toggle("selected", +el.dataset.id === id));
  const row = findRow(id);
  const m = markerById[id];
  if (row && m && row.lat != null && row.lng != null) {
    if (fromList) {
      map.setView([row.lat, row.lng], Math.max(map.getZoom(), 8), { animate: true });
      m.openPopup();
    }
    Object.entries(markerById).forEach(([k, mk]) => {
      const r = findRow(k);
      mk.setIcon(pinIcon((GROUPS[(r||{}).group]||{}).color || "#666", +k === id));
    });
  }
  if (typeof uwRenderSelected === "function") uwRenderSelected();
  const el = document.querySelector(`[data-id="${id}"]`);
  if (fromList === false && el) el.scrollIntoView({ block: "nearest", behavior: "smooth" });
}

function renderCounts() {
  const all = (DATA.listings || []).filter(x => !isDeleted(x));
  const n = g => all.filter(x => x.group === g).length;
  const setTxt = (id, val) => { const el = byId(id); if (el) el.textContent = val; };
  setTxt("n-all", n("seller_financing") + n("other_passes"));
  setTxt("n-sf", n("seller_financing"));
  setTxt("n-pass", n("other_passes"));
  setTxt("n-miss", n("missing_info"));
  const savedCount = (DATA.saved || []).filter(x => !isDeleted(x)).length;
  setTxt("n-saved", savedCount);
  const tabBase = filterCoreIgnoringPoh();
  setTxt("n-pohcity", tabBase.filter(isPohCityMatch).length);
  setTxt("n-pohparks", pohParksUniverse().filter(x => !isDeleted(x)).filter(isPohCityMatch).length);
  const hdr = byId("hdr-counts");
  if (hdr) {
    hdr.innerHTML =
      `<span><i class="dot" style="background:#12875A"></i>Seller financing ${n("seller_financing")}</span>` +
      `<span><i class="dot" style="background:#2B6CB0"></i>No seller financing ${n("other_passes")}</span>` +
      `<span><i class="dot" style="background:#C05621"></i>Missing info ${n("missing_info")}</span>` +
      `<span><i class="dot" style="background:#6B4C9A"></i>Crexi saved ${savedCount}</span>`;
  }
}

/* Draggable divider between the deals list and the map. Map width is stored as a
   percentage of the split (15–70%), shared with the toolbar Width slider and
   persisted in localStorage. Double-click resets to the 48% default. */
const DEFAULT_MAP_WIDTH = 48;
function bindSplitHandle() {
  const handle = document.getElementById("splitHandle");
  const split = document.getElementById("split");
  if (!handle || !split || handle.dataset.bound) return;
  handle.dataset.bound = "1";
  let dragging = false;
  const setFromX = clientX => {
    const r = split.getBoundingClientRect();
    if (!r.width) return;
    mapWidth = clampMapWidth(((r.right - clientX) / r.width) * 100);
    applyMapWidth();
  };
  handle.addEventListener("pointerdown", e => {
    if (e.button !== 0) return;
    dragging = true;
    handle.classList.add("dragging");
    document.body.classList.add("split-dragging");
    try { handle.setPointerCapture(e.pointerId); } catch (err) {}
    e.preventDefault();
  });
  handle.addEventListener("pointermove", e => { if (dragging) setFromX(e.clientX); });
  const end = e => {
    if (!dragging) return;
    dragging = false;
    handle.classList.remove("dragging");
    document.body.classList.remove("split-dragging");
    saveJSON(LS.mapWidth, mapWidth);
    applyMapWidth();
  };
  handle.addEventListener("pointerup", end);
  handle.addEventListener("pointercancel", end);
  handle.addEventListener("dblclick", () => {
    mapWidth = DEFAULT_MAP_WIDTH;
    saveJSON(LS.mapWidth, mapWidth);
    applyMapWidth();
  });
  handle.addEventListener("keydown", e => {
    if (e.key !== "ArrowLeft" && e.key !== "ArrowRight") return;
    e.preventDefault();
    mapWidth = clampMapWidth(mapWidth + (e.key === "ArrowLeft" ? 2 : -2));
    saveJSON(LS.mapWidth, mapWidth);
    applyMapWidth();
  });
}

function clampMapWidth(n) {
  const v = Number(n);
  if (isNaN(v)) return 48;
  return Math.max(15, Math.min(70, Math.round(v)));
}
function applyMapWidth() {
  const split = document.getElementById("split") || document.querySelector(".split");
  if (split) split.style.setProperty("--map-width", mapWidth + "%");
  const slider = document.getElementById("mapWidth");
  if (slider && String(slider.value) !== String(mapWidth)) slider.value = String(mapWidth);
  if (showMap && map && typeof map.invalidateSize === "function") {
    setTimeout(() => { try { map.invalidateSize(); } catch (e) {} }, 40);
  }
}
function applyMapVisibility() {
  document.body.classList.toggle("map-off", !showMap);
  document.body.classList.remove("map-hidden");
  const btn = byId("mapToggle");
  if (btn) {
    btn.textContent = showMap ? "Map: On" : "Map: Off";
    btn.setAttribute("aria-pressed", showMap ? "true" : "false");
    btn.classList.toggle("active", showMap);
  }
  const widthWrap = byId("mapWidthWrap");
  if (widthWrap) widthWrap.hidden = !showMap;
  const onlyWrap = byId("onlyOnMapWrap");
  if (onlyWrap) onlyWrap.hidden = !showMap;
  const onlyBox = byId("onlyOnMap");
  if (onlyBox && onlyBox.checked !== !!onlyOnMap) onlyBox.checked = !!onlyOnMap;
  if (showMap) applyMapWidth();
}

function visibleSorts() {
  return sorts.length ? sorts.slice() : [{ key: "price", dir: "desc", implicit: true }];
}
function materializeSorts() {
  if (!sorts.length) sorts = [{ key: "price", dir: "desc" }];
}
function sortOptionsHTML(selected, used) {
  return SORT_FIELDS.filter(k => COLS[k] && COLS[k].label).map(k => {
    const disabled = k !== selected && used[k] ? " disabled" : "";
    const sel = k === selected ? " selected" : "";
    return `<option value="${esc(k)}"${sel}${disabled}>${esc(COLS[k].label)}</option>`;
  }).join("");
}
function renderSortBar() {
  const bar = document.getElementById("sortBar");
  if (!bar) return;
  const list = visibleSorts();
  const used = {};
  list.forEach(s => { used[s.key] = true; });
  const chips = list.map((s, i) => {
    const num = sortMode === "multi" ? `<span class="sort-num">${i + 1}.</span>` : "";
    const arrow = s.dir === "asc" ? "↑" : "↓";
    const dirTitle = s.dir === "asc" ? "Ascending — click for descending" : "Descending — click for ascending";
    const remove = (sortMode === "multi" && sorts.length) ? `<button type="button" class="sort-remove" data-sort-remove="${i}" title="Remove this sort" aria-label="Remove sort">×</button>` : "";
    return `<div class="sort-chip">${num}<select data-sort-index="${i}" aria-label="Sort field">${sortOptionsHTML(s.key, used)}</select><button type="button" class="sort-dir" data-sort-dir="${i}" title="${esc(dirTitle)}" aria-label="Sort direction">${arrow}</button>${remove}</div>`;
  }).join("");
  const add = sortMode === "multi"
    ? `<button type="button" class="sort-add" id="addSort">+ Add sort</button>`
    : "";
  bar.innerHTML = `<span class="sort-label">Sort</span>${chips}${add}`;
}
function setSortAt(index, key) {
  materializeSorts();
  if (sortMode === "single") {
    sorts = [{ key, dir: sorts[0] && sorts[0].key === key ? sorts[0].dir : defaultDir(key) }];
  } else {
    if (index < 0 || index >= sorts.length) return;
    const used = new Set(sorts.map(s => s.key));
    used.delete(sorts[index].key);
    if (used.has(key)) return;
    sorts[index] = { key, dir: defaultDir(key) };
  }
  saveJSON(LS.sorts, sorts);
  render();
}
function toggleSortDir(index) {
  materializeSorts();
  if (index < 0 || index >= sorts.length) return;
  sorts[index].dir = sorts[index].dir === "asc" ? "desc" : "asc";
  saveJSON(LS.sorts, sorts);
  render();
}
function removeSortAt(index) {
  materializeSorts();
  if (index < 0 || index >= sorts.length) return;
  sorts.splice(index, 1);
  saveJSON(LS.sorts, sorts);
  render();
}
function addSort() {
  materializeSorts();
  const used = new Set(sorts.map(s => s.key));
  const next = SORT_FIELDS.find(k => COLS[k] && COLS[k].label && !used.has(k));
  if (!next) return;
  sorts.push({ key: next, dir: defaultDir(next) });
  saveJSON(LS.sorts, sorts);
  render();
}

function applyCardSize() {
  document.body.classList.remove("card-s", "card-m", "card-l", "map-hidden");
  document.body.classList.add("card-" + (cardSize === "s" || cardSize === "l" ? cardSize : "m"));
  const sizeWrap = document.getElementById("cardSizeWrap");
  if (sizeWrap) sizeWrap.hidden = view !== "cards";
  document.querySelectorAll("[data-card-size]").forEach(b => {
    b.classList.toggle("active", b.dataset.cardSize === cardSize);
  });
}

function renderToolbarState() {
  document.querySelectorAll(".tab[data-tab]").forEach(t => t.classList.toggle("active", t.dataset.tab === tab));
  const pohBtn = byId("pohCityBtn");
  if (pohBtn) {
    const on = tab === "poh_parks" || pohCityOnly;
    pohBtn.classList.toggle("active", on);
    pohBtn.setAttribute("aria-pressed", on ? "true" : "false");
  }
  const viewCards = byId("viewCards"); if (viewCards) viewCards.classList.toggle("active", view === "cards");
  const viewTable = byId("viewTable"); if (viewTable) viewTable.classList.toggle("active", view === "table");
  const modeMulti = byId("modeMulti"); if (modeMulti) modeMulti.classList.toggle("active", sortMode === "multi");
  const modeSingle = byId("modeSingle"); if (modeSingle) modeSingle.classList.toggle("active", sortMode === "single");
  const sortState = byId("sortState");
  if (sortState) {
    const label = sorts.length
      ? sorts.map((s, i) => (i + 1) + ". " + ((COLS[s.key] && COLS[s.key].label) || s.key) + (s.dir === "asc" ? " ↑" : " ↓")).join(" · ")
      : "Default: price (high to low)";
    sortState.textContent = (sortMode === "multi" ? "Multi-sort: " : "Single sort: ") + label;
  }
  const wrap = document.getElementById("savedGroupWrap");
  if (wrap) wrap.hidden = tab !== "crexi_saved";
  const nDel = deletedInUniverse().length;
  const showDel = document.getElementById("showDeleted");
  if (showDel) {
    showDel.textContent = (showDeleted ? "Hide deleted" : "Show deleted") + " (" + nDel + ")";
    showDel.classList.toggle("active", showDeleted);
    showDel.hidden = nDel === 0 && !showDeleted;
  }
  const delSel = document.getElementById("deleteSelected");
  if (delSel) {
    const nSel = selectedKeys.size;
    delSel.textContent = nSel ? ("Delete selected (" + nSel + ")") : "Delete selected";
    delSel.hidden = showDeleted;
  }
  applyCardSize();
  applyMapVisibility();
  renderSortBar();
}

function render() {
  renderToolbarState();
  const core = filterCore();
  const rows = applyMapViewportFilter(core);
  const shown = byId("shown");
  if (shown) {
    shown.textContent = (onlyOnMap && showMap)
      ? `${rows.length} shown on map`
      : `${rows.length} shown`;
  }
  renderList(rows);
  updateMap(core);
}

/* Rows of the current tab after the other filters (search, state, price, deleted)
   but before the POH + City services toggle, so the toggle's count is stable. */
function filterCoreIgnoringPoh() {
  const keep = pohCityOnly;
  pohCityOnly = false;
  try { return filterCore(); } finally { pohCityOnly = keep; }
}

function fillStates() {
  const sel = document.getElementById("state");
  const prev = sel.value;
  sel.innerHTML = `<option value="">All states</option>`;
  const states = [...new Set(activeUniverse().map(x => x.state).filter(Boolean))].sort();
  states.forEach(s => {
    const o = document.createElement("option");
    o.value = s; o.textContent = s; sel.appendChild(o);
  });
  if (states.includes(prev)) sel.value = prev;
}

function initMap() {
  map = L.map("map", { scrollWheelZoom: true, zoomControl: true });
  L.tileLayer("https://tile.openstreetmap.org/{z}/{x}/{y}.png", {
    attribution: "&copy; OpenStreetMap contributors",
    maxZoom: 19,
  }).addTo(map);
  map.setView([39.5, -98.35], 4);
  markersLayer = L.layerGroup().addTo(map);
  map.on("moveend zoomend", () => {
    if (!onlyOnMap || !showMap) return;
    const core = filterCore();
    const rows = applyMapViewportFilter(core);
    const shown = byId("shown");
    if (shown) shown.textContent = `${rows.length} shown on map`;
    renderList(rows);
  });
}

function bindChrome() {
  document.querySelectorAll(".tab[data-tab]").forEach(t => t.addEventListener("click", () => {
    tab = t.dataset.tab; saveJSON(LS.tab, tab); selectedId = null; fillStates(); render();
  }));
  const pohBtnEl = byId("pohCityBtn");
  if (pohBtnEl) pohBtnEl.addEventListener("click", () => {
    pohCityOnly = !pohCityOnly;
    saveJSON(LS.pohCity, pohCityOnly);
    render();
    renderCounts();
  });
  ["q","state","pmin","pmax","onlyNew","savedGroup"].forEach(id => {
    const el = document.getElementById(id);
    if (!el) return;
    el.addEventListener("input", render);
    el.addEventListener("change", render);
  });
  document.getElementById("viewCards").addEventListener("click", () => { view = "cards"; saveJSON(LS.view, view); render(); });
  document.getElementById("viewTable").addEventListener("click", () => { view = "table"; saveJSON(LS.view, view); render(); });
  document.getElementById("modeMulti").addEventListener("click", () => setSortMode("multi"));
  document.getElementById("modeSingle").addEventListener("click", () => setSortMode("single"));
  document.getElementById("clearSorts").addEventListener("click", clearSorts);
  const exp = document.getElementById("exportCsv");
  if (exp) exp.addEventListener("click", exportCsv);
  document.querySelectorAll("[data-card-size]").forEach(b => {
    b.addEventListener("click", () => {
      cardSize = b.dataset.cardSize;
      saveJSON(LS.cardSize, cardSize);
      applyCardSize();
    });
  });
  const sortBar = document.getElementById("sortBar");
  if (sortBar) {
    sortBar.addEventListener("change", ev => {
      const sel = ev.target.closest("select[data-sort-index]");
      if (!sel) return;
      setSortAt(+sel.dataset.sortIndex, sel.value);
    });
    sortBar.addEventListener("click", ev => {
      const dir = ev.target.closest("[data-sort-dir]");
      if (dir) { toggleSortDir(+dir.dataset.sortDir); return; }
      const rm = ev.target.closest("[data-sort-remove]");
      if (rm) { removeSortAt(+rm.dataset.sortRemove); return; }
      if (ev.target.closest("#addSort")) addSort();
    });
  }
  bindSplitHandle();
  const mapSlider = document.getElementById("mapWidth");
  if (mapSlider) {
    mapSlider.addEventListener("input", () => {
      mapWidth = clampMapWidth(mapSlider.value);
      applyMapWidth();
    });
    mapSlider.addEventListener("change", () => {
      mapWidth = clampMapWidth(mapSlider.value);
      saveJSON(LS.mapWidth, mapWidth);
      applyMapWidth();
    });
  }
  const mapToggle = byId("mapToggle");
  if (mapToggle) {
    mapToggle.addEventListener("click", () => {
      showMap = !showMap;
      saveJSON(LS.showMap, showMap);
      lastMapIdKey = "";
      applyMapVisibility();
      render();
    });
  }
  const onlyBox = byId("onlyOnMap");
  if (onlyBox) {
    onlyBox.addEventListener("change", () => {
      onlyOnMap = !!onlyBox.checked;
      saveJSON(LS.onlyOnMap, onlyOnMap);
      render();
    });
  }
  const showDel = document.getElementById("showDeleted");
  if (showDel) {
    showDel.addEventListener("click", () => {
      showDeleted = !showDeleted;
      saveJSON(LS.showDeleted, showDeleted);
      render();
    });
  }
  const delSel = document.getElementById("deleteSelected");
  if (delSel) {
    delSel.addEventListener("click", () => {
      const rows = (showDeleted ? [] : activeUniverse()).filter(r => selectedKeys.has(listingKey(r)) && !isDeleted(r));
      if (!rows.length) {
        window.alert("Select one or more listings first.");
        return;
      }
      deleteRows(rows);
    });
  }
  const expNotes = document.getElementById("exportNotes");
  if (expNotes) expNotes.addEventListener("click", exportNotesJson);
  const impNotes = document.getElementById("importNotes");
  const impFile = document.getElementById("importNotesFile");
  if (impNotes && impFile) {
    impNotes.addEventListener("click", () => impFile.click());
    impFile.addEventListener("change", () => {
      const file = impFile.files && impFile.files[0];
      if (file) importNotesJson(file);
      impFile.value = "";
    });
  }
}

function exportNotesJson() {
  const payload = {
    version: 1,
    exported_at: new Date().toISOString(),
    notes: notesMap(),
    deleted: deletedState().keys,
    capOverrides: capOverrideMap(),
    valueOverrides: valueOverrideMap(),
    scoreOverrides: scoreOverrideMap(),
    fieldEdits: efAll(),
  };
  const blob = new Blob([JSON.stringify(payload, null, 2)], { type: "application/json" });
  const a = document.createElement("a");
  a.href = URL.createObjectURL(blob);
  a.download = "mhp-deal-tracker-notes.json";
  document.body.appendChild(a);
  a.click();
  setTimeout(() => { URL.revokeObjectURL(a.href); a.remove(); }, 500);
}
function importNotesJson(file) {
  const reader = new FileReader();
  reader.onload = () => {
    try {
      const data = JSON.parse(reader.result);
      if (!data || typeof data !== "object") throw new Error("Not a JSON object");
      const notes = (data.notes && typeof data.notes === "object") ? data.notes : data;
      if (notes && typeof notes === "object" && !Array.isArray(notes)) {
        const m = notesMap();
        Object.keys(notes).forEach(k => {
          if (k === "version" || k === "exported_at" || k === "deleted" || k === "capOverrides" || k === "valueOverrides" || k === "scoreOverrides") return;
          const v = notes[k];
          if (v == null || v === "") delete m[k];
          else if (typeof v === "string" || typeof v === "number") m[k] = String(v);
        });
        saveJSON(LS.notes, m);
      }
      if (data.fieldEdits && typeof data.fieldEdits === "object" && !Array.isArray(data.fieldEdits)) {
        const m = efAll();
        Object.keys(data.fieldEdits).forEach(k => {
          const v = data.fieldEdits[k];
          if (v && typeof v === "object") m[k] = Object.assign({}, m[k] || {}, v);
        });
        saveJSON(EF_KEY, m);
        efApplyAll();
      }
      if (data.deleted) {
        const d = deletedKeySet();
        const incoming = Array.isArray(data.deleted) ? data.deleted : (data.deleted.keys || []);
        incoming.forEach(k => { if (k != null && k !== "") d.add(String(k)); });
        persistDeleted(d);
      }
      if (data.capOverrides && typeof data.capOverrides === "object") {
        const m = capOverrideMap();
        Object.keys(data.capOverrides).forEach(k => {
          const v = Number(data.capOverrides[k]);
          if (!isNaN(v) && v > 0) m[k] = v;
        });
        saveJSON(LS.cap, m);
      }
      if (data.valueOverrides && typeof data.valueOverrides === "object") {
        const m = valueOverrideMap();
        Object.keys(data.valueOverrides).forEach(k => {
          const v = Number(data.valueOverrides[k]);
          if (!isNaN(v) && v > 0) m[k] = v;
        });
        saveJSON(LS.value, m);
      }
      if (data.scoreOverrides && typeof data.scoreOverrides === "object") {
        const m = scoreOverrideMap();
        Object.keys(data.scoreOverrides).forEach(k => {
          const v = Number(data.scoreOverrides[k]);
          if (!isNaN(v)) m[k] = v;
        });
        saveJSON(LS.score, m);
      }
      render();
      renderCounts();
    } catch (err) {
      window.alert("Could not import notes: " + err.message);
    }
  };
  reader.readAsText(file);
}

function main() {
  sorts = loadJSON(LS.sorts, []);
  sortMode = loadJSON(LS.mode, "multi") || "multi";
  view = loadJSON(LS.view, "cards") || "cards";
  tab = loadJSON(LS.tab, "all_qualified") || "all_qualified";
  colOrder = loadJSON(LS.colOrder, { main: null, miss: null, saved: null }) || { main: null, miss: null, saved: null };
  colWidths = loadJSON(LS.colWidths, {}) || {};
  try { localStorage.removeItem("mhpDealTracker.showMap.v1"); } catch (e) {}
  const savedSize = loadJSON(LS.cardSize, "m");
  cardSize = (savedSize === "s" || savedSize === "l") ? savedSize : "m";
  mapWidth = clampMapWidth(loadJSON(LS.mapWidth, 48));
  showMap = loadJSON(LS.showMap, true) !== false;
  onlyOnMap = loadJSON(LS.onlyOnMap, false) === true;
  showDeleted = loadJSON(LS.showDeleted, false) === true;
  pohCityOnly = loadJSON(LS.pohCity, false) === true;
  if (!["all_qualified","seller_financing","other_passes","missing_info","crexi_saved","poh_parks"].includes(tab)) tab = "all_qualified";
  return Promise.all([
    fetch(DATA_URL).then(res => {
      if (!res.ok) throw new Error(res.status + " " + res.statusText);
      return res.json();
    }),
    fetch(SAVED_URL).then(res => res.ok ? res.json() : { listings: [] }).catch(() => ({ listings: [] })),
    fetch(EST_URL).then(res => res.ok ? res.json() : {}).catch(() => ({})),
    fetch(POH_POOL_URL).then(res => res.ok ? res.json() : { listings: [] }).catch(() => ({ listings: [] })),
    fetch("data/pop_radii.json").then(res => res.ok ? res.json() : { parks: {} }).catch(() => ({ parks: {} })),
  ]).then(([data, saved, est, pohPool, popRadii]) => {
      DATA = data;
      DATA.saved = saved.listings || saved.saved || [];
      DATA.pohPool = (pohPool && pohPool.listings) || [];
      if (est && typeof est === "object") EST = Object.assign(EST, est);
      _lmrPool = null; _lmrCache = {};
      enrichFromSaved();
      attachPopRadii(popRadii);
      efInitOriginals();
      efApplyAll();
      const asof = byId("asof"); if (asof) asof.textContent = "As of " + (DATA.as_of_label || DATA.as_of || "");
      fillStates();
      renderCounts();
      initMap();
      bindChrome();
      render();
      setTimeout(() => map.invalidateSize(), 100);
    });
}

main().catch(err => {
  const pane = byId("list");
  if (pane) pane.innerHTML = `<div class="empty">Could not load listings.json. ${esc(err.message)}</div>`;
  console.error(err);
});

/* ---------- Underwriting: rent increases + year-by-year projection (per deal, saved in this browser) ---------- */
const UW_YEARS = 10;
const UW_COLS = [
  { k: "year", label: "Year" },
  { k: "rent", label: "Lot Rent / mo" },
  { k: "gpr", label: "GPR at Market" },
  { k: "ltl", label: "Loss to Lease" },
  { k: "inp", label: "In-Place Lot Rent" },
  { k: "gross", label: "Gross Income" },
  { k: "noi", label: "NOI" },
  { k: "value", label: "Value" },
  { k: "ds", label: "Debt Service" },
  { k: "cf", label: "Cash Flow" },
  { k: "coc", label: "Cash-on-Cash" },
  { k: "yld", label: "Yield on Investment" },
  { k: "ipcap", label: "In-Place Cap Rate" },
  { k: "ccum", label: "Cumulative CF % of Cash Invested" },
  { k: "prin", label: "Principal Paydown" },
  { k: "troi", label: "Total ROI (CF + Principal)" },
  { k: "ctroi", label: "Cumulative Total ROI" },
];
const UW_KEY = "mhpDealTracker.uw.v1";
const UW_ORDER_KEY = "mhpDealTracker.uwColOrder.v1";
const UW_WIDTH_KEY = "mhpDealTracker.uwColWidths.v1";
const uwOpen = new Set();

function uwNum(v) { if (v == null) return null; const s = String(v).replace(/[$,%\s]/g, ""); if (s === "" || s === "-") return null; const x = Number(s); return isFinite(x) ? x : null; }
function uwAll() { return loadJSON(UW_KEY, {}) || {}; }
function uwSaved(key) { return uwAll()[key] || {}; }
function uwSaveField(key, f, v) { const all = uwAll(); const o = all[key] || {}; if (v === "" || v == null) delete o[f]; else o[f] = v; if (Object.keys(o).length) all[key] = o; else delete all[key]; saveJSON(UW_KEY, all); }

function uwDefaults(row) {
  const facts = listingFacts(row);
  const lt = facts.ltl || null;
  const uw = underwrittenNoi(row);
  const cr = currentRentInfo(row);
  const lr = lotRentInfo(row);
  const lm = localMarketRentInfo(row);
  let rent = null;
  if (lt && lt.inplace > 0) rent = Number(lt.inplace);
  else if (cr && cr.rent > 0) rent = cr.rent;
  else if (lr && lr.rent > 0) rent = lr.rent;
  let market = null;
  if (lt && lt.market > 0) market = Number(lt.market);
  else if (lm && lm.rent > 0) market = lm.rent;
  const occ = occupiedPadsInfo(row);
  const pads = numericPadsField(row);
  const tohRow = typeof row.toh === "number" ? row.toh : (typeof facts.toh === "number" ? facts.toh : null);
  const poh = typeof facts.poh === "number" ? facts.poh : (typeof row.poh === "number" ? row.poh : 0);
  let toh = null;
  if (lt && lt.toh > 0) toh = lt.toh;
  else if (tohRow != null && poh > 0 && occ && occ.n > 0) toh = Math.max(0, occ.n - poh);
  else if (tohRow != null) toh = tohRow;
  else if (occ && occ.n > 0) toh = occ.n;
  else if (pads && pads.n > 0) toh = pads.n;
  let gross = uw && uw.gross != null ? uw.gross : null;
  // If the underwritten gross is net of vacancy/credit loss (e.g. Adel EGI), rent increases carry the same loss factor.
  let incUnits = (toh || 0) + (lt ? poh || 0 : 0);
  if (!lt && occ && occ.n > 0) incUnits = occ.n;
  let vf = 1;
  if (gross > 0 && rent > 0 && incUnits > 0) { const full = incUnits * rent * 12; if (full > 0 && gross < full) vf = gross / full; }
  if (lt && lt.gross > 0 && gross > 0 && gross < lt.gross) vf = gross / lt.gross;
  if (gross == null && occ && rent) gross = occ.n * rent * 12;
  const ev = estValueInfo(row);
  const ask = (row.price == null || row.price === "") ? null : Number(row.price);
  return { row, lt, uw, rent, market, toh, poh: poh || 0, gross, vf, incUnits, noi1: uw ? uw.noi : null, cap: ev && !ev.insufficient ? ev.cap : null, ask };
}

function uwSettings(key, d) {
  const s = uwSaved(key);
  const adel = !!d.lt;
  const pick = (f, dflt) => s[f] != null ? uwNum(s[f]) : dflt;
  const p1 = pick("p1", adel ? 25 : 0);
  const p1m = s.p1m === "pct" ? "pct" : "usd";
  const yrs = s.yrs != null ? uwNum(s.yrs) : null;
  const gm = s.gm === "usd" ? "usd" : "pct";
  const g = s.g != null ? uwNum(s.g) : null;
  const mr = s.mr != null ? uwNum(s.mr) : null;
  const price = pick("price", adel ? 800000 : d.ask);
  const dp = pick("dp", adel ? 30 : 100);
  const rate = pick("rate", adel ? 6 : 0) || 0;
  const term = pick("term", adel ? 5 : 0) || 0;
  const ltype = s.ltype === "am" ? "am" : "io";
  const am = pick("am", 25) || 0;
  const ron = s.ron != null ? s.ron === "1" : adel;
  const rrate = pick("rrate", adel ? 7.25 : 0) || 0;
  const ram = pick("ram", 25) || 0;
  // RTO: count defaults to the listing's rto, else the POH count the loss-to-lease build-up treats as rent-to-own.
  const rtoD = uwRtoDefaults(d);
  const rtoN = pick("rtoN", rtoD.n);
  const rtoP = pick("rtoP", rtoD.pay);
  const rtoY = s.rtoY != null ? uwNum(s.rtoY) : null;
  return { rtoN, rtoP, rtoY, rtoD, p1: p1 == null ? 0 : p1, p1m, yrs, gm, g, mr, price, dp: dp == null ? 100 : dp, rate, term, ltype, am, ron, rrate, ram, raw: s };
}

const UW_RTO_PAY = 700; // $/mo per RTO home, the existing Adel RTO assumption ($700/mo including lot)
function uwRtoDefaults(d) {
  const row = d.row || {};
  const fx = listingFacts(row);
  let n = null;
  if (typeof row.rto === "number") n = row.rto;
  else if (d.lt && typeof d.lt.poh === "number") n = d.lt.poh;
  // Existing RTO income already inside the base gross (only the loss-to-lease build-up books RTO income).
  let incN = 0, incPay = UW_RTO_PAY;
  if (d.lt && d.lt.poh > 0 && d.lt.poh_income > 0) { incN = d.lt.poh; incPay = d.lt.poh_income / d.lt.poh / 12; }
  return { n, pay: Math.round(incPay * 100) / 100, incN, incPay, factsRto: fx.rto };
}

function uwRentPath(d, c) {
  const rents = [];
  let r = d.rent;
  for (let y = 1; y <= UW_YEARS; y++) {
    if (y > 1 && r != null) {
      const prev = r;
      const inP1 = c.yrs == null ? true : y <= c.yrs;
      let nx = prev;
      if (inP1) nx = c.p1m === "pct" ? prev * (1 + c.p1 / 100) : prev + c.p1;
      else if (c.g != null) nx = c.gm === "usd" ? prev + c.g : prev * (1 + c.g / 100);
      if (c.mr != null && c.mr > 0 && prev <= c.mr && nx > c.mr) nx = c.mr;
      r = Math.max(0, nx);
    }
    rents.push(r);
  }
  return rents;
}

// Annual-pay convention, same as the CFA Template and Property CFA: payment = loan × rate / (1 − (1 + rate)^−years).
function uwPmt(loan, rate, years) { if (!(loan > 0) || !(years > 0)) return 0; const i = rate / 100; return i ? loan * i / (1 - Math.pow(1 + i, -years)) : loan / years; }

function uwProject(row) {
  const key = listingKey(row);
  const d = uwDefaults(row);
  const c = uwSettings(key, d);
  if (d.noi1 == null || !(d.gross > 0)) return { key, d, c, rows: null };
  const rents = uwRentPath(d, c);
  const units = d.incUnits || 0;
  const price = c.price, loan = price != null ? price * (1 - c.dp / 100) : 0, equity = price != null ? price - loan : null;
  const rows = [];
  let bal = loan, inRefi = false, rbal = 0, rPmt = 0, cumCF = 0, cumPr = 0;
  // Refinance starts automatically the year after the original loan term ends.
  const refiYear = c.ron && c.term > 0 && c.rrate > 0 && loan > 0 ? Math.round(c.term) + 1 : 0;
  for (let y = 1; y <= UW_YEARS; y++) {
    const rent = rents[y - 1];
    const delta = (rent != null && d.rent != null) ? rent - d.rent : 0;
    let gross = d.gross + delta * units * 12 * (d.vf || 1);
    // RTO income: only when RTO years is filled. Years 1..N add the RTO payments (net of any RTO income
    // already in the base gross, so nothing is counted twice). After year N the RTO payments stop; where the
    // base already held all-in RTO payments (loss-to-lease build-up, $700 incl. lot), those homes then pay lot rent.
    if (c.rtoY != null && c.rtoY >= 0) {
      const rd = c.rtoD, vf = d.vf || 1;
      const n = c.rtoN != null ? c.rtoN : 0, pay = c.rtoP != null ? c.rtoP : 0;
      const inc = rd.incN * rd.incPay * 12 * vf;
      if (y <= c.rtoY) gross += n * pay * 12 * vf - inc;
      else if (rd.incN > 0) gross += (rent != null ? n * rent * 12 * vf : 0) - inc;
    }
    const noi = gross * (d.noi1 / d.gross);
    const gpr = d.market != null && d.toh ? d.market * d.toh * 12 : null;
    const inp = rent != null && d.toh ? rent * d.toh * 12 : null;
    const ltl = gpr != null && inp != null ? gpr - inp : null;
    if (refiYear && y === refiYear) { inRefi = true; rbal = bal; rPmt = c.ram > 0 ? uwPmt(rbal, c.rrate, c.ram) : rbal * c.rrate / 100; }
    let ds = 0, prin = 0;
    if (inRefi) {
      ds = rPmt;
      if (c.ram > 0) { { const it = rbal * c.rrate / 100; const q = Math.min(rbal, Math.max(0, ds - it)); rbal -= q; prin += q; } }
      bal = rbal;
    } else if (loan > 0) {
      if (c.ltype === "am" && c.am > 0) {
        ds = uwPmt(loan, c.rate, c.am);
        { const it = bal * c.rate / 100; const q = Math.min(bal, Math.max(0, ds - it)); bal -= q; prin += q; }
      } else { ds = loan * c.rate / 100; bal = loan; }
    }
    const cf = noi - ds;
    cumCF += cf; cumPr += prin;
    rows.push({ year: y, rent, gpr, ltl, inp, gross, noi, value: noi != null && d.cap ? noi / (d.cap / 100) : null, ds: -ds, cf, coc: equity ? cf / equity : null, yld: price ? noi / price : null, ipcap: price ? noi / price : null, acap: price ? noi / price : null, prin: -prin, ccum: equity ? cumCF / equity : null, troi: equity ? (cf + prin) / equity : null, ctroi: equity ? (cumCF + cumPr) / equity : null, refi: refiYear === y });
  }
  return { key, d, c, rows, price, loan, equity, refiYear };
}

function uwFmt(k, v) {
  if (v == null || !isFinite(v)) return "—";
  if (k === "year") return String(v);
  if (k === "rent") return "$" + (Math.round(v * 100) / 100).toLocaleString("en-US", { maximumFractionDigits: 2 });
  if (["coc", "yld", "ipcap", "ccum", "troi", "ctroi"].includes(k)) return (v * 100).toFixed(2) + "%";
  const n = Math.round(v);
  return (n < 0 ? "-$" : "$") + Math.abs(n).toLocaleString("en-US");
}

function uwColOrder() {
  const saved = loadJSON(UW_ORDER_KEY, null);
  const keys = UW_COLS.map(c => c.k);
  if (!Array.isArray(saved)) return keys;
  const out = saved.filter(k => keys.includes(k));
  keys.forEach(k => { if (!out.includes(k)) out.push(k); });
  return out;
}
const uwSort = {};

function uwTableHTML(p) {
  if (!p.rows) return '<div class="uw-empty">—</div>';
  const widths = loadJSON(UW_WIDTH_KEY, {}) || {};
  const order = uwColOrder();
  const srt = uwSort[p.key];
  const rows = p.rows.slice();
  if (srt) rows.sort((a, b) => { const x = a[srt.k], y = b[srt.k]; if (x == null && y == null) return 0; if (x == null) return 1; if (y == null) return -1; return srt.dir === "asc" ? x - y : y - x; });
  const head = order.map(k => { const c = UW_COLS.find(x => x.k === k); const w = widths[k]; const ind = srt && srt.k === k ? (srt.dir === "asc" ? " ▲" : " ▼") : ""; return '<th data-uwcol="' + k + '"' + (w ? ' style="width:' + w + 'px"' : "") + '><span class="th-label">' + esc(c.label) + ind + '</span><span class="uw-resizer"></span></th>'; }).join("");
  const body = rows.map(r => '<tr' + (r.refi ? ' class="uw-refi"' : "") + '>' + order.map(k => '<td data-v="' + (r[k] == null ? "" : r[k]) + '">' + esc(uwFmt(k, r[k])) + '</td>').join("") + '</tr>').join("");
  return '<div class="uw-scroll"><table class="uw-table"><thead><tr>' + head + '</tr></thead><tbody>' + body + '</tbody></table></div>';
}

function uwInput(key, f, label, value, attrs) {
  return '<label class="uw-f"><span>' + esc(label) + '</span><input type="text" inputmode="decimal" data-uw-key="' + esc(key) + '" data-uw-f="' + f + '" value="' + (value == null ? "" : esc(value)) + '"' + (attrs || "") + '></label>';
}
function uwSelect(key, f, value, opts) {
  return '<select data-uw-key="' + esc(key) + '" data-uw-f="' + f + '">' + opts.map(o => '<option value="' + o[0] + '"' + (o[0] === value ? " selected" : "") + '>' + esc(o[1]) + '</option>').join("") + '</select>';
}
function uwShown(s, f, dflt) { return s[f] != null ? s[f] : dflt; }

function uwChartHTML(p) {
  if (!p.rows) return "";
  const W = 720, H = 240, pl = 58, pr = 12, pt = 14, pb = 60, n = p.rows.length;
  const coc = p.rows.map(r => r.coc == null ? null : r.coc * 100);
  const yld = p.rows.map(r => r.yld == null ? null : r.yld * 100);
  const ccum = p.rows.map(r => r.ccum == null ? null : r.ccum * 100);
  const troi = p.rows.map(r => r.troi == null ? null : r.troi * 100);
  const ctroi = p.rows.map(r => r.ctroi == null ? null : r.ctroi * 100);
  const ipcap = p.rows.map(r => r.ipcap == null ? null : r.ipcap * 100);
  const all = coc.concat(yld, ccum, troi, ctroi).filter(v => v != null);
  let mx = Math.max(0, ...all), mn = Math.min(0, ...all);
  if (mx === mn) mx = mn + 1;
  const pad = (mx - mn) * 0.12; mx += pad; if (mn < 0) mn -= pad;
  const y = v => pt + (mx - v) / (mx - mn) * (H - pt - pb);
  const gw = (W - pl - pr) / n, cx = i => pl + i * gw + gw / 2;
  let g = '';
  for (let i = 0; i <= 4; i++) { const v = mn + (mx - mn) * i / 4; g += '<line x1="' + pl + '" x2="' + (W - pr) + '" y1="' + y(v) + '" y2="' + y(v) + '" stroke="#e2e8f0"/><text x="' + (pl - 6) + '" y="' + (y(v) + 4) + '" text-anchor="end" font-size="11" fill="#475569">' + v.toFixed(1) + '%</text>'; }
  g += '<line x1="' + pl + '" x2="' + (W - pr) + '" y1="' + y(0) + '" y2="' + y(0) + '" stroke="#94a3b8"/>';
  const line = (arr, color, dash) => '<polyline fill="none" stroke="' + color + '" stroke-width="2.5"' + (dash ? ' stroke-dasharray="' + dash + '"' : '') + ' points="' + arr.map((v, i) => v == null ? '' : cx(i) + ',' + y(v)).filter(Boolean).join(' ') + '"/>' + arr.map((v, i) => v == null ? '' : '<circle cx="' + cx(i) + '" cy="' + y(v) + '" r="3.5" fill="' + color + '"/>').join('');
  g += line(ccum, '#0f7b4a', '6 4') + line(ctroi, '#c05621', '2 3') + line(troi, '#7c3aed') + line(yld, '#c9a227') + line(coc, '#13315c');
  g += line(ipcap, '#db2777', '8 3');
  const pct = v => v == null ? '—' : v.toFixed(2) + '%';
  p.rows.forEach((r, i) => {
    if (p.refiYear === r.year) g += '<line x1="' + cx(i) + '" x2="' + cx(i) + '" y1="' + pt + '" y2="' + (H - pb) + '" stroke="#c05621" stroke-dasharray="4 3"/>';
    g += '<text x="' + cx(i) + '" y="' + (H - pb + 16) + '" text-anchor="middle" font-size="11" fill="#475569">' + r.year + '</text>';
    g += '<rect class="uw-hz" x="' + (pl + i * gw) + '" y="0" width="' + gw + '" height="' + (H - pb) + '" fill="transparent"><title>Year ' + r.year + (p.refiYear === r.year ? ' (refi)' : '') + ': Cash-on-Cash ' + pct(coc[i]) + ' · Yield on Investment ' + pct(yld[i]) + ' · Cumulative CF % ' + pct(ccum[i]) + ' · Total ROI ' + pct(troi[i]) + ' · Cumulative Total ROI ' + pct(ctroi[i]) + ' · In-Place Cap Rate ' + pct(ipcap[i]) + ' · Cash Flow ' + uwFmt('cf', r.cf) + ' · NOI ' + uwFmt('noi', r.noi) + '</title></rect>';
  });
  g += '<text transform="translate(14,' + ((pt + H - pb) / 2) + ') rotate(-90)" text-anchor="middle" font-size="11" fill="#475569">%</text>';
  g += '<rect x="' + (pl + 10) + '" y="' + (H - 14) + '" width="18" height="4" fill="#13315c"/><text x="' + (pl + 32) + '" y="' + (H - 8) + '" font-size="11" fill="#334155">Cash-on-Cash</text>';
  g += '<rect x="' + (pl + 120) + '" y="' + (H - 14) + '" width="18" height="4" fill="#c9a227"/><text x="' + (pl + 142) + '" y="' + (H - 8) + '" font-size="11" fill="#334155">Yield on Investment (NOI ÷ price)</text>';
  g += '<rect x="' + (pl + 300) + '" y="' + (H - 14) + '" width="18" height="4" fill="#0f7b4a"/><text x="' + (pl + 322) + '" y="' + (H - 8) + '" font-size="11" fill="#334155">Cumulative CF % of Cash Invested</text>';
  g += '<rect x="' + (pl + 10) + '" y="' + (H - 28) + '" width="18" height="4" fill="#7c3aed"/><text x="' + (pl + 32) + '" y="' + (H - 22) + '" font-size="11" fill="#334155">Total ROI (CF + Principal)</text>';
  g += '<rect x="' + (pl + 190) + '" y="' + (H - 28) + '" width="18" height="4" fill="#c05621"/><text x="' + (pl + 212) + '" y="' + (H - 22) + '" font-size="11" fill="#334155">Cumulative Total ROI</text>';
  g += '<rect x="' + (pl + 380) + '" y="' + (H - 28) + '" width="18" height="4" fill="#db2777"/><text x="' + (pl + 402) + '" y="' + (H - 22) + '" font-size="11" fill="#334155">In-Place Cap Rate</text>';
  return '<div class="uw-chart"><div class="uw-chart-h">Performance · Cash-on-Cash, Yield on Investment &amp; Total ROI</div><svg viewBox="0 0 ' + W + ' ' + H + '" role="img" aria-label="Cash-on-cash return and yield on investment by year">' + g + '</svg></div>';
}


function uwCapChartHTML(p) {
  if (!p.rows) return "";
  const W = 720, H = 230, pl = 58, pr = 12, pt = 22, pb = 46, n = p.rows.length;
  const vals = p.rows.map(r => r.acap == null ? null : r.acap * 100);
  const all = vals.filter(v => v != null);
  let mx = Math.max(0, ...all), mn = Math.min(0, ...all);
  if (mx === mn) mx = mn + 1;
  const pad = (mx - mn) * 0.18; mx += pad; if (mn < 0) mn -= pad;
  const y = v => pt + (mx - v) / (mx - mn) * (H - pt - pb);
  const gw = (W - pl - pr) / n, cx = i => pl + i * gw + gw / 2;
  let g = '';
  for (let i = 0; i <= 4; i++) { const v = mn + (mx - mn) * i / 4; g += '<line x1="' + pl + '" x2="' + (W - pr) + '" y1="' + y(v) + '" y2="' + y(v) + '" stroke="#e2e8f0"/><text x="' + (pl - 6) + '" y="' + (y(v) + 4) + '" text-anchor="end" font-size="11" fill="#475569">' + v.toFixed(1) + '%</text>'; }
  g += '<line x1="' + pl + '" x2="' + (W - pr) + '" y1="' + y(0) + '" y2="' + y(0) + '" stroke="#94a3b8"/>';
  g += '<polyline fill="none" stroke="#13315c" stroke-width="2.5" points="' + vals.map((v, i) => v == null ? '' : cx(i) + ',' + y(v)).filter(Boolean).join(' ') + '"/>';
  g += vals.map((v, i) => v == null ? '' : '<circle cx="' + cx(i) + '" cy="' + y(v) + '" r="3.5" fill="#13315c"/><text x="' + cx(i) + '" y="' + (y(v) - 8) + '" text-anchor="middle" font-size="10" fill="#13315c">' + v.toFixed(2) + '%</text>').join('');
  p.rows.forEach((r, i) => {
    if (p.refiYear === r.year) g += '<line x1="' + cx(i) + '" x2="' + cx(i) + '" y1="' + pt + '" y2="' + (H - pb) + '" stroke="#c05621" stroke-dasharray="4 3"/>';
    g += '<text x="' + cx(i) + '" y="' + (H - pb + 16) + '" text-anchor="middle" font-size="11" fill="#475569">' + r.year + '</text>';
    g += '<rect class="uw-hz" x="' + (pl + i * gw) + '" y="0" width="' + gw + '" height="' + (H - pb) + '" fill="transparent"><title>Year ' + r.year + (p.refiYear === r.year ? ' (refi)' : '') + ': Annualized Cap Rate ' + (vals[i] == null ? '—' : vals[i].toFixed(2) + '%') + ' · NOI ' + uwFmt('noi', r.noi) + '</title></rect>';
  });
  g += '<text transform="translate(14,' + ((pt + H - pb) / 2) + ') rotate(-90)" text-anchor="middle" font-size="11" fill="#475569">%</text>';
  g += '<rect x="' + (pl + 10) + '" y="' + (H - 14) + '" width="18" height="4" fill="#13315c"/><text x="' + (pl + 32) + '" y="' + (H - 8) + '" font-size="11" fill="#334155">Annualized Cap Rate (NOI ÷ price)</text>';
  return '<div class="uw-chart uw-capchart"><div class="uw-chart-h">Annualized Cap Rate %</div><svg viewBox="0 0 ' + W + ' ' + H + '" role="img" aria-label="Annualized cap rate by year">' + g + '</svg></div>';
}

function uwPanelHTML(row) {
  if (!isMhpRow(row)) return "";
  const p = uwProject(row);
  const key = p.key, c = p.c, s = c.raw;
  const open = uwOpen.has(key);
  const modeOpts = [["usd", "$ /lot/yr"], ["pct", "%"]];
  const inputs = '<div class="uw-inputs">'
    + '<label class="uw-f"><span>Annual Rent Increase / Unit</span><span class="uw-combo"><input type="text" inputmode="decimal" data-uw-key="' + esc(key) + '" data-uw-f="p1" value="' + esc(uwShown(s, "p1", c.p1)) + '">' + uwSelect(key, "p1m", c.p1m, modeOpts) + '</span></label>'
    + uwInput(key, "yrs", "Years $ Increase Applies", uwShown(s, "yrs", c.yrs != null ? c.yrs : ""), ' placeholder="all years"')
    + '<label class="uw-f"><span>Annual Growth</span><span class="uw-combo"><input type="text" inputmode="decimal" data-uw-key="' + esc(key) + '" data-uw-f="g" value="' + esc(uwShown(s, "g", "")) + '" placeholder="blank">' + uwSelect(key, "gm", c.gm, modeOpts) + '</span></label>'
    + uwInput(key, "mr", "Market Rent Cap ($/mo)", uwShown(s, "mr", ""), ' placeholder="none"')
    + uwInput(key, "price", "Purchase Price ($)", uwShown(s, "price", c.price != null ? Math.round(c.price) : ""))
    + uwInput(key, "dp", "Down Payment (%)", uwShown(s, "dp", c.dp))
    + uwInput(key, "rate", "Interest (%)", uwShown(s, "rate", c.rate))
    + '<label class="uw-f"><span>Debt Type</span>' + uwSelect(key, "ltype", c.ltype, [["io", "Interest-only"], ["am", "Amortizing"]]) + '</label>'
    + (c.ltype === "am" ? uwInput(key, "am", "Amortization (yrs)", uwShown(s, "am", c.am)) : "")
    + uwInput(key, "term", "Original Loan Term (yrs)", uwShown(s, "term", c.term || ""))
    + '<label class="uw-f"><span>Refinance</span>' + uwSelect(key, "ron", c.ron ? "1" : "0", [["1", "On"], ["0", "Off"]]) + '</label>'
    + uwInput(key, "rrate", "Refi Interest (%)", uwShown(s, "rrate", c.rrate || ""))
    + uwInput(key, "ram", "Refi Amortization (yrs)", uwShown(s, "ram", c.ram))
    + uwInput(key, "rtoN", "# RTO Homes", uwShown(s, "rtoN", c.rtoN != null ? c.rtoN : ""))
    + uwInput(key, "rtoP", "RTO Payment ($/mo/home)", uwShown(s, "rtoP", c.rtoP != null ? c.rtoP : ""))
    + uwInput(key, "rtoY", "RTO Years", uwShown(s, "rtoY", ""))
    + '<button type="button" class="btn ghost uw-reset" data-uw-reset="' + esc(key) + '">Reset</button>'
    + '</div>';
  const avg = p.rows ? p.rows.reduce((t, r) => t + (r.coc || 0), 0) / p.rows.length : null;
  const kpi = (l, v) => '<div class="uw-kpi"><span>' + l + '</span><b>' + esc(v) + '</b></div>';
  const kpis = p.rows ? '<div class="uw-kpis">'
    + kpi("Lot Rent Yr 1", uwFmt("rent", p.rows[0].rent))
    + kpi("NOI Yr 1", uwFmt("noi", p.rows[0].noi))
    + kpi("NOI Yr " + UW_YEARS, uwFmt("noi", p.rows[UW_YEARS - 1].noi))
    + kpi("Cash-on-Cash Yr 1", uwFmt("coc", p.rows[0].coc))
    + kpi("Avg Cash-on-Cash", uwFmt("coc", avg))
    + kpi("Refi Year", p.refiYear ? String(p.refiYear) : "—")
    + '</div>' : "";
  return '<details class="uw" data-uw-panel="' + esc(key) + '"' + (open ? " open" : "") + '>'
    + '<summary>Underwriting · Rent Increases &amp; ' + UW_YEARS + '-Year Projection</summary>'
    + inputs + kpis + uwChartHTML(p) + uwCapChartHTML(p) + '<div class="uw-tbl" data-uw-tbl="' + esc(key) + '">' + uwTableHTML(p) + '</div>'
    + '</details>';
}

function uwFindRowByKey(key) {
  const all = [].concat(DATA.listings || [], DATA.saved || [], DATA.pohPool || []);
  return all.find(r => listingKey(r) === key || String(r.id) === key) || null;
}
function uwRefreshTable(key) {
  const row = uwFindRowByKey(key);
  if (!row) return;
  const p = uwProject(row);
  document.querySelectorAll('[data-uw-tbl="' + CSS.escape(key) + '"]').forEach(t => { t.innerHTML = uwTableHTML(p); });
  document.querySelectorAll('[data-uw-panel="' + CSS.escape(key) + '"]').forEach(panel => {
    const fresh = document.createElement("div"); fresh.innerHTML = uwPanelHTML(row);
    const k = panel.querySelector(".uw-kpis"), nk = fresh.querySelector(".uw-kpis");
    if (k && nk) k.replaceWith(nk);
    const charts = panel.querySelectorAll(".uw-chart"), ncharts = fresh.querySelectorAll(".uw-chart");
    if (charts.length === ncharts.length) charts.forEach((ch, i) => ch.replaceWith(ncharts[i]));
    uwBindTable(panel);
  });
}
function uwRefresh(key) {
  document.querySelectorAll('[data-uw-panel="' + CSS.escape(key) + '"]').forEach(panel => {
    const row = uwFindRowByKey(key);
    if (!row) return;
    const fresh = document.createElement("div");
    fresh.innerHTML = uwPanelHTML(row);
    const np = fresh.firstElementChild;
    const active = document.activeElement;
    const f = active && panel.contains(active) ? active.dataset.uwF : null;
    panel.replaceWith(np);
    uwBindPanel(np);
    if (f) { const inp = np.querySelector('[data-uw-f="' + f + '"]'); if (inp) inp.focus(); }
  });
}
function uwBindPanel(panel) {
  if (panel.dataset.uwBound) { uwBindTable(panel); return; }
  panel.dataset.uwBound = "1";
  panel.addEventListener("click", ev => ev.stopPropagation());
  panel.addEventListener("toggle", () => { const k = panel.dataset.uwPanel; if (panel.open) uwOpen.add(k); else uwOpen.delete(k); });
  panel.addEventListener("input", ev => {
    const inp = ev.target.closest("[data-uw-f]");
    if (!inp || inp.tagName === "SELECT") return;
    uwSaveField(inp.dataset.uwKey, inp.dataset.uwF, inp.value.trim());
    uwRefreshTable(inp.dataset.uwKey);
  });
  panel.addEventListener("change", ev => {
    const inp = ev.target.closest("select[data-uw-f]");
    if (!inp) return;
    uwSaveField(inp.dataset.uwKey, inp.dataset.uwF, inp.value);
    uwRefresh(inp.dataset.uwKey);
  });
  panel.addEventListener("click", ev => {
    const rb = ev.target.closest("[data-uw-reset]");
    if (!rb) return;
    const all = uwAll(); delete all[rb.dataset.uwReset]; saveJSON(UW_KEY, all);
    uwRefresh(rb.dataset.uwReset);
  });
  uwBindTable(panel);
}
function uwBindTable(panel) {
  const key = panel.dataset.uwPanel;
  panel.querySelectorAll("th[data-uwcol]").forEach(th => {
    const k = th.dataset.uwcol;
    th.addEventListener("pointerdown", ev => {
      if (ev.target.closest(".uw-resizer") || ev.button !== 0) return;
      ev.preventDefault();
      const startX = ev.clientX; let dragging = false; let lastTarget = null;
      const onMove = e => {
        if (!dragging && Math.abs(e.clientX - startX) > 6) { dragging = true; th.classList.add("dragging"); }
        if (!dragging) return;
        const over = document.elementFromPoint(e.clientX, e.clientY);
        const target = over && over.closest("th[data-uwcol]");
        panel.querySelectorAll("th.drop-target").forEach(x => x.classList.remove("drop-target"));
        if (target && target !== th) target.classList.add("drop-target"); if (target && target !== th) lastTarget = target;
      };
      const onUp = () => {
        window.removeEventListener("pointermove", onMove);
        window.removeEventListener("pointerup", onUp);
        th.classList.remove("dragging");
        const target = panel.querySelector("th.drop-target") || (lastTarget && lastTarget.isConnected ? lastTarget : null);
        panel.querySelectorAll("th.drop-target").forEach(x => x.classList.remove("drop-target"));
        if (dragging && target && target.dataset.uwcol !== k) {
          const order = uwColOrder(); const from = order.indexOf(k), to = order.indexOf(target.dataset.uwcol);
          order.splice(from, 1); order.splice(to, 0, k); saveJSON(UW_ORDER_KEY, order);
          uwRerenderAllTables();
        } else if (!dragging) {
          const cur = uwSort[key];
          uwSort[key] = cur && cur.k === k ? { k, dir: cur.dir === "asc" ? "desc" : "asc" } : { k, dir: "asc" };
          uwRefreshTable(key);
        }
      };
      window.addEventListener("pointermove", onMove);
      window.addEventListener("pointerup", onUp);
    });
  });
  panel.querySelectorAll(".uw-resizer").forEach(h => {
    h.addEventListener("pointerdown", ev => {
      ev.preventDefault(); ev.stopPropagation();
      const th = h.closest("th"), k = th.dataset.uwcol;
      const startX = ev.clientX, startW = th.getBoundingClientRect().width;
      const onMove = e => { const w = Math.max(48, Math.round(startW + (e.clientX - startX))); th.style.width = w + "px"; const widths = loadJSON(UW_WIDTH_KEY, {}) || {}; widths[k] = w; saveJSON(UW_WIDTH_KEY, widths); };
      const onUp = () => { window.removeEventListener("pointermove", onMove); window.removeEventListener("pointerup", onUp); };
      window.addEventListener("pointermove", onMove);
      window.addEventListener("pointerup", onUp);
    });
  });
}
function uwRerenderAllTables() {
  document.querySelectorAll("[data-uw-tbl]").forEach(t => { const r = uwFindRowByKey(t.dataset.uwTbl); if (r) t.innerHTML = uwTableHTML(uwProject(r)); });
  document.querySelectorAll("[data-uw-panel]").forEach(uwBindTable);
}
function uwBindAll(root) { root.querySelectorAll("[data-uw-panel]").forEach(uwBindPanel); }
function uwRenderSelected() {
  const pane = document.getElementById("list");
  if (!pane || view !== "table") return;
  let box = document.getElementById("uwSelected");
  const row = selectedId != null ? findRow(selectedId) : null;
  if (!row || !isMhpRow(row)) { if (box) box.remove(); return; }
  if (!box) { box = document.createElement("div"); box.id = "uwSelected"; pane.appendChild(box); }
  box.innerHTML = '<div class="uw-selname">' + esc(row.name) + '</div>' + uwPanelHTML(row);
  uwBindAll(box);
}

/* ---------- 5 / 10-mile population (same Census block-group method as 3-mile) ---------- */
function attachPopRadii(pr) {
  const m = (pr && pr.parks) || {};
  [].concat(DATA.listings || [], DATA.saved || [], DATA.pohPool || []).forEach(r => {
    const p = m[String(r.id)];
    r.pop5 = p && p.pop5 != null ? p.pop5 : null;
    r.pop10 = p && p.pop10 != null ? p.pop10 : null;
  });
}
function popTripleText(row) {
  const f = n => (n == null || n === "") ? "—" : Number(n).toLocaleString("en-US");
  return f(row.pop3) + " / " + f(row.pop5) + " / " + f(row.pop10);
}
function popTripleHTML(row, table) {
  if (row.pop3 == null && row.pop5 == null && row.pop10 == null && !efHas(row, "pop3") && !efHas(row, "pop5") && !efHas(row, "pop10")) return table ? "n/a" : "—";
  const f = n => (n == null || n === "") ? "—" : Number(n).toLocaleString("en-US");
  const part = (fld) => `<span class="pop-part" data-pop="${fld}">${esc(f(row[fld]))}</span>`;
  return `<span class="pop-triple">${part("pop3")}<span class="pop-sep"> / </span>${part("pop5")}<span class="pop-sep"> / </span>${part("pop10")}</span>`;
}

/* ---------- Click-to-edit for every box / figure ----------
   Input edits (price, pads, rents, NOI, pop, text...) are written onto the row /
   est facts before render, so every derived figure recomputes from them.
   Output edits (derived figures typed over directly) are applied inside the
   derived computations. Stored in localStorage keyed by listing id -> field. */
const EF_KEY = "mhpDealTracker.fieldEdits.v1";
const EF_OUT = { ask_cap: 1, local_mkt_rent: 1, rent_upside: 1, uw_noi: 1, uw_vs_mkt: 1, purchase_cap: 1, vs_ask: 1, dom: 1 };
const EF_NUM_OUT = EF_OUT;
let EF_ORIG = new Map();
let EF_ORIG_FACTS = {};
let EF_ORIG_CLR = {};

function efAll() { const m = loadJSON(EF_KEY, {}); return (m && typeof m === "object") ? m : {}; }
function efFor(row) { const m = efAll(); return m[listingKey(row)] || null; }
function efHas(row, f) { const o = efFor(row); return !!(o && Object.prototype.hasOwnProperty.call(o, f)); }
function efOut(row, f) {
  if (!row) return null;
  const o = efFor(row);
  if (!o || !Object.prototype.hasOwnProperty.call(o, f)) return null;
  const v = o[f];
  if (typeof v === "number" && isFinite(v)) return v;
  if (typeof v === "string" && v.trim() !== "") { const n = (f === "local_mkt_rent" || f === "current_rent") ? efParseMoney(v) : efParseOut(f, v); if (n != null && isFinite(n)) return n; }
  return null;
}
function efRows() { return [].concat(DATA.listings || [], DATA.saved || [], DATA.pohPool || []); }
function efInitOriginals() {
  EF_ORIG = new Map();
  efRows().forEach(r => EF_ORIG.set(r, JSON.parse(JSON.stringify(r))));
  EF_ORIG_FACTS = JSON.parse(JSON.stringify(EST.listings || {}));
  EF_ORIG_CLR = JSON.parse(JSON.stringify(EST.current_lot_rent || {}));
}
function efFactsFor(key) {
  EST.listings = EST.listings || {};
  if (!EST.listings[key]) EST.listings[key] = { id: key };
  return EST.listings[key];
}
function efNum(v) {
  if (typeof v === "number") return v;
  return parseMoneyish(v);
}
function efApplyInput(row, f, v) {
  const key = listingKey(row);
  const blank = v == null || v === "";
  if (f === "pads") {
    row.pads = blank ? null : v;
    const fx = efFactsFor(key);
    const n = blank ? null : efNum(v);
    if (n != null && n > 0) { fx.pads = n; fx.pads_source = "Your edited pad count: " + n; }
    else { delete fx.pads; }
    return;
  }
  if (f === "occupancy") {
    row.occupancy = blank ? "n/a" : String(v);
    const fx = efFactsFor(key);
    delete fx.occupied; delete fx.occupancy_pct;
    return;
  }
  if (f === "toh" || f === "poh" || f === "rto") {
    const n = blank ? null : efNum(v);
    row[f] = (n != null && /^-?\d+(\.\d+)?$/.test(String(v).trim())) ? n : (blank ? null : v);
    const fx = efFactsFor(key);
    if (typeof row[f] === "number") fx[f] = row[f]; else delete fx[f];
    return;
  }
  if (f === "current_rent") {
    if (blank) return;
    const n = efNum(v);
    if (n == null || n <= 0) return;
    const fx = efFactsFor(key);
    const old = lotRentInfo(row);
    fx.lot_rent = n; fx.lot_rent_source = "Your edited lot rent $" + n;
    if (fx.gross_annual > 0 && old && old.rent > 0) fx.gross_annual = Number(fx.gross_annual) * n / old.rent;
    if (fx.ltl) fx.ltl = Object.assign({}, fx.ltl, { inplace: n });
    return;
  }
  if (f === "mkt_noi") {
    const n = blank ? null : efNum(v);
    row.noi = (n != null && n > 0) ? n : null;
    const fx = efFactsFor(key);
    if (n != null && n > 0) { fx.noi = n; fx.noi_source = "Your edited NOI " + money(n); } else { delete fx.noi; }
    return;
  }
  if (f === "noi") {
    const n = blank ? null : efNum(v);
    row.noi = (n != null && n > 0) ? String(n) : null;
    return;
  }
  if (f === "price") {
    if (blank) { row.price = null; return; }
    const n = efParseMoney(v);
    row.price = n;
    return;
  }
  if (f === "pop3" || f === "pop5" || f === "pop10") {
    if (blank) { row[f] = null; return; }
    const n = efNum(v);
    row[f] = n == null ? null : Math.round(n);
    return;
  }
  if (f === "missing") { row.missing_fields = blank ? [] : String(v).split(/\s*,\s*/).filter(Boolean); return; }
  if (f === "broker") {
    const s = blank ? "" : String(v);
    const parts = s.split(/\s+—\s+/);
    row.broker_name = parts[0] || "";
    row.brokerage = parts.slice(1).join(" — ") || "";
    return;
  }
  if (f === "phone") { row.broker_phone = blank ? "" : String(v); return; }
  if (f === "email") { row.broker_email = blank ? "" : String(v); return; }
  if (f === "type") { row.property_type = blank ? "" : String(v); row.type = row.property_type; return; }
  if (f === "is_new") { row.is_new = /^\s*(new|yes|true|1)\s*$/i.test(String(v || "")); return; }
  if (f === "address") { row.address = blank ? "" : String(v); return; }
  row[f] = blank ? (typeof row[f] === "number" ? null : "") : v;
}
function efApplyAll() {
  // restore originals
  efRows().forEach(r => {
    const o = EF_ORIG.get(r);
    if (!o) return;
    Object.keys(r).forEach(k => { if (!(k in o)) delete r[k]; });
    Object.assign(r, JSON.parse(JSON.stringify(o)));
  });
  EST.listings = JSON.parse(JSON.stringify(EF_ORIG_FACTS));
  EST.current_lot_rent = JSON.parse(JSON.stringify(EF_ORIG_CLR));
  _lmrPool = null; _lmrCache = {};
  const all = efAll();
  const order = ["pads", "toh", "poh", "rto", "occupancy", "current_rent"];
  efRows().forEach(r => {
    const o = all[listingKey(r)];
    if (!o) return;
    const keys = Object.keys(o).filter(k => !EF_OUT[k]);
    keys.sort((a, b) => (order.indexOf(a) + 1 || 99) - (order.indexOf(b) + 1 || 99));
    keys.forEach(k => efApplyInput(r, k, o[k]));
  });
}
function efSet(row, f, v) {
  const all = efAll();
  const key = listingKey(row);
  const o = all[key] || {};
  o[f] = v;
  all[key] = o;
  saveJSON(EF_KEY, all);
  efApplyAll();
}
function efClear(row, f) {
  const all = efAll();
  const key = listingKey(row);
  if (all[key]) {
    delete all[key][f];
    if (!Object.keys(all[key]).length) delete all[key];
    saveJSON(EF_KEY, all);
  }
  efApplyAll();
}
function efParseMoney(v) {
  if (typeof v === "number") return v;
  const s = String(v == null ? "" : v).trim().toLowerCase().replace(/[$,\s]/g, "");
  if (!s) return null;
  const m = s.match(/^(-?\d*\.?\d+)([km])?$/);
  if (!m) { const n = parseMoneyish(s); return n; }
  let n = parseFloat(m[1]);
  if (m[2] === "k") n *= 1000;
  if (m[2] === "m") n *= 1000000;
  return isFinite(n) ? n : null;
}

/* Raw value shown when editing starts */
function efRawValue(row, f) {
  const o = efFor(row);
  if (o && Object.prototype.hasOwnProperty.call(o, f) && !EF_OUT[f] && !["est_value", "market_cap", "score"].includes(f)) {
    return o[f] == null ? "" : String(o[f]);
  }
  switch (f) {
    case "price": return row.price == null || row.price === "" ? "" : String(row.price);
    case "ask_cap": { const a = askingCapInfo(row); return a.cap == null ? "" : String(Math.round(a.cap * 100) / 100); }
    case "est_value": { const ev = estValueInfo(row); return ev.value == null ? "" : String(Math.round(ev.value)); }
    case "market_cap": { const ev = estValueInfo(row); return ev.cap == null ? "" : String(Math.round(ev.cap * 100) / 100); }
    case "purchase_cap": { const ev = estValueInfo(row); return ev.purchaseCap == null ? "" : String(Math.round(ev.purchaseCap * 100) / 100); }
    case "vs_ask": { const ev = estValueInfo(row); return ev.vsAsk == null ? "" : String(Math.round(ev.vsAsk * 10) / 10); }
    case "current_rent": { const c = currentRentInfo(row); return c ? String(Math.round(c.rent)) : ""; }
    case "local_mkt_rent": { const c = localMarketRentInfo(row); return c ? String(c.rent) : ""; }
    case "rent_upside": { const c = rentUpsideInfo(row); return c ? String(Math.round(c.pct * 10) / 10) : ""; }
    case "mkt_noi": { const c = noiCompareInfo(row); return c.mkt == null ? "" : String(Math.round(c.mkt)); }
    case "uw_noi": { const c = noiCompareInfo(row); return c.uwv == null ? "" : String(Math.round(c.uwv)); }
    case "uw_vs_mkt": { const c = noiCompareInfo(row); return c.variance == null ? "" : String(Math.round(c.variance * 10) / 10); }
    case "score": { const c = scoreInfo(row); return c.value == null ? "" : String(c.value); }
    case "dom": { const n = daysOnMarket(row); return n == null ? "" : String(n); }
    case "broker": return [row.broker_name, row.brokerage].filter(Boolean).join(" — ");
    case "phone": return row.broker_phone || "";
    case "email": return row.broker_email || "";
    case "type": return row.property_type || row.type || "";
    case "missing": return (row.missing_fields || []).join(", ");
    case "is_new": return row.is_new ? "New" : "Seen";
    case "toh": case "poh": case "rto": return row[f] == null ? "" : String(row[f]);
    default: { const v = row[f]; return v == null ? "" : String(v); }
  }
}
function efIsEdited(row, f) {
  if (f === "est_value") return getValueOverride(row) != null;
  if (f === "market_cap") return getCapOverride(row) != null;
  if (f === "score") return getScoreOverride(row.id) != null;
  return efHas(row, f);
}

/* Card markup: tag values by their label */
const EF_CARD_LABELS = {
  "Ask": "price", "Est. value": "est_value", "Value vs ask": "vs_ask", "Rent upside": "rent_upside",
  "Purchase cap": "purchase_cap", "Market cap": "market_cap", "Market Comps Cap Rate": "market_cap", "Current rent": "current_rent",
  "Avg local mkt rent": "local_mkt_rent", "Marketed NOI": "mkt_noi", "UW NOI": "uw_noi", "Cap": "cap", "Type": "type",
  "Pads": "pads", "Occupancy": "occupancy", "Utilities": "utilities", "Acres": "acres", "Seller financing": "sf_terms",
};
const EF_TABLE_SKIP = { sel: 1, act: 1, status: 1, chase: 1, mynotes: 1 };
function efMark(el, row, f) {
  if (!el) return;
  el.classList.add("ef");
  el.dataset.ef = f;
  el.dataset.eid = listingKey(row);
  if (efIsEdited(row, f)) el.classList.add("ef-edited");
}
function efValueTarget(container) {
  // Prefer the innermost element that carries the figure (button / colored span)
  const inner = container.querySelector("button.est-btn, button.est-cap-btn, .vs-ask, .rent-up, .bc-na, span:not(.conf-dot):not(.edited-mark)");
  return inner || container;
}
function efWrapCard(row, html) {
  const tpl = document.createElement("template");
  tpl.innerHTML = html;
  const root = tpl.content;
  root.querySelectorAll(".bc-tile").forEach(t => {
    const k = (t.querySelector(".bc-tk") || {}).textContent;
    const f = EF_CARD_LABELS[(k || "").trim()];
    const v = t.querySelector(".bc-tv");
    if (f === "price" && v) {
      efMark(v.querySelector(".ask-price") || v, row, "price");
      const ac = v.querySelector(".ask-cap");
      if (ac) efMark(ac, row, "ask_cap");
      return;
    }
    if (f && v) efMark(efValueTarget(v), row, f);
  });
  root.querySelectorAll(".bc-r").forEach(r => {
    const k = ((r.querySelector(".bc-k") || {}).textContent || "").trim();
    const v = r.querySelector(".bc-v");
    if (!v) return;
    if (k === "TOH / POH / RTO") {
      efSplitPair(v, row, "toh", "poh", "rto");
      return;
    }
    if (k === "3 / 5 / 10-mi pop") { efMarkPop(v, row); return; }
    const f = EF_CARD_LABELS[k];
    if (f) efMark(efValueTarget(v), row, f);
  });
  root.querySelectorAll(".bc-chip").forEach(ch => {
    if (ch.querySelector(".pop-part")) { efMarkPop(ch, row); return; }
    const t = ch.textContent.trim();
    let m;
    if (/ pads$/.test(t)) { efWrapText(ch, row, "pads", /^(.+?)( pads)$/); return; }
    m = t.match(/^TOH (.*) · POH (.*) · RTO (.*)$/);
    if (m) { efSplitChipToh(ch, row); return; }
    if (t === String(row.utilities || "").trim()) efMark(ch, row, "utilities");
  });
  const h3 = root.querySelector(".bc-title h3");
  if (h3) efMark(h3, row, "name");
  const meta = root.querySelector(".bc-title .meta");
  if (meta) efSplitMeta(meta, row);
  const dom = root.querySelector(".bc-dom");
  if (dom) efMark(dom, row, "dom");
  const sb = root.querySelector(".score-badge");
  if (sb) efMark(sb, row, "score");
  root.querySelectorAll(".bc-badges .pill").forEach(p => {
    if (/^(New|Previously seen)$/.test(p.textContent.trim())) efMark(p, row, "is_new");
  });
  const ml = root.querySelector(".missing-line");
  if (ml) {
    const span = document.createElement("span");
    while (ml.childNodes.length > 1) span.appendChild(ml.childNodes[1]);
    // keep "Missing:" label; move the list into span
    ml.appendChild(span);
    efMark(span, row, "missing");
  }
  const br = root.querySelector(".broker");
  if (br) efSplitBroker(br, row);
  root.querySelectorAll(".flag-line").forEach((fl, i) => { fl.dataset.flagIdx = String(i); });
  const d = document.createElement("div");
  d.appendChild(root.cloneNode(true));
  return d.innerHTML;
}
function efWrapText(el, row, f, re) {
  const t = el.textContent;
  const m = t.match(re);
  if (!m) return;
  el.textContent = "";
  const s = document.createElement("span");
  s.textContent = m[1];
  el.appendChild(s);
  el.appendChild(document.createTextNode(m[2]));
  efMark(s, row, f);
}
function efSplitPair(v, row, ...fields) {
  const parts = v.textContent.split(" / ");
  if (parts.length !== fields.length) return;
  v.textContent = "";
  parts.forEach((p, i) => {
    if (i) v.appendChild(document.createTextNode(" / "));
    const sp = document.createElement("span");
    sp.textContent = p.trim();
    v.appendChild(sp);
    efMark(sp, row, fields[i]);
  });
}
function efSplitChipToh(ch, row) {
  const t = ch.textContent.trim();
  const m = t.match(/^TOH (.*) · POH (.*) · RTO (.*)$/);
  if (!m) return;
  ch.textContent = "";
  [["TOH ", m[1], "toh"], [" · POH ", m[2], "poh"], [" · RTO ", m[3], "rto"]].forEach(([lab, val, f]) => {
    ch.appendChild(document.createTextNode(lab));
    const sp = document.createElement("span");
    sp.textContent = val;
    ch.appendChild(sp);
    efMark(sp, row, f);
  });
}
function efMarkPop(container, row) {
  container.querySelectorAll(".pop-part").forEach(p => efMark(p, row, p.dataset.pop));
}
function efSplitMeta(meta, row) {
  const city = `${row.city}, ${row.state}`;
  const t = meta.textContent;
  meta.textContent = "";
  const sc = document.createElement("span"); sc.textContent = row.city || "";
  const ss = document.createElement("span"); ss.textContent = row.state || "";
  meta.appendChild(sc); meta.appendChild(document.createTextNode(", ")); meta.appendChild(ss);
  efMark(sc, row, "city"); efMark(ss, row, "state");
  if (row.address) {
    meta.appendChild(document.createTextNode(" · "));
    const sa = document.createElement("span"); sa.textContent = row.address;
    meta.appendChild(sa);
    efMark(sa, row, "address");
  }
}
function efSplitBroker(br, row) {
  const label = br.querySelector("strong");
  const nodes = Array.from(br.childNodes).filter(n => n !== label);
  const text = nodes.map(n => n.textContent).join("");
  // text like " Name — Brokerage · phone · email" or " n/a on the public listing"
  nodes.forEach(n => n.remove());
  const mk = (txt, f) => { const s = document.createElement("span"); s.textContent = txt; br.appendChild(s); if (f) efMark(s, row, f); return s; };
  const nameTxt = [row.broker_name, row.brokerage].filter(Boolean).join(" — ") || "n/a";
  mk(" ");
  mk(nameTxt, "broker");
  if (row.broker_phone || row.broker_email) {
    if (row.broker_phone) { mk(" · "); mk(row.broker_phone, "phone"); }
    if (row.broker_email) {
      mk(" · ");
      const a = document.createElement("a");
      a.href = "mailto:" + row.broker_email; a.textContent = row.broker_email;
      a.setAttribute("onclick", "event.stopPropagation()");
      br.appendChild(a);
      efMark(a, row, "email");
    }
  } else {
    mk(" · contact n/a on the public listing");
  }
}
function efDecorateTable(root) {
  root.querySelectorAll("table.grid tbody tr[data-id]").forEach(tr => {
    const row = findRow(tr.dataset.id);
    if (!row) return;
    tr.querySelectorAll("td[data-col]").forEach(td => {
      const k = td.dataset.col;
      if (EF_TABLE_SKIP[k]) return;
      if (k === "pop3") { efMarkPop(td, row); if (!td.querySelector(".pop-part")) efMark(td, row, "pop3"); return; }
      if (k === "est_value") { const b = td.querySelector("button.est-btn"); efMark(b || td, row, k); return; }
      if (k === "market_cap") { const b = td.querySelector("button.est-cap-btn"); efMark(b || td, row, k); return; }
      if (k === "score") { const b = td.querySelector(".score-badge"); efMark(b || td, row, k); return; }
      if (k === "price") {
        efMark(td.querySelector(".ask-price") || td, row, "price");
        const ac = td.querySelector(".ask-cap");
        if (ac) efMark(ac, row, "ask_cap");
        return;
      }
      if (k === "name") { const a = td.querySelector(".name") || td; efMark(a, row, k); return; }
      const inner = td.children.length === 1 && td.children[0].tagName === "SPAN" ? td.children[0] : td;
      efMark(inner, row, k);
    });
  });
}

/* Inline editing */
let EF_ACTIVE = null;
function efStart(el) {
  if (EF_ACTIVE) efFinish(true);
  const row = findRow(el.dataset.eid);
  const f = el.dataset.ef;
  if (!row || !f) return;
  const raw = efRawValue(row, f);
  EF_ACTIVE = { el, row, f, html: el.innerHTML, done: false };
  el.innerHTML = "";
  const inp = document.createElement("input");
  inp.type = "text";
  inp.className = "ef-input";
  inp.value = raw;
  const w = Math.max(40, Math.min(420, (raw.length + 2) * 8));
  inp.style.width = w + "px";
  el.appendChild(inp);
  el.classList.add("ef-editing");
  inp.focus();
  inp.select();
  inp.addEventListener("keydown", ev => {
    ev.stopPropagation();
    if (ev.key === "Enter") { ev.preventDefault(); efFinish(true); }
    else if (ev.key === "Escape") { ev.preventDefault(); efFinish(false); }
  });
  inp.addEventListener("blur", () => { if (EF_ACTIVE && EF_ACTIVE.el === el) efFinish(true); });
  inp.addEventListener("click", ev => ev.stopPropagation());
  inp.addEventListener("pointerdown", ev => ev.stopPropagation());
}
function efParseOut(f, s) {
  const t = String(s).trim().replace(/[%$,\s]/g, "").replace(/\u2212/g, "-");
  if (t === "") return null;
  const n = Number(t);
  return isFinite(n) ? n : NaN;
}
function efFinish(save) {
  const a = EF_ACTIVE;
  if (!a || a.done) return;
  a.done = true;
  EF_ACTIVE = null;
  const inp = a.el.querySelector("input.ef-input");
  const val = inp ? inp.value : "";
  if (!save) { render(); return; }
  const before = efRawValue(a.row, a.f);
  const trimmed = String(val).trim();
  if (trimmed === String(before).trim()) { render(); return; }
  const row = a.row, f = a.f;
  if (f === "est_value") {
    if (!trimmed) setValueOverride(row, null);
    else { const n = efParseMoney(trimmed); if (n != null && n > 0) setValueOverride(row, Math.round(n)); }
  } else if (f === "market_cap") {
    if (!trimmed) setCapOverride(row, null);
    else { const n = parseFloat(trimmed.replace(/%/g, "")); if (isFinite(n) && n > 0 && n < 40) setCapOverride(row, Math.round(n * 100) / 100); }
  } else if (f === "score") {
    if (!trimmed) setScoreOverride(row.id, null);
    else { const n = parseFloat(trimmed); if (isFinite(n) && n >= 1 && n <= 10) setScoreOverride(row.id, Math.round(n * 10) / 10); }
  } else if (EF_OUT[f]) {
    if (!trimmed) efClear(row, f);
    else {
      const n = (f === "local_mkt_rent") ? efParseMoney(trimmed) : efParseOut(f, trimmed);
      if (n != null && isFinite(n)) efSet(row, f, f === "dom" ? Math.round(n) : n);
    }
  } else {
    if (!trimmed) {
      // blank typed: store an explicit blank
      efSet(row, f, "");
    } else {
      efSet(row, f, trimmed);
    }
  }
  render();
  renderCounts();
}
function efRevert(el) {
  const row = findRow(el.dataset.eid);
  const f = el.dataset.ef;
  if (!row || !f) return;
  if (f === "est_value") setValueOverride(row, null);
  else if (f === "market_cap") setCapOverride(row, null);
  else if (f === "score") setScoreOverride(row.id, null);
  else efClear(row, f);
  render();
  renderCounts();
}
function efBind() {
  const pane = byId("list");
  if (!pane || pane.dataset.efBound) return;
  pane.dataset.efBound = "1";
  pane.addEventListener("click", ev => {
    const el = ev.target.closest(".ef");
    if (!el || !pane.contains(el)) return;
    if (el.classList.contains("ef-editing")) return;
    ev.preventDefault();
    ev.stopPropagation();
    efStart(el);
  }, true);
  pane.addEventListener("contextmenu", ev => {
    const el = ev.target.closest(".ef");
    if (!el || !pane.contains(el)) return;
    if (!el.classList.contains("ef-edited")) return;
    ev.preventDefault();
    ev.stopPropagation();
    if (EF_ACTIVE) { EF_ACTIVE.done = true; EF_ACTIVE = null; }
    efRevert(el);
  }, true);
}

/* ---------- Asking cap rate next to the Ask price ----------
   Stated listing cap if the data has one; otherwise marketed (stated) NOI / asking price;
   otherwise nothing. A typed ask_cap overrides until right-click revert. */
function statedListingCap(row) {
  const raw = row && row.cap;
  if (raw != null && String(raw).trim() !== "" && !/^\s*n\/a/i.test(String(raw))) {
    const n = firstNum(raw);
    if (n != null && n > 0) return n;
  }
  const fx = listingFacts(row);
  if (fx && fx.listing_cap != null && Number(fx.listing_cap) > 0) return Number(fx.listing_cap);
  return null;
}
function askingCapInfo(row) {
  const ov = efOut(row, "ask_cap");
  if (ov != null) return { cap: ov, kind: "edited" };
  const st = statedListingCap(row);
  if (st != null) return { cap: st, kind: "stated" };
  const mkt = isMhpRow(row) ? statedNoi(row) : null;
  const ask = (row.price == null || row.price === "") ? null : Number(row.price);
  if (mkt && mkt.noi > 0 && ask != null && ask > 0) return { cap: (mkt.noi / ask) * 100, kind: "computed" };
  return { cap: null, kind: "none" };
}
function askCapSuffixHTML(row, table) {
  const a = askingCapInfo(row);
  if (a.cap == null && !efHas(row, "ask_cap")) return "";
  const txt = a.cap == null ? "\u2014" : (Math.round(a.cap * 100) / 100).toFixed(2).replace(/\.?0+$/, "") + "%";
  const title = a.kind === "stated" ? "Asking cap rate stated in the listing" : (a.kind === "computed" ? "Asking cap rate = marketed NOI / asking price" : "Asking cap rate");
  return `<span class="ask-sep"> / </span><span class="ask-cap" title="${esc(title)}">${esc(txt)}</span>`;
}
