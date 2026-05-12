import http from "node:http";

const TAG_RE = /^[PYLQGRJCUV0289]+$/;

const EQUIPMENT_MAX_LEVEL = {
  "Barbarian Puppet": 18,
  "Rage Vial": 18,
  "Earthquake Boots": 18,
  Vampstache: 18,
  "Giant Gauntlet": 27,
  "Spiky Ball": 27,
  "Snake Bracelet": 27,
  "Stick Horse": 27,
  "Archer Puppet": 18,
  "Invisibility Vial": 18,
  "Giant Arrow": 18,
  "Healer Puppet": 18,
  "Frozen Arrow": 27,
  "Magic Mirror": 27,
  "Action Figure": 27,
  "Henchmen Puppet": 18,
  "Dark Orb": 18,
  "Metal Pants": 18,
  "Noble Iron": 18,
  "Dark Crown": 27,
  "Meteor Staff": 27,
  "Eternal Tome": 18,
  "Life Gem": 18,
  "Rage Gem": 18,
  "Healing Tome": 18,
  Fireball: 27,
  "Lavaloon Puppet": 27,
  "Heroic Torch": 27,
  "Royal Gem": 18,
  "Seeking Shield": 18,
  "Hog Rider Puppet": 18,
  "Haste Vial": 18,
  "Rocket Spear": 27,
  "Electro Boots": 27,
  "Frost Flake": 27,
  "Fire Heart": 18,
  "Flame Blower": 18,
  "Stun Blaster": 18,
  "Electro Fangs": 18,
  "Rocket Backpack": 27,
};

const API_BASE = process.env.COC_API_BASE || "https://api.clashofclans.com/v1";
const API_TOKEN = process.env.COC_API_TOKEN || "";
const ALLOWED_ORIGINS = (process.env.COC_ALLOWED_ORIGINS || "")
  .split(",")
  .map((s) => s.trim())
  .filter(Boolean);

function normalizeTag(raw) {
  const trimmed = String(raw || "")
    .trim()
    .toUpperCase();
  const stripped = trimmed.startsWith("#") ? trimmed.slice(1) : trimmed;
  const normalized = stripped.replace(/O/g, "0");
  if (!normalized || !TAG_RE.test(normalized)) return null;
  return normalized;
}

function clampLevel(value, maxLevel) {
  const n = Number(value);
  if (!Number.isFinite(n)) return null;
  return Math.max(1, Math.min(n, maxLevel));
}

function getOrigin(req) {
  const origin = req.headers.origin;
  if (!origin) return null;
  if (!ALLOWED_ORIGINS.length) return "*";
  return ALLOWED_ORIGINS.includes(origin) ? origin : null;
}

function withCors(req, res) {
  const origin = getOrigin(req);
  if (origin) res.setHeader("Access-Control-Allow-Origin", origin);
  res.setHeader("Vary", "Origin");
  res.setHeader("Access-Control-Allow-Methods", "GET,OPTIONS");
  res.setHeader("Access-Control-Allow-Headers", "Content-Type");
}

function sendJson(res, status, body, cacheSeconds = 0) {
  const json = JSON.stringify(body);
  res.statusCode = status;
  res.setHeader("Content-Type", "application/json; charset=utf-8");
  res.setHeader(
    "Cache-Control",
    cacheSeconds > 0 ? `public, max-age=${cacheSeconds}` : "no-store",
  );
  res.setHeader("Content-Length", Buffer.byteLength(json));
  res.end(json);
}

function collectEquipment(player) {
  const rows = [];
  const addItem = (item) => {
    if (!item || typeof item.name !== "string") return;
    const name = item.name.trim();
    const cap = EQUIPMENT_MAX_LEVEL[name];
    if (!cap) return;
    const maxLevel = Number(item.maxLevel) > 0 ? Number(item.maxLevel) : cap;
    const level = clampLevel(item.level ?? item.currentLevel, maxLevel);
    if (level === null) return;
    rows.push({ name, level, maxLevel });
  };

  const heroes = Array.isArray(player?.heroes) ? player.heroes : [];
  heroes.forEach((hero) => {
    const equipment = Array.isArray(hero?.equipment) ? hero.equipment : [];
    equipment.forEach(addItem);
  });

  const directEquipment = Array.isArray(player?.heroEquipment)
    ? player.heroEquipment
    : [];
  directEquipment.forEach(addItem);

  const flatEquipment = Array.isArray(player?.equipment)
    ? player.equipment
    : [];
  flatEquipment.forEach(addItem);

  const seen = new Set();
  return rows.filter((row) => {
    if (seen.has(row.name)) return false;
    seen.add(row.name);
    return true;
  });
}

const server = http.createServer(async (req, res) => {
  withCors(req, res);

  if (req.method === "OPTIONS") {
    res.statusCode = 204;
    res.end();
    return;
  }

  const url = new URL(
    req.url || "/",
    `http://${req.headers.host || "localhost"}`,
  );

  if (url.pathname === "/health") {
    sendJson(res, 200, { ok: true });
    return;
  }

  if (url.pathname !== "/api/equipment") {
    sendJson(res, 404, { error: "not_found", message: "Route not found." });
    return;
  }

  const tagParam = url.searchParams.get("tag");
  const tag = normalizeTag(tagParam);
  if (!tag) {
    sendJson(res, 400, {
      error: "invalid_tag",
      message: "Tag format is invalid.",
    });
    return;
  }

  if (!API_TOKEN) {
    sendJson(res, 500, {
      error: "server_config",
      message: "Server is missing COC_API_TOKEN.",
    });
    return;
  }

  let upstream;
  try {
    upstream = await fetch(
      `${API_BASE}/players/%23${encodeURIComponent(tag)}`,
      {
        headers: {
          Authorization: `Bearer ${API_TOKEN}`,
          Accept: "application/json",
        },
      },
    );
  } catch {
    sendJson(res, 502, {
      error: "upstream",
      message: "Unable to reach Clash API.",
    });
    return;
  }

  if (upstream.status === 404) {
    sendJson(res, 404, { error: "not_found", message: "Account not found." });
    return;
  }

  if (upstream.status === 400) {
    sendJson(res, 400, {
      error: "invalid_tag",
      message: "Tag format is invalid.",
    });
    return;
  }

  if (!upstream.ok) {
    const message =
      upstream.status === 403
        ? "Clash API rejected the request."
        : "Clash API error.";
    sendJson(res, 502, { error: "upstream", message, status: upstream.status });
    return;
  }

  let data;
  try {
    data = await upstream.json();
  } catch {
    sendJson(res, 502, {
      error: "bad_response",
      message: "Clash API returned invalid JSON.",
    });
    return;
  }

  const rows = collectEquipment(data);
  sendJson(res, 200, rows, 60);
});

const port = Number(process.env.PORT || 8787);
server.listen(port, () => {
  console.log(`COC equipment proxy listening on :${port}`);
});
