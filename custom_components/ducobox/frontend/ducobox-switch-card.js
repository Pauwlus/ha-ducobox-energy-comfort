// DucoBox Switch Card: the Duco control switch, linked to one sensor.
const TEXT = {
  nl: { auto: "Automatisch", demand: "Vraaggestuurd", low: "Laagstand", mid: "Middenstand", high: "Hoogstand", away: "Afwezig", home: "Hele woning", perm: "Permanent", temp: "Tijdelijk", left: "resterend · tot", co2: "CO2", rh: "Vocht", level: "Niveau", pick: "Kies een CO2- of vochtsensor in de kaartinstellingen", off: "Niet beschikbaar" },
  en: { auto: "Automatic", demand: "Demand controlled", low: "Low", mid: "Medium", high: "High", away: "Away", home: "Whole home", perm: "Permanent", temp: "Temporary", left: "left · until", co2: "CO2", rh: "Humidity", level: "Level", pick: "Select a CO2 or humidity sensor in the card settings", off: "Unavailable" },
};
const KEYS = { low: [1, 70, 180], mid: [2, 70, 70], high: [3, 180, 70], auto: [0, 180, 180] }; // waves, x, y
const LONG_PRESS = 1200;
const esc = (v) => String(v).replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`);
const waves = (cx, cy, n) => Array.from({ length: n }, (_, i) => {
  const y = cy + (i - (n - 1) / 2) * 13;
  return `<path class="wave" d="M${cx - 22} ${y + 3} C${cx - 12} ${y - 9} ${cx - 4} ${y - 3} ${cx + 2} ${y + 1} S${cx + 16} ${y + 6} ${cx + 22} ${y - 5}"/>`;
}).join("");

class DucoBoxSwitchCard extends HTMLElement {
  static getStubConfig() { return {}; }

  static getConfigForm() {
    const bool = (name) => ({ name, default: true, selector: { boolean: {} } });
    return {
      schema: [
        { name: "device_id", selector: { device: { filter: [{ integration: "ducobox", model: "UCCO2" }, { integration: "ducobox", model: "UCRH" }] } } },
        { name: "name", selector: { text: {} } },
        { name: "size", selector: { select: { options: ["normal", "small"] } } },
        { name: "language", selector: { select: { options: ["nl", "en"] } } },
        ...["show_countdown", "show_sensor", "show_level", "allow_away"].map(bool),
      ],
    };
  }

  setConfig(config) {
    this._config = { show_countdown: true, show_sensor: true, show_level: true, allow_away: true, ...config };
    this._built = false;
    this.toggleAttribute("small", this._config.size === "small");
    if (!this.shadowRoot) this.attachShadow({ mode: "open" });
    if (this._hass) this.hass = this._hass;
  }

  connectedCallback() { this._tick = setInterval(() => this._countdown(), 1000); }
  disconnectedCallback() { clearInterval(this._tick); clearTimeout(this._press); }
  getCardSize() { return this._config?.size === "small" ? 3 : 6; }
  getGridOptions() { return this._config?.size === "small" ? { columns: 6, min_columns: 3 } : { columns: 12, min_columns: 6 }; }

  set hass(hass) {
    this._hass = hass;
    if (this._config) this._update();
  }

  // the ventilation select of the chosen sensor, and of the zone or box it is associated with
  _find() {
    const { entities, devices, states } = this._hass;
    const selects = Object.values(entities)
      .filter((e) => e.platform === "ducobox" && e.entity_id.startsWith("select.") && states[e.entity_id]?.attributes.node_type)
      .map((e) => ({ id: e.entity_id, device: e.device_id, entry: devices[e.device_id]?.config_entry_id ?? devices[e.device_id]?.config_entries?.[0], state: states[e.entity_id] }));
    const own = selects.find((s) => s.device === this._config.device_id);
    if (!own) return null;
    const asso = own.state.attributes.asso;
    const target = selects.find((s) => s.entry === own.entry && s.state.attributes.node === asso) ?? own;
    return { own, target };
  }

  get _text() {
    return TEXT[this._config.language ?? (this._hass.language?.startsWith("nl") ? "nl" : "en")] ?? TEXT.en;
  }

  _build() {
    const keys = Object.entries(KEYS).map(([key, [n, x, y]]) => `<g class="key" data-key="${key}" role="button" tabindex="0" aria-label="${this._text[key]}">
      <rect x="${x - 55}" y="${y - 55}" width="110" height="110" fill="transparent"/>
      <circle class="glow" cx="${x}" cy="${y}" r="47"/><circle class="track" cx="${x}" cy="${y}" r="51"/><circle class="ring" cx="${x}" cy="${y}" r="51" transform="rotate(-90 ${x} ${y})"/>
      ${n ? waves(x, y, n) : `<text x="${x}" y="${y + 8}">AUTO</text>`}</g>`).join("");
    this.shadowRoot.innerHTML = `<style>
      :host{display:block} ha-card{padding:16px;text-align:center}
      .title{text-align:left;font-weight:700;font-size:17px;margin-bottom:12px}
      svg{display:block;width:100%;max-width:280px;margin:auto;touch-action:manipulation;user-select:none;-webkit-user-select:none;-webkit-touch-callout:none}
      .key{cursor:pointer;--c:#6b6b70;outline:none} .key:focus-visible .glow{opacity:.3;fill:#fff}
      .wave{fill:none;stroke:var(--c);stroke-width:5;stroke-linecap:round} text{fill:var(--c);font:700 22px sans-serif;text-anchor:middle}
      .glow{fill:var(--c);opacity:0} .active .glow,.pending .glow{opacity:.15} .key:active .glow{opacity:.3;fill:#fff} .pending{--c:#bbb}
      .track,.ring{fill:none;stroke-width:5;stroke-linecap:round;display:none} .track{stroke:#333338} .ring{stroke:#fff} .timing .track,.timing .ring{display:inline}
      .state{font-size:21px;font-weight:700;margin-top:14px} .sub{color:var(--secondary-text-color);font-size:13px} .time{font-size:32px;font-weight:700}
      .foot{display:flex;justify-content:space-around;border-top:1px solid var(--divider-color,#888);margin-top:14px;padding-top:12px;font-size:14px}
      :host([small]){max-width:200px;margin:auto;width:100%}
      :host([small]) ha-card{padding:8px} :host([small]) svg{max-width:140px} :host([small]) .title{font-size:13px;margin-bottom:6px;text-align:center}
      :host([small]) .state{font-size:14px;margin-top:6px} :host([small]) .time{font-size:18px} :host([small]) .sub{font-size:11px}
      :host([small]) .foot{flex-wrap:wrap;gap:2px 8px;margin-top:6px;padding-top:6px;font-size:11px}
      [hidden]{display:none}
    </style><ha-card><div class="title"></div>
      <svg viewBox="0 0 250 250"><rect width="250" height="250" rx="24" fill="#000"/><path d="M125 18 V232 M18 125 H232" stroke="#2c2c30" stroke-width="2"/>${keys}</svg>
      <div class="state"></div><div class="time" hidden></div><div class="sub"></div><div class="foot"></div></ha-card>`;
    for (const key of this.shadowRoot.querySelectorAll(".key")) {
      const name = key.dataset.key;
      let held = false;
      key.addEventListener("pointerdown", (e) => {
        if (e.button) return;
        held = false;
        this._press = setTimeout(() => { held = true; this._pressed(name, true); }, LONG_PRESS);
      });
      key.addEventListener("pointerup", () => { clearTimeout(this._press); if (!held) this._pressed(name, false); });
      for (const type of ["pointerleave", "pointercancel"]) key.addEventListener(type, () => clearTimeout(this._press));
      key.addEventListener("contextmenu", (e) => e.preventDefault());
      key.addEventListener("keydown", (e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); this._pressed(name, e.shiftKey); } });
    }
    this._built = true;
  }

  // short press: temporary. long press: permanent. long press on low twice: away.
  _pressed(key, long) {
    const found = this._find();
    if (!found) return;
    const state = found.target.state.state;
    const level = KEYS[key][0];
    let option;
    if (state === "EMPT" || key === "auto") option = "AUTO";
    else if (!long) option = state.startsWith("CNT") ? "AUTO" : `MAN${level}`;
    else option = key === "low" && state === "CNT1" && this._config.allow_away ? "EMPT" : `CNT${level}`;
    navigator.vibrate?.(long ? 60 : 20);
    this._pending = { key: option === "AUTO" ? "auto" : key, option, until: Date.now() + 8000 };
    this._update();
    this._hass.callService("select", "select_option", { entity_id: found.target.id, option }).catch(() => { this._pending = null; this._update(); });
  }

  _update() {
    if (!this._built) this._build();
    const $ = (s) => this.shadowRoot.querySelector(s);
    const t = this._text, found = this._find();
    if (!found) {
      $(".title").textContent = this._config.name ?? "DucoBox";
      $(".state").textContent = ""; $(".foot").innerHTML = ""; $(".sub").textContent = t.pick; $(".time").hidden = true;
      return;
    }
    const { own, target } = found, attr = target.state.attributes, state = target.state.state;
    const device = this._hass.devices[own.device];
    $(".title").textContent = this._config.name || (device.name_by_user ?? device.name).replace(/^DucoBox node - /, "");

    const match = state.match(/^(MAN|CNT)([123])/);
    const active = state === "EMPT" ? "low" : match ? ["low", "mid", "high"][match[2] - 1] : state.startsWith("AUT") ? "auto" : null;
    const color = state === "EMPT" ? "#21e6e6" : match?.[1] === "CNT" ? "#ff2fd0" : "#ffffff";
    if (this._pending && (this._pending.option === state || Date.now() > this._pending.until)) this._pending = null;
    for (const key of this.shadowRoot.querySelectorAll(".key")) {
      const isActive = key.dataset.key === active;
      key.classList.toggle("active", isActive);
      key.classList.toggle("pending", !isActive && key.dataset.key === this._pending?.key);
      key.style.setProperty("--c", isActive ? color : "");
      if (!isActive) key.classList.remove("timing");
    }
    const label = state === "EMPT" ? t.away : active === "auto" ? t.auto : active ? t[active] : t.off;
    $(".state").textContent = label;
    $(".state").style.color = active && color !== "#ffffff" ? color : "var(--primary-text-color)";
    this._sub = state === "EMPT" ? t.home : match?.[1] === "CNT" ? t.perm : match ? t.temp : active === "auto" ? t.demand : "";

    const info = own.state.attributes, foot = [];
    if (this._config.show_sensor) {
      if (info.node_type === "UCCO2" && info.co2 != null) foot.push(`${t.co2} ${info.co2} ppm`);
      if (info.node_type === "UCRH" && info.rh != null) foot.push(`${t.rh} ${Math.round(info.rh)} %`);
    }
    // the box itself reports actl 0, so show its target level
    const level = attr.node_type === "BOX" ? attr.trgt ?? attr.actl : attr.actl;
    if (this._config.show_level && level != null) foot.push(`${t.level} ${level} %`);
    $(".foot").innerHTML = foot.map((f) => `<span>${esc(f)}</span>`).join("");
    $(".foot").hidden = !foot.length;

    // cntdwn is taken to be in seconds; it is only refreshed at each poll, so count down locally
    const seconds = match?.[1] === "MAN" ? Number(attr.cntdwn) || 0 : 0;
    const id = `${target.id}|${state}|${seconds}`;
    if (id !== this._timerId) {
      this._timerId = id;
      this._timer = seconds ? { key: active, end: Date.now() + seconds * 1000, total: Math.max(seconds, (attr.manual_timeout ?? 0) * 60) } : null;
    }
    this._countdown();
  }

  _countdown() {
    const sub = this.shadowRoot?.querySelector(".sub");
    if (!this._built || !this._hass || !sub || !this._find()) return;
    const time = this.shadowRoot.querySelector(".time");
    const left = this._timer ? Math.max(0, Math.round((this._timer.end - Date.now()) / 1000)) : 0;
    const show = this._config.show_countdown && left > 0;
    time.hidden = !show;
    sub.textContent = this._sub;
    for (const key of this.shadowRoot.querySelectorAll(".key")) key.classList.toggle("timing", show && key.dataset.key === this._timer.key);
    if (!show) return;
    const pad = (n) => String(n).padStart(2, "0");
    time.textContent = left >= 3600 ? `${Math.floor(left / 3600)}:${pad(Math.floor(left / 60) % 60)}:${pad(left % 60)}` : `${pad(Math.floor(left / 60))}:${pad(left % 60)}`;
    const end = new Date(this._timer.end);
    sub.textContent = `${this._text.left} ${pad(end.getHours())}:${pad(end.getMinutes())}`;
    const length = 2 * Math.PI * 51;
    this.shadowRoot.querySelector(".timing .ring").style.strokeDasharray = `${length * Math.min(1, left / this._timer.total)} ${length}`;
  }
}

customElements.define("ducobox-switch-card", DucoBoxSwitchCard);
(window.customCards ??= []).push({ type: "ducobox-switch-card", name: "DucoBox Switch Card", description: "De Duco-bedieningsknop, gekoppeld aan een sensor", preview: true });
