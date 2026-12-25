// DucoBox Airflow Card, shipped with the DucoBox integration.
const ICON = {"leaf": "M17,8C8,10 5.9,16.17 3.82,21.34L5.71,22L6.66,19.7C7.14,19.87 7.64,20 8,20C19,20 22,3 22,3C21,5 14,5.25 9,6.25C4,7.25 2,11.5 2,13.5C2,15.5 3.75,17.25 3.75,17.25C7,8 17,8 17,8Z", "cloud": "M4.03 12.03C3.34 12.71 3 13.53 3 14.5S3.34 16.29 4.03 17C4.71 17.66 5.53 18 6.5 18H13.09C13.04 18.33 13 18.66 13 19C13 19.34 13.04 19.67 13.09 20H6.5C5 20 3.69 19.5 2.61 18.43C1.54 17.38 1 16.09 1 14.58C1 13.28 1.39 12.12 2.17 11.1S4 9.43 5.25 9.15C5.67 7.62 6.5 6.38 7.75 5.43S10.42 4 12 4C13.95 4 15.6 4.68 16.96 6.04C18.32 7.4 19 9.05 19 11C20.15 11.13 21.1 11.63 21.86 12.5C22.37 13.07 22.7 13.71 22.86 14.42C21.82 13.54 20.5 13 19 13C18.89 13 18.79 13 18.68 13C18.62 13 18.56 13 18.5 13H17V11C17 9.62 16.5 8.44 15.54 7.46C14.56 6.5 13.38 6 12 6S9.44 6.5 8.46 7.46C7.5 8.44 7 9.62 7 11H6.5C5.53 11 4.71 11.34 4.03 12.03M23 19L20 16V18H16V20H20V22L23 19Z", "in": "M15 13L11 17V14H2V12H11V9L15 13M5 20V16H7V18H17V10.19L12 5.69L7.21 10H4.22L12 3L22 12H19V20H5Z", "out": "M24 13L20 17V14H11V12H20V9L24 13M4 20V12H1L11 3L18 9.3V10H15.79L11 5.69L6 10.19V18H16V16H18V20H4Z", "sofa": "M21 9V7C21 5.35 19.65 4 18 4H14C13.23 4 12.53 4.3 12 4.78C11.47 4.3 10.77 4 10 4H6C4.35 4 3 5.35 3 7V9C1.35 9 0 10.35 0 12V17C0 18.65 1.35 20 3 20V22H5V20H19V22H21V20C22.65 20 24 18.65 24 17V12C24 10.35 22.65 9 21 9M14 6H18C18.55 6 19 6.45 19 7V9.78C18.39 10.33 18 11.12 18 12V14H13V7C13 6.45 13.45 6 14 6M5 7C5 6.45 5.45 6 6 6H10C10.55 6 11 6.45 11 7V14H6V12C6 11.12 5.61 10.33 5 9.78V7M22 17C22 17.55 21.55 18 21 18H3C2.45 18 2 17.55 2 17V12C2 11.45 2.45 11 3 11S4 11.45 4 12V16H20V12C20 11.45 20.45 11 21 11S22 11.45 22 12V17Z", "bed": "M7 14C8.66 14 10 12.66 10 11C10 9.34 8.66 8 7 8C5.34 8 4 9.34 4 11C4 12.66 5.34 14 7 14M7 10C7.55 10 8 10.45 8 11C8 11.55 7.55 12 7 12C6.45 12 6 11.55 6 11C6 10.45 6.45 10 7 10M19 7H11V15H3V5H1V20H3V17H21V20H23V11C23 8.79 21.21 7 19 7M21 15H13V9H19C20.1 9 21 9.9 21 11Z", "fan": "M12,11A1,1 0 0,0 11,12A1,1 0 0,0 12,13A1,1 0 0,0 13,12A1,1 0 0,0 12,11M12.5,2C17,2 17.11,5.57 14.75,6.75C13.76,7.24 13.32,8.29 13.13,9.22C13.61,9.42 14.03,9.73 14.35,10.13C18.05,8.13 22.03,8.92 22.03,12.5C22.03,17 18.46,17.1 17.28,14.73C16.78,13.74 15.72,13.3 14.79,13.11C14.59,13.59 14.28,14 13.88,14.34C15.87,18.03 15.08,22 11.5,22C7,22 6.91,18.42 9.27,17.24C10.25,16.75 10.69,15.71 10.89,14.79C10.4,14.59 9.97,14.27 9.65,13.87C5.96,15.85 2,15.07 2,11.5C2,7 5.56,6.89 6.74,9.26C7.24,10.25 8.29,10.68 9.22,10.87C9.41,10.39 9.73,9.97 10.14,9.65C8.15,5.96 8.94,2 12.5,2Z", "bypass": "M12,14A2,2 0 0,1 14,16A2,2 0 0,1 12,18A2,2 0 0,1 10,16A2,2 0 0,1 12,14M23.46,8.86L21.87,15.75L15,14.16L18.8,11.78C17.39,9.5 14.87,8 12,8C8.05,8 4.77,10.86 4.12,14.63L2.15,14.28C2.96,9.58 7.06,6 12,6C15.58,6 18.73,7.89 20.5,10.72L23.46,8.86Z", "exchange": "M21,9L17,5V8H10V10H17V13M7,11L3,15L7,19V16H14V14H7V11Z", "cloudout": "M13 19C13 19.34 13.04 19.67 13.09 20H6.5C5 20 3.69 19.5 2.61 18.43C1.54 17.38 1 16.09 1 14.58C1 13.28 1.39 12.12 2.17 11.1S4 9.43 5.25 9.15C5.67 7.62 6.5 6.38 7.75 5.43S10.42 4 12 4C13.95 4 15.6 4.68 16.96 6.04C18.32 7.4 19 9.05 19 11C20.15 11.13 21.1 11.63 21.86 12.5C22.37 13.07 22.7 13.71 22.86 14.42C21.82 13.54 20.5 13 19 13H17V11C17 9.62 16.5 8.44 15.54 7.46C14.56 6.5 13.38 6 12 6S9.44 6.5 8.46 7.46C7.5 8.44 7 9.62 7 11H6.5C5.53 11 4.71 11.34 4.03 12.03C3.34 12.71 3 13.53 3 14.5S3.34 16.29 4.03 17C4.71 17.66 5.53 18 6.5 18H13.09C13.04 18.33 13 18.66 13 19M18 16L15 19L18 22V20H22V18H18V16Z", "sup": "M15 13L11 17V14H2V12H11V9L15 13M5 20V16H7V18H17V10.19L12 5.69L7.21 10H4.22L12 3L22 12H19V20H5Z", "eta": "M24 13L20 17V14H11V12H20V9L24 13M4 20V12H1L11 3L18 9.3V10H15.79L11 5.69L6 10.19V18H16V16H18V20H4Z"};
const TEXT = {
  nl: { oda: "Buitenlucht", sup: "Toevoer", eta: "Afzuig", eha: "Afvoer", supfan: "Toevoerventilator", exhfan: "Afvoerventilator", bypass: "Bypass", eff: "WTW-rendement", desc: { oda: ["Buitenlucht"], sup: ["Toevoerlucht", "naar woning"], eta: ["Afvoerlucht", "uit woning"], eha: ["Afvoerlucht", "naar buiten"] }, zone: "Zone", none: "Geen DucoBox gevonden", pick: "Kies een DucoBox in de kaartinstellingen" },
  en: { oda: "Outdoor", sup: "Supply", eta: "Extract", eha: "Exhaust", supfan: "Supply fan", exhfan: "Exhaust fan", bypass: "Bypass", eff: "Heat recovery", desc: { oda: ["Outdoor air"], sup: ["Supply air", "to home"], eta: ["Extract air", "from home"], eha: ["Exhaust air", "to outside"] }, zone: "Zone", none: "No DucoBox found", pick: "Select a DucoBox in the card settings" },
};
// role -> unique_id suffix of the box entities
const BOX_ITEMS = { oda: "tempoda", sup: "tempsup", eta: "tempeta", eha: "tempeha", supfan: "supplyfanpwmpercentage", exhfan: "exhaustfanpwmpercentage", suprpm: "supplyfanspeed", exhrpm: "exhaustfanspeed", bypass: "bypassstatus" };
const COLORS = { oda: "#38a8f5", sup: "#ffa31a", eta: "#ff6b66", eha: "#a878ee" };
const PATHS = {
  oda: "M170 150 H190 Q208 150 218 163 L242 200", // outdoor -> unit
  sup: "M358 200 L382 163 Q392 150 410 150 H430", // unit -> home
  eta: "M430 390 H410 Q392 390 382 377 L358 340", // home -> unit
  eha: "M242 340 L218 377 Q208 390 190 390 H170", // unit -> outdoor
};
const esc = (v) => String(v).replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`);
const num = (s) => (s && s.state !== "" && Number.isFinite(Number(s.state)) ? Number(s.state) : null);

class DucoBoxAirflowCard extends HTMLElement {
  static getStubConfig() { return {}; }

  static getConfigForm() {
    const bool = (name) => ({ name, default: name !== "compact", selector: { boolean: {} } });
    return {
      schema: [
        { name: "device_id", selector: { device: { filter: { integration: "ducobox", model: "BOX" } } } },
        { name: "language", selector: { select: { options: ["nl", "en"] } } },
        ...["animation", "compact", "show_zones", "show_fans", "show_bypass", "show_efficiency"].map(bool),
      ],
    };
  }

  setConfig(config) {
    this._config = { animation: true, show_zones: true, show_fans: true, show_bypass: true, show_efficiency: true, ...config };
    this._signature = this._registry = null;
    if (!this.shadowRoot) {
      this.attachShadow({ mode: "open" });
      this.shadowRoot.addEventListener("click", (e) => {
        const id = e.target.closest("[data-entity]")?.dataset.entity;
        if (id) this.dispatchEvent(new CustomEvent("hass-more-info", { detail: { entityId: id }, bubbles: true, composed: true }));
      });
      this._observer = new IntersectionObserver(([e]) => this._pause(!e.isIntersecting));
    }
    if (this._hass) this.hass = this._hass;
  }

  connectedCallback() { this._observer?.observe(this); }
  disconnectedCallback() { this._observer?.disconnect(); }
  getCardSize() { return 6; }
  _pause(hidden) { this._hidden = hidden; this.shadowRoot.querySelector("svg.flow")?.[hidden ? "pauseAnimations" : "unpauseAnimations"](); }

  set hass(hass) {
    this._hass = hass;
    if (!this._config) return;
    const ids = Object.values(hass.entities).filter((e) => e.platform === "ducobox").map((e) => e.entity_id).sort();
    const key = ids.join();
    if (key !== this._key || !this._registry) {
      this._key = key;
      this._registry = [];
      // unique_id is stable when entities are renamed; it is only in the extended registry
      hass.callWS({ type: "config/entity_registry/get_entries", entity_ids: ids }).then((r) => {
        this._registry = Object.values(r).filter(Boolean);
        this._signature = null;
        this._render();
      }, () => { this._key = null; });
      return;
    }
    this._render();
  }

  // Entities of exactly one DucoBox (config entry)
  _model() {
    const { devices } = this._hass;
    const entryOf = (e) => devices[e.device_id]?.config_entry_id ?? devices[e.device_id]?.primary_config_entry ?? devices[e.device_id]?.config_entries?.[0];
    const boxes = this._registry.filter((e) => e.unique_id.startsWith("box_"));
    const entries = [...new Set(boxes.map(entryOf))];
    const wanted = this._config.device_id ? entryOf({ device_id: this._config.device_id }) : entries.length === 1 ? entries[0] : null;
    if (!wanted) return { error: entries.length > 1 ? "pick" : "none" };
    const mine = this._registry.filter((e) => entryOf(e) === wanted);
    const find = (list, item) => list.find((e) => e.unique_id.startsWith("box_") && e.unique_id.endsWith(`_${item}`))?.entity_id;
    const box = {};
    for (const [role, item] of Object.entries(BOX_ITEMS)) box[role] = this._config.entities?.[role] ?? find(mine, item);
    const zones = {};
    for (const e of mine.filter((e) => e.unique_id.startsWith("vlv_"))) {
      const zone = (zones[e.device_id] ??= { device: devices[e.device_id] });
      const item = e.unique_id.endsWith("_ventilation_state") ? "state" : e.unique_id.split("_").pop();
      if (item !== "state" || e.unique_id.endsWith("_ventilation_state")) zone[item] = e.entity_id;
    }
    const nodeOf = (z) => Number(z.device.name.match(/\d+/)?.[0] ?? 0);
    return { box, zones: Object.values(zones).sort((a, b) => nodeOf(a) - nodeOf(b)) };
  }

  _render() {
    const hass = this._hass, cfg = this._config, m = this._model();
    const t = TEXT[cfg.language ?? (hass.language?.startsWith("nl") ? "nl" : "en")] ?? TEXT.en;
    const state = (id) => (id ? hass.states[id] : undefined);
    const show = (id, unit) => {
      const s = state(id);
      if (!s || ["unknown", "unavailable"].includes(s.state)) return "---";
      const n = num(s);
      return n === null ? s.state : `${hass.formatEntityState ? hass.formatEntityState(s).replace(/\s*[^\d.,\-\s]+$/, "") : n}${unit ?? ""}`;
    };
    const used = m.error ? [] : [...Object.values(m.box), ...m.zones.flatMap((z) => [z.actl, z.trgt, z.state])];
    const signature = JSON.stringify([m.error, used.map((id) => [id, state(id)?.state]), m.zones?.map((z) => z.device.name_by_user ?? z.device.name), hass.language]);
    if (signature === this._signature) return;
    this._signature = signature;
    if (m.error) {
      this.shadowRoot.innerHTML = `<ha-card><div style="padding:16px">${t[m.error]}</div></ha-card>`;
      return;
    }

    const still = !cfg.animation || matchMedia("(prefers-reduced-motion: reduce)").matches;
    const speed = { sup: num(state(m.box.supfan)), oda: num(state(m.box.supfan)), eta: num(state(m.box.exhfan)), eha: num(state(m.box.exhfan)) };
    const now = performance.now() / 1000;
    // speed follows the fan percentage; unknown or stopped means no particles
    const dots = (path, pct, color) => {
      if (still || !(pct > 0)) return "";
      const dur = 6 - Math.min(pct, 100) * 0.045;
      return [0, 1].map((i) => `<circle r="4.5" fill="${color}"><animateMotion dur="${dur}s" begin="-${(now % dur) + (i * dur) / 2}s" repeatCount="indefinite" path="${path}"/></circle>`).join("");
    };
    const icon = (path, x, y, size = 34) => `<path d="${path}" transform="translate(${x - size / 2} ${y - size / 2}) scale(${size / 24})"/>`;
    const node = (role, x, y, iconPath) => `<g class="node" data-entity="${esc(m.box[role] ?? "")}" style="--c:var(--c-${role})">
      <circle cx="${x}" cy="${y}" r="80"/>${icon(iconPath, x, y - 46)}
      <text x="${x}" y="${y - 8}" class="code">${role.toUpperCase()}</text>
      <text x="${x}" y="${y + 20}" class="val">${esc(show(m.box[role], " °C"))}</text>
      ${t.desc[role].map((line, i) => `<text x="${x}" y="${y + 42 + i * 16}" class="sub">${line}</text>`).join("")}</g>`;

    const zones = cfg.show_zones ? m.zones : [];
    const zoneY = zones.map((_, i) => 150 + (i - (zones.length - 1) / 2) * 120);
    const top = Math.min(0, ...zoneY.map((y) => y - 56)), bottom = Math.max(476, ...zoneY.map((y) => y + 56));
    const zoneSvg = zones.map((z, i) => {
      const y = zoneY[i];
      const path = `M590 150 C622 150 606 ${y} 640 ${y}`;
      const custom = cfg.zones?.[i] ?? {};
      const full = custom.name ?? (z.device.name_by_user ?? z.device.name).replace(/^DucoBox node - /, "");
      const [, title, rest] = full.match(/^(Zone \d+)\s*-\s*(.+)$/i) ?? [null, custom.name ?? `${t.zone} ${i + 1}`, custom.name ? "" : full];
      const short = (v) => esc(v.length > 16 ? v.slice(0, 15) + "…" : v);
      const flow = state(z.actl) ? z.actl : z.trgt;
      const mode = state(z.state)?.state;
      const known = mode && !["unknown", "unavailable"].includes(mode);
      return `<path class="pipe" style="--c:var(--c-sup)" d="${path}"/><circle cx="640" cy="${y}" r="5" style="fill:var(--c-sup)"/>${dots(path, num(state(flow)), "var(--c-sup)")}
        <g class="node zone" style="--c:var(--c-sup)" data-entity="${esc(flow ?? z.state ?? "")}"><rect x="640" y="${y - 48}" width="140" height="96" rx="14"/>
        ${icon((custom.icon ? custom.icon === "bed" : /slaap|bed|sleep/i.test(full)) ? ICON.bed : ICON.sofa, 660, y - 20, 26)}
        <text x="680" y="${y - 22}" class="ztitle">${short(title)}</text>
        <text x="680" y="${y - 3}" class="zname">${short(rest)}</text>
        <text x="680" y="${y + 20}" class="val">${esc(show(flow, " %"))}</text>
        <text x="680" y="${y + 39}" class="zname">${esc(known ? mode : "")}</text></g>`;
    }).join("");

    const [oda, sup, eta] = ["oda", "sup", "eta"].map((r) => num(state(m.box[r])));
    // only meaningful while heating, with enough temperature difference
    const raw = oda !== null && sup !== null && eta !== null && eta - oda >= 5 ? (sup - oda) / (eta - oda) * 100 : null;
    const eff = raw !== null && raw >= 0 && raw <= 100 ? `${Math.round(raw)} %` : "---";
    const effBox = cfg.show_efficiency ? `<path class="link" d="M300 84 V178"/><g class="node eff" data-entity="${esc(m.box.sup ?? "")}">
      <rect x="212" y="4" width="176" height="80" rx="14"/>${icon(ICON.leaf, 240, 44, 36)}
      <text x="322" y="34" class="zname">${t.eff}</text><text x="322" y="66" class="effval">${eff}</text></g>` : "";

    const tile = (id, label, value, extra, path, color) => `<div class="tile" data-entity="${esc(id ?? "")}" style="--c:${color}">
      <svg viewBox="0 0 24 24"><path d="${path}"/></svg><div><span>${label}</span><b>${esc(value)}</b>${extra ? ` <small>(${esc(extra)})</small>` : ""}</div></div>`;
    const rpm = (id) => (num(state(id)) === null ? "" : `${num(state(id))} rpm`);
    const tiles = [
      cfg.show_fans && tile(m.box.supfan, t.supfan, show(m.box.supfan, " %"), rpm(m.box.suprpm), ICON.fan, "var(--c-oda)"),
      cfg.show_fans && tile(m.box.exhfan, t.exhfan, show(m.box.exhfan, " %"), rpm(m.box.exhrpm), ICON.fan, "var(--c-eha)"),
      cfg.show_bypass && m.box.bypass && tile(m.box.bypass, t.bypass, show(m.box.bypass), "", ICON.bypass, "var(--primary-text-color)"),
    ].filter(Boolean).join("");

    const chevrons = (role, x, y, text) => `<text x="${x}" y="${y}" class="chev" style="fill:var(--c-${role})">${text}</text>`;
    // crossed arrows, cold blue on the left and warm orange on the right
    const exchanger = `<defs><linearGradient id="hx" gradientUnits="userSpaceOnUse" x1="250" y1="0" x2="350" y2="0">
        <stop offset=".3" style="stop-color:var(--c-oda)"/><stop offset=".7" style="stop-color:var(--c-sup)"/></linearGradient></defs>
      <g class="hx" stroke="url(#hx)"><path d="M254 222 H272 C298 222 302 262 328 262 H344"/><path d="M256 262 H272 C298 262 302 222 328 222 H344"/>
        <path d="M335 213 L346 222 L335 231"/><path d="M265 253 L254 262 L265 271"/></g>`;

    this.shadowRoot.innerHTML = `<style>
      ha-card{padding:12px;overflow:hidden} .flow{width:100%;height:auto;display:block}
      .pipe,.link{fill:none;stroke:var(--c,var(--divider-color,#888));stroke-width:3;stroke-linecap:round}
      .node{cursor:pointer;fill:var(--c)} .node>circle,.node>rect{fill:var(--ha-card-background,var(--card-background-color,#fff));stroke:var(--c,var(--divider-color,#888));stroke-width:3}
      .zone>rect{stroke-width:2} .eff{fill:#66d17a} text{fill:var(--primary-text-color);text-anchor:middle;font-family:var(--ha-font-family-body,sans-serif)}
      .code{font-size:23px;font-weight:700} .val{font-size:22px;font-weight:600} .sub{font-size:13px;fill:var(--secondary-text-color)}
      .ztitle{font-size:15px;font-weight:700;text-anchor:start} .zone .zname{font-size:12px;text-anchor:start} .zone .val{font-size:17px;text-anchor:start}
      .zname{font-size:14px;fill:var(--secondary-text-color)} .effval{font-size:28px;font-weight:700;fill:#66d17a}
      .chev{font-size:24px;font-weight:700;letter-spacing:-2px} .hx{fill:none;stroke-width:7;stroke-linecap:round;stroke-linejoin:round}
      .tiles{display:flex;flex-wrap:wrap;margin-top:8px;border:1px solid var(--divider-color,#888);border-radius:14px}
      .tile{flex:1 1 150px;display:flex;gap:10px;align-items:center;padding:10px 12px;cursor:pointer;color:var(--primary-text-color)}
      .tile svg{width:32px;height:32px;fill:var(--c);flex:none} .tile span{display:block;font-size:13px;color:var(--secondary-text-color)} .tile b{font-size:18px} .tile small{color:var(--secondary-text-color)}
      .compact .sub,.compact .chev{display:none} .compact .tile{padding:4px 8px} .compact .flow{max-width:440px;margin:auto}
    </style><ha-card class="${cfg.compact ? "compact" : ""}">
      <svg class="flow" viewBox="0 ${top} ${zones.length ? 784 : 600} ${bottom - top}">
        ${Object.entries(PATHS).map(([r, d]) => `<path class="pipe" style="--c:var(--c-${r})" d="${d}"/>${dots(d, speed[r], `var(--c-${r})`)}`).join("")}
        ${chevrons("oda", 198, 134, "›››")}${chevrons("sup", 402, 134, "›››")}${chevrons("eta", 402, 374, "‹‹‹")}${chevrons("eha", 198, 374, "‹‹‹")}
        ${effBox}
        <g class="node" style="--c:var(--c-oda)"><circle cx="300" cy="270" r="92"/></g>${exchanger}
        <text x="300" y="307" class="code">DucoBox</text><text x="300" y="334" class="code">WTW</text>
        ${node("oda", 90, 150, ICON.cloud)}${node("sup", 510, 150, ICON.sup)}${node("eha", 90, 390, ICON.cloudout)}${node("eta", 510, 390, ICON.eta).replace("translate(", "translate(1020 0) scale(-1 1) translate(")}
        ${zoneSvg}
      </svg>${tiles ? `<div class="tiles">${tiles}</div>` : ""}</ha-card>`;
    for (const [role, color] of Object.entries(COLORS)) this.style.setProperty(`--c-${role}`, cfg.colors?.[role] ?? color);
    if (this._hidden) this._pause(true);
  }
}

customElements.define("ducobox-airflow-card", DucoBoxAirflowCard);
(window.customCards ??= []).push({ type: "ducobox-airflow-card", name: "DucoBox Airflow Card", description: "Luchtstromen van je DucoBox WTW", preview: true });
