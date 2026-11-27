const ICONS = {
  layers: '<path d="M12 3 3 8l9 5 9-5-9-5z"/><path d="m3 13 9 5 9-5"/>',
  folder: '<path d="M3 7a2 2 0 0 1 2-2h4l2 2h8a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/>',
  file: '<path d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8z"/><path d="M14 3v5h5"/>',
  chip: '<rect x="6" y="6" width="12" height="12" rx="2"/><rect x="9.5" y="9.5" width="5" height="5" rx="1"/><path d="M9 2v3M15 2v3M9 19v3M15 19v3M2 9h3M2 15h3M19 9h3M19 15h3"/>',
  check: '<path d="m5 12.5 4.5 4.5L19 7.5"/>',
  checkbox: '<path d="m8 12 3 3 6-6"/><rect x="3" y="3" width="18" height="18" rx="4"/>',
  gear: '<circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.7 1.7 0 0 0 .3 1.8l.1.1a2 2 0 1 1-2.8 2.8l-.1-.1a1.7 1.7 0 0 0-1.8-.3 1.7 1.7 0 0 0-1 1.5V21a2 2 0 1 1-4 0v-.1a1.7 1.7 0 0 0-1.1-1.5 1.7 1.7 0 0 0-1.8.3l-.1.1a2 2 0 1 1-2.8-2.8l.1-.1a1.7 1.7 0 0 0 .3-1.8 1.7 1.7 0 0 0-1.5-1H3a2 2 0 1 1 0-4h.1a1.7 1.7 0 0 0 1.5-1.1 1.7 1.7 0 0 0-.3-1.8l-.1-.1a2 2 0 1 1 2.8-2.8l.1.1a1.7 1.7 0 0 0 1.8.3H9a1.7 1.7 0 0 0 1-1.5V3a2 2 0 1 1 4 0v.1a1.7 1.7 0 0 0 1 1.5 1.7 1.7 0 0 0 1.8-.3l.1-.1a2 2 0 1 1 2.8 2.8l-.1.1a1.7 1.7 0 0 0-.3 1.8V9a1.7 1.7 0 0 0 1.5 1H21a2 2 0 1 1 0 4h-.1a1.7 1.7 0 0 0-1.5 1z"/>',
  terminal: '<rect x="3" y="4" width="18" height="16" rx="2"/><path d="m7 9 3 3-3 3M13 15h4"/>',
  search: '<circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/>',
  gpu: '<rect x="2" y="6" width="20" height="12" rx="2"/><circle cx="9" cy="12" r="3"/><path d="M15 10h4M15 14h4"/>',
  cpu: '<rect x="5" y="5" width="14" height="14" rx="2"/><path d="M9 2v3M15 2v3M9 19v3M15 19v3M2 9h3M2 15h3M19 9h3M19 15h3"/>',
  ram: '<rect x="2" y="7" width="20" height="10" rx="1.5"/><path d="M6 11v2M10 11v2M14 11v2M18 11v2M5 17v3M19 17v3"/>',
  monitor: '<rect x="3" y="4" width="18" height="12" rx="2"/><path d="M8 20h8M12 16v4"/>',
  gauge: '<path d="M12 14 16 9"/><path d="M3.5 18a9 9 0 1 1 17 0"/>',
  wave: '<path d="M2 12c2.5-5 5-5 7.5 0s5 5 7.5 0 3.5-3 5-2"/>',
  sliders: '<path d="M4 6h10M18 6h2M4 12h4M12 12h8M4 18h12M20 18h0"/><circle cx="16" cy="6" r="2"/><circle cx="10" cy="12" r="2"/><circle cx="18" cy="18" r="2"/>',
  shield: '<path d="M12 3 4 6v6c0 4.5 3.4 8.3 8 9 4.6-.7 8-4.5 8-9V6z"/><path d="M12 8v5M12 16h0"/>',
  globe: '<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c2.5 2.6 3.8 5.6 3.8 9s-1.3 6.4-3.8 9c-2.5-2.6-3.8-5.6-3.8-9S9.5 5.6 12 3z"/>',
  reload: '<path d="M20 12a8 8 0 1 1-2.3-5.7L20 8.6"/><path d="M20 3v5.6h-5.6"/>',
  film: '<rect x="3" y="4" width="18" height="16" rx="2"/><path d="M7 4v16M17 4v16M3 9h4M3 15h4M17 9h4M17 15h4"/>',
  music: '<path d="M9 18V5l11-2v13"/><circle cx="6" cy="18" r="3"/><circle cx="17" cy="16" r="3"/>',
  rocket: '<path d="M5 15c-1.5 1.5-2 4-2 6 2 0 4.5-.5 6-2"/><path d="M9 15 6 12c2-5 6.5-9 15-9 0 8.5-4 13-9 15z"/><circle cx="15" cy="9" r="1.5"/>',
  wrench: '<path d="M14.7 6.3a4 4 0 0 0 5 5l-9.4 9.4a2.1 2.1 0 0 1-3-3z"/><path d="M14.7 6.3 18 3l3 3-3.3 3.3"/>',
  news: '<rect x="3" y="4" width="18" height="16" rx="2"/><path d="M7 8h10M7 12h10M7 16h6"/>',
  clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
  lock: '<rect x="5" y="11" width="14" height="10" rx="2"/><path d="M8 11V8a4 4 0 0 1 8 0v3"/>',
  power: '<path d="M12 3v9"/><path d="M6.3 6.3a8 8 0 1 0 11.4 0"/>',
  download: '<path d="M12 4v11m0 0-4-4m4 4 4-4M5 20h14"/>',
  dot: '<circle cx="12" cy="12" r="3"/>',
  trophy: '<path d="M8 4h8v5a4 4 0 0 1-8 0z"/><path d="M8 6H5a3 3 0 0 0 3 4M16 6h3a3 3 0 0 1-3 4M12 13v4M8 21h8M9 17h6"/>',
  fork: '<circle cx="6" cy="5" r="2"/><circle cx="18" cy="5" r="2"/><circle cx="12" cy="19" r="2"/><path d="M6 7v2a3 3 0 0 0 3 3h6a3 3 0 0 0 3-3V7M12 12v5"/>',
  star: '<path d="m12 3 2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1-4.4-4.3 6.1-.9z"/>',
  spark: '<path d="M12 3v4M12 17v4M3 12h4M17 12h4M6 6l2.5 2.5M15.5 15.5 18 18M6 18l2.5-2.5M15.5 8.5 18 6"/>',
  external: '<path d="M14 4h6v6M20 4l-9 9"/><path d="M19 14v5a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V6a1 1 0 0 1 1-1h5"/>'
};
const icon = (n, cls = 'ic') => `<svg class="${cls}" viewBox="0 0 24 24">${ICONS[n] || ''}</svg>`;
function paintIcons(root = document) {
  root.querySelectorAll('svg[data-ic]').forEach((el) => { el.setAttribute('viewBox', '0 0 24 24'); el.innerHTML = ICONS[el.dataset.ic] || ''; });
}
const $ = (id) => document.getElementById(id);
const $$ = (sel) => document.querySelectorAll(sel);
const asset = (p) => (p?.startsWith('assets/') ? '../' + p : p);
const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const IS_ELECTRON = !!window.victoryHub;
const repoOf = (url) => (/github\.com\/([^/]+\/[^/#?]+?)(?:\.git)?\/?$/i.exec(url || '')?.[1] || '').toLowerCase();
const gpuVendor = (g = '') => (/nvidia|geforce|rtx|gtx/i.test(g) ? 'NVIDIA' : /amd|radeon/i.test(g) ? 'AMD' : /intel|arc/i.test(g) ? 'Intel' : '');
function ago(iso) {
  const s = (Date.now() - Date.parse(iso)) / 1000;
  if (!Number.isFinite(s)) return '';
  if (s < 90) return t('time.now');
  if (s < 3600) return t('time.min', { n: Math.round(s / 60) });
  if (s < 86400) return t('time.h', { n: Math.round(s / 3600) });
  return t('time.d', { n: Math.round(s / 86400) });
}
const fmtK = (n) => (n >= 1000 ? (n / 1000).toFixed(n >= 10000 ? 0 : 1) + 'k' : String(n ?? 0));

/* ---------------- mock navigateur (dev UI, sans Electron). ?first=1 = premier lancement ---------------- */
const api = window.victoryHub || (() => {
  const first = /first=1/.test(location.search);
  let cfg = { root: '', gameDir: first ? '' : 'D:\\Games\\GTA VI', gameExeName: 'game_scarlett_master.exe', presetId: 'series-s-med', customPreset: null, onboarded: !first, lang: /lang=fr/.test(location.search) ? 'fr' : 'en', ghQueries: ['victory language:rust'], rpc: true };
  const hub = { active: first ? '' : 'VIctory-Belobug-AMD', versions: first ? [] : [
    { name: 'VIctory-Belobug-AMD', preset: 'series-s-med', build: 'release', shadersDone: true, url: 'https://github.com/Belobug/VIctory-Belobug-AMD', path: 'C:\\VictoryHub\\versions\\VIctory-Belobug-AMD' },
    { name: 'ztrx', preset: 'series-s-perf', build: 'release', shadersDone: false, url: 'https://github.com/Zettrox/ztrx', path: 'C:\\VictoryHub\\versions\\ztrx' }
  ] };
  const stateJson = () => JSON.stringify({ hub, gpu: 'AMD Radeon RX 7900 XTX', prereqs: { git: true, cargo: true, msvc: false }, known: [{ label: 'Belobug/VIctory-Belobug-AMD', url: 'https://github.com/Belobug/VIctory-Belobug-AMD' }] });
  let gameOn = false, seen = false, logCb = () => {};
  return {
    getPresets: () => fetch('../presets.json').then((r) => r.json()),
    getTracker: () => fetch('../tracker.json').then((r) => r.json()).then((j) => ({ ...j, source: 'local' })),
    getSuggestions: () => fetch('../dev/suggest-sample.json').then((r) => r.json()).catch(() => ({ top: [], forks: [], search: [], errors: ['mock'] })),
    stateCached: async () => stateJson(),
    getConfig: async () => cfg,
    saveConfig: async (c) => (cfg = c),
    pickPath: async () => 'C:\\Example',
    detectGame: async () => new Promise((r) => setTimeout(() => r(['D:\\XboxGames\\Grand Theft Auto VI\\Content']), 600)),
    sysInfo: async () => ({ cpu: 'AMD Ryzen 7 7800X3D 8-Core Processor', threads: 16, ramGB: 32, freeGB: 14.2, os: 'Windows 10.0.26100' }),
    gameStatus: async () => {
      if (!gameOn) return { running: false };
      const fps = 19 + Math.random() * 6;
      return { running: true, memMB: 6200 + Math.round(Math.random() * 400), freeGB: 12.4, perf: { fps: +fps.toFixed(0), ms: +(1000 / fps).toFixed(1), draws: 3300 + Math.round(Math.random() * 700) } };
    },
    killGame: async () => { gameOn = false; return true; },
    rpc: async (s, info) => console.log('[rpc]', s, info || ''),
    ready: () => {},
    run: async (action) => {
      if (action === 'state') return { code: 0, stdout: stateJson() };
      if (action === 'launch') {
        logCb({ stream: 'stdout', line: "[INFO] Lancement de 'VIctory-Belobug-AMD' (--console series-s)..." });
        setTimeout(() => { gameOn = true; seen = true; }, 2200);
        return new Promise((r) => { const iv = setInterval(() => { if (seen && !gameOn) { clearInterval(iv); seen = false; r({ code: 0, stdout: '' }); } }, 400); });
      }
      return new Promise((r) => setTimeout(() => r({ code: 0, stdout: '' }), 1200));
    },
    cancel: async () => true,
    openUrl: async (u) => window.open(u),
    getGithubInfo: async () => ({ fullName: 'Belobug/VIctory-Belobug-AMD', stars: 3725, pushedAt: '2026-11-26', desc: 'VIctory fork for AMD Radeon.' }),
    scanLocal: async () => new Promise((r) => setTimeout(() => r(['C:\\VictoryHub\\versions\\VIctory-Belobug-AMD', 'D:\\Dev\\victory-fork']), 600)),
    onLog: (cb) => { logCb = cb; return () => {}; }
  };
})();

const state = { presetsData: null, config: null, hubState: null, tracker: null, sys: null, sugg: null, sgTab: 'top', selectedVersion: '', running: false, view: 'home', game: null };

/* ---------------- slides ---------------- */
const SLIDE_IMG = ['../assets/preset-1.jpg', '../assets/preset-2.jpg', '../assets/preset-3.jpg', '../assets/preset-4.jpg'];
const SLIDE_MS = 7000;
const slider = { i: 0, timer: null, paused: false };
function buildSlides() {
  $('hero-slides').innerHTML = SLIDE_IMG.map((img) => `<div class="slide" style="background-image:url('${img}')"></div>`).join('');
  $('slide-dots').innerHTML = SLIDE_IMG.map((_, i) => `<button class="dot" data-i="${i}"><i></i></button>`).join('');
  $('slide-dots').style.setProperty('--dur', SLIDE_MS + 'ms');
  $$('.dot').forEach((d) => (d.onclick = () => goSlide(+d.dataset.i)));
  goSlide(0);
}
function slideText() {
  $('hero-kicker').textContent = t(`slide.${slider.i}.k`);
  $('hero-title').textContent = t(`slide.${slider.i}.t`);
}
function goSlide(i) {
  slider.i = (i + SLIDE_IMG.length) % SLIDE_IMG.length;
  $$('.slide').forEach((el, k) => el.classList.toggle('on', k === slider.i));
  $$('.dot').forEach((el, k) => {
    el.classList.toggle('on', k === slider.i);
    const bar = el.querySelector('i'); bar.style.animation = 'none'; void bar.offsetWidth; bar.style.animation = '';
  });
  slideText();
  clearTimeout(slider.timer);
  if (!slider.paused) slider.timer = setTimeout(() => goSlide(slider.i + 1), SLIDE_MS);
}
function togglePause() {
  slider.paused = !slider.paused;
  $('ico-pause').classList.toggle('hidden', slider.paused);
  $('ico-play').classList.toggle('hidden', !slider.paused);
  $('slide-dots').classList.toggle('paused', slider.paused);
  if (slider.paused) clearTimeout(slider.timer); else goSlide(slider.i);
}

/* ---------------- navigation ---------------- */
function showView(v) {
  state.view = v;
  $$('.view').forEach((el) => el.classList.toggle('active', el.id === 'view-' + v));
  $$('.nav-link[data-view], .top-icon[data-view]').forEach((el) => el.classList.toggle('active', el.dataset.view === v));
  $('scroller').scrollTop = 0;
  updateTopbar();
  if (v === 'settings') fillSettings();
  if (v === 'logs') $('log-box').scrollTop = $('log-box').scrollHeight;
  if (v === 'portwatch') mountPortwatch();
  if (v === 'tracker') renderTracker();
}
function updateTopbar() { $('topbar').classList.toggle('solid', state.view !== 'home' || $('scroller').scrollTop > 40); }

/* ---------------- journal / overlay ---------------- */
function setLoading(flag, text) {
  state.running = flag;
  $('loading-text').textContent = text || t('op.loading');
  $('loading-line').textContent = '';
  $('loading-overlay').classList.toggle('hidden', !flag);
}
const PERF_LOG_RE = /([\d.]+) fps, ([\d.]+) ms\/frame.*?([\d.]+) draws\/frame/;
function logLine(text, isErr = false) {
  const box = $('log-box');
  const div = document.createElement('div');
  div.className = isErr || text.startsWith('[ERR') ? 'err' : text.startsWith('[ OK') ? 'ok' : text.startsWith('[INFO') ? 'info' : text.startsWith('[WARN') ? 'wrn' : '';
  div.textContent = text;
  box.appendChild(div);
  if (box.childElementCount > 4000) box.firstElementChild.remove();
  box.scrollTop = box.scrollHeight;
  if (state.game) {
    if (text.trim()) $('boot-line').textContent = text;
    const ig = $('ig-log'); ig.appendChild(div.cloneNode(true)); ig.scrollTop = ig.scrollHeight;
    const m = PERF_LOG_RE.exec(text); // le moteur logue aussi ses mesures toutes les 5 s
    if (m) pushPerf({ fps: +m[1], ms: +m[2], draws: +m[3] });
  }
  if (!state.running) return;
  if (text.trim()) $('loading-line').textContent = text;
  if (text.includes('[INFO]')) {
    if (text.includes('Clonage')) $('loading-text').textContent = t('op.clone');
    else if (text.includes('Compilation')) $('loading-text').textContent = t('op.compile');
    else if (text.includes('shaders')) $('loading-text').textContent = t('op.shadersRun');
  }
}

/* ---------------- données ---------------- */
function getActivePreset() {
  const id = state.config?.presetId || 'series-s-med';
  const list = state.presetsData.presets;
  const p = list.find((x) => x.id === id) || list[1];
  if (p.isCustom && state.config?.customPreset) return { ...p, ...state.config.customPreset };
  return p;
}
const presetById = (id) => state.presetsData.presets.find((x) => x.id === id);
const versions = () => state.hubState?.hub?.versions || [];
const currentVersion = () => versions().find((v) => v.name === state.selectedVersion);
const installedRepos = () => new Set(versions().map((v) => repoOf(v.url)).filter(Boolean));

/* ---------------- preset suggéré (lu sur PortWatch) ---------------- */
function suggestPreset() {
  const pw = state.sugg?.portwatch;
  if (!pw?.efforts?.length) return null;
  const vendor = gpuVendor(state.hubState?.gpu);
  const v = currentVersion();
  let ref = null, why = 'gpu';
  const repo = repoOf(v?.url);
  if (repo) {
    ref = pw.efforts.find((e) => e.repo?.toLowerCase() === repo);
    if (!ref) {
      const fork = (state.sugg.forks || []).find((f) => f.repo.toLowerCase() === repo);
      if (fork) ref = pw.efforts.find((e) => e.repo === fork.parent);
    }
    if (ref?.fps) why = 'version'; else ref = null;
  }
  if (!ref) {
    ref = pw.efforts.filter((e) => e.playable && e.fps > 0 && e.repo && (!vendor || !e.gpu.length || e.gpu.includes(vendor)))
      .sort((a, b) => b.score - a.score || b.stars - a.stars)[0];
  }
  if (!ref) return null;
  const fps = ref.fps;
  const id = fps >= 30 ? 'series-s-console' : fps >= 20 ? 'series-s-med' : fps >= 10 ? 'series-s-perf' : 'ultra-perf';
  const p = presetById(id);
  if (!p) return null;
  const reason = t('sug.reasonFps', { repo: ref.repo || ref.name, fps }) + ' · ' + (why === 'version' ? t('sug.reasonVersion', { repo: ref.repo }) : t('sug.reasonGpu', { gpu: vendor || 'PC' }));
  return { id, preset: p, ref, fps, why, reason };
}

/* ---------------- rendu presets ---------------- */
function presetCard(p, active, suggested) {
  return `<button class="p-card${active ? ' on' : ''}" data-id="${esc(p.id)}">
    ${active ? `<span class="badge">${t('presets.active')}</span>` : ''}
    ${suggested ? `<span class="badge sug">${t('presets.suggested')}</span>` : ''}
    <div class="p-img"><img src="${esc(asset(p.image))}" alt="" loading="lazy" /></div>
    <div class="p-body">
      <span class="kicker">${p.isCustom ? t('presets.custom') : p.console === 'series-x' ? 'SERIES X' : 'SERIES S'}</span>
      <strong>${esc(p.label)}</strong>
      <small>${esc(L(p.fpsHint))}</small>
      ${p.warning ? `<small class="p-warn">${esc(L(p.warning))}</small>` : ''}
    </div>
  </button>`;
}
function renderPresets() {
  const cur = state.config.presetId;
  const sug = suggestPreset();
  const all = state.presetsData.presets;
  $('preset-grid').innerHTML = all.map((p) => presetCard(p, p.id === cur, sug?.id === p.id)).join('');
  const strip = [all.find((p) => p.id === cur), sug && sug.id !== cur ? presetById(sug.id) : null, ...all.filter((p) => p.id !== cur && p.id !== sug?.id)].filter(Boolean).slice(0, 4);
  $('preset-strip').innerHTML = strip.map((p) => presetCard(p, p.id === cur, sug?.id === p.id)).join('');
  $$('.p-card').forEach((el) => (el.onclick = () => selectPreset(el.dataset.id)));

  const banner = $('preset-suggest');
  if (sug) {
    banner.classList.remove('hidden');
    banner.innerHTML = `<span class="tile">${icon('spark')}</span>
      <div><small>${t('sug.readFrom')}</small><strong>${esc(t('sug.preset', { preset: sug.preset.label }))}</strong><small>${esc(sug.reason)}</small></div>
      ${sug.id !== cur ? `<button class="pill-pink sm" id="sug-apply">${t('sug.apply')}</button>` : `<span class="pill-tag ok">${t('presets.active')}</span>`}`;
    const b = $('sug-apply'); if (b) b.onclick = () => selectPreset(sug.id);
  } else banner.classList.add('hidden');
}
async function selectPreset(id) {
  const p = presetById(id);
  if (p?.isCustom) return openCustom();
  state.config = await api.saveConfig({ ...state.config, presetId: id });
  renderAll();
}

/* ---------------- accueil ---------------- */
function setStatus(id, text, sub, cls = '') {
  $(id).textContent = text; $(id).className = cls; $(id + '-sub').textContent = sub || '';
  const tile = $('tile-' + id.slice(3)); if (tile) tile.className = 'tile' + (cls ? ' ' + cls : '');
}
function renderHome() {
  const p = getActivePreset();
  $('feature-title').textContent = p.label;
  $('feature-img').src = asset(p.image);
  $('feature-specs').innerHTML = [
    [t('spec.console'), p.console === 'series-x' ? 'Series X' : 'Series S'],
    [t('spec.scale'), p.scale ? `${Math.round(p.scale * 100)} %` : t('spec.native')],
    ['Smooth Motion', p.smoothMotion ? t('common.yes') : t('common.no')],
    [t('spec.target'), L(p.fpsHint)]
  ].map(([k, v]) => `<li>${k} <b>${esc(v)}</b></li>`).join('');
  const sug = suggestPreset();
  const fs = $('feature-suggest');
  if (sug && sug.id !== state.config.presetId) {
    fs.classList.remove('hidden');
    fs.innerHTML = `${icon('spark')}<span>${esc(t('sug.preset', { preset: '' }))}<b>${esc(sug.preset.label)}</b></span><button class="pill-outline sm" id="fs-apply">${t('sug.apply')}</button>`;
    $('fs-apply').onclick = (e) => { e.stopPropagation(); selectPreset(sug.id); };
  } else fs.classList.add('hidden');

  const v = currentVersion();
  setStatus('st-version', v ? v.name : t('st.noVersion'), v ? `${v.preset} · ${v.build}` : t('st.installFork'), v ? 'ok' : 'bad');
  const gd = state.config.gameDir;
  setStatus('st-game', gd ? gd.split(/[\\/]/).filter(Boolean).pop() : t('st.notSet'), gd || t('st.chooseFolder'), gd ? 'ok' : 'bad');
  setStatus('st-shaders', !v ? '—' : v.shadersDone ? t('st.shReady') : t('st.shTodo'), !v ? '' : v.shadersDone ? t('st.shReadySub') : t('st.shTodoSub'), !v ? '' : v.shadersDone ? 'ok' : 'bad');
  const pr = state.hubState?.prereqs;
  if (pr) {
    const miss = Object.entries({ Git: pr.git, Cargo: pr.cargo, MSVC: pr.msvc }).filter(([, ok]) => !ok).map(([k]) => k);
    setStatus('st-prereq', miss.length ? t('st.missing', { n: miss.length }) : t('st.allSet'), miss.length ? miss.join(', ') : 'Git · Cargo · MSVC', miss.length ? 'bad' : 'ok');
  } else setStatus('st-prereq', '—', t('st.unavailable'));

  const btn = $('btn-primary');
  if (!v) { btn.textContent = t('home.installVersion'); btn.dataset.act = 'install'; }
  else if (!gd) { btn.textContent = t('home.chooseGame'); btn.dataset.act = 'settings'; }
  else { btn.textContent = t('home.play'); btn.dataset.act = 'launch'; }

  const gpu = state.hubState?.gpu || '';
  const warn = $('hero-warn');
  const vrepo = repoOf(v?.url);
  const effort = state.sugg?.portwatch?.efforts?.find((e) => e.repo?.toLowerCase() === vrepo);
  const vend = gpuVendor(gpu);
  if (gpu && effort?.gpu?.length && vend && !effort.gpu.includes(vend)) { warn.textContent = t('home.warnGpu', { gpu }); warn.classList.remove('hidden'); }
  else warn.classList.add('hidden');
}

/* ---------------- versions ---------------- */
function renderVersions() {
  const vs = versions();
  const pr = state.hubState?.prereqs;
  $('prereq-row').innerHTML = pr
    ? [[t('versions.prereqGit'), pr.git], [t('versions.prereqCargo'), pr.cargo], [t('versions.prereqMsvc'), pr.msvc]].map(([k, ok]) => `<span class="chip${ok ? ' ok' : ''}">${k}</span>`).join('')
    : '';
  const list = $('versions-list');
  if (!vs.length) {
    list.innerHTML = `<div class="empty"><strong>${t('versions.emptyTitle')}</strong>${t('versions.emptyBody')}<button class="pill-pink" id="empty-install">${t('versions.install')}</button></div>`;
    $('empty-install').onclick = () => openInstall();
    $('v-detail').classList.add('hidden');
    return;
  }
  list.innerHTML = vs.map((v) => `<button class="v-item${v.name === state.selectedVersion ? ' on' : ''}" data-name="${esc(v.name)}">
      <span class="tile">${icon('layers')}</span>
      <strong>${esc(v.name)}</strong>
      <small>${esc(v.preset)} · ${esc(v.build)}</small>
      <span class="tag${v.shadersDone ? ' ok' : ''}">${v.shadersDone ? t('versions.shReady') : t('versions.shTodo')}</span>
    </button>`).join('');
  $$('.v-item').forEach((el) => (el.onclick = () => { state.selectedVersion = el.dataset.name; renderAll(); }));
  renderDetail();
}
async function renderDetail() {
  const v = currentVersion(); const box = $('v-detail');
  if (!v) return box.classList.add('hidden');
  box.classList.remove('hidden');
  box.innerHTML = `<span class="kicker">${t('versions.selected')}</span>
    <h4>${esc(v.name)}</h4>
    <dl><dt>Preset</dt><dd>${esc(v.preset)}</dd><dt>${t('versions.build')}</dt><dd>${esc(v.build)}</dd><dt>${t('versions.folder')}</dt><dd>${esc(v.path || '—')}</dd></dl>
    <div class="gh" id="gh-info">${v.url ? t('versions.ghLoading') : t('versions.ghNone')}</div>
    <div class="acts">
      <button class="pill-pink sm" id="d-play">${icon('power')}${t('versions.play')}</button>
      <button class="pill-outline sm" id="d-shaders">${icon('chip')}${v.shadersDone ? t('versions.shRedo') : t('versions.shDo')}</button>
      <button class="pill-outline sm" id="d-update">${icon('download')}${t('versions.update')}</button>
      <button class="danger-link" id="d-uninstall">${t('versions.uninstall')}</button>
    </div>`;
  $('d-play').onclick = () => { showView('home'); launch(); };
  $('d-shaders').onclick = () => execAction('shaders', { name: v.name }, t('op.shaders'));
  $('d-update').onclick = () => execAction('update', { name: v.name }, t('op.update'));
  $('d-uninstall').onclick = () => { $('uninst-label').textContent = t('uninst.ask', { name: v.name }); $('dlg-uninstall').showModal(); };
  if (v.url) {
    const url = v.url; const info = await api.getGithubInfo(url).catch(() => null);
    if (currentVersion()?.url !== url || !$('gh-info')) return;
    $('gh-info').textContent = info ? `${info.fullName} · ★ ${fmtK(info.stars)} · push ${(info.pushedAt || '').slice(0, 10)}${info.desc ? ' — ' + info.desc : ''}` : t('versions.ghFail');
  }
}

/* ---------------- suggestions (PortWatch + GitHub) ---------------- */
async function loadSuggestions(force = false) {
  $('sg-status').textContent = t('sg.loading');
  $('sg-refresh').classList.add('spin');
  const res = await api.getSuggestions?.({ force, queries: state.config.ghQueries }).catch(() => null);
  $('sg-refresh').classList.remove('spin');
  if (res) state.sugg = res;
  renderSuggestions();
  renderPresets(); renderHome();
  if (!$('onboard').classList.contains('hidden')) {
    if (!ob.presetTouched) ob.presetId = suggestPreset()?.id || ob.presetId;
    renderOb(); obGo(ob.step);
  }
}
function sgItem(it, kind, i) {
  const vend = gpuVendor(state.hubState?.gpu);
  const gpus = it.gpu || [];
  const match = !gpus.length ? null : vend ? gpus.includes(vend) : null;
  const inst = installedRepos().has((it.repo || '').toLowerCase());
  const url = it.url || `https://github.com/${it.repo}`;
  const tags = [];
  if (kind === 'top') tags.push(`<span class="pill-tag pink">${t('sg.rank', { n: i + 1 })}</span>`, `<span class="pill-tag">${t('sg.score', { score: it.score })}</span>`);
  if (it.fps) tags.push(`<span class="pill-tag">${t('sg.fps', { fps: it.fps })}</span>`);
  tags.push(`<span class="pill-tag">★ ${fmtK(it.stars)}</span>`);
  if (gpus.length) tags.push(`<span class="pill-tag">${esc(gpus.join(' / '))}</span>`);
  if (match !== null) tags.push(`<span class="pill-tag ${match ? 'ok' : 'bad'}">${match ? t('sg.match') : t('sg.other')}</span>`);
  if (it.pushedAt) tags.push(`<span class="pill-tag">${t('sg.push', { ago: ago(it.pushedAt) })}</span>`);
  const sub = kind === 'forks' ? t('sg.forkOf', { repo: it.parent }) : kind === 'top' ? (it.name || '') : (it.lang || '');
  const desc = kind === 'top' ? it.summary : it.desc;
  return `<div class="sg-item">
    <div class="sg-top"><span class="tile">${icon(kind === 'top' ? 'trophy' : kind === 'forks' ? 'fork' : 'star')}</span>
      <div><strong>${esc(it.repo)}</strong><small>${esc(sub)}</small></div></div>
    ${desc ? `<div class="sg-desc">${esc(desc)}</div>` : ''}
    <div class="sg-meta">${tags.join('')}</div>
    <div class="sg-actions">
      ${inst ? `<span class="pill-tag ok">${t('common.installed')}</span>` : `<button class="pill-pink" data-install="${esc(url)}">${t('common.install')}</button>`}
      <button class="pill-outline" data-open="${esc(url)}">GitHub ↗</button>
    </div>
  </div>`;
}
function renderSuggestions() {
  const s = state.sugg;
  $$('#sg-tabs .tab').forEach((b) => b.classList.toggle('on', b.dataset.tab === state.sgTab));
  const q = (state.config.ghQueries || []).join(' · ') || 'victory language:rust';
  $('sg-hint').textContent = state.sgTab === 'top' ? t('sg.hintTop') : state.sgTab === 'forks' ? t('sg.hintForks') : t('sg.hintSearch', { q });
  if (!s) { $('sg-list').innerHTML = `<div class="sg-empty">${t('sg.loading')}</div>`; return; }
  $('sg-status').textContent = s.stale ? t('sg.offline') : s.fetchedAt ? t('sg.updated', { ago: ago(s.fetchedAt) }) + (s.cached ? ` (${t('sg.cached')})` : '') : '';
  const items = s[state.sgTab] || [];
  $('sg-list').innerHTML = items.length ? items.map((it, i) => sgItem(it, state.sgTab, i)).join('')
    : `<div class="sg-empty">${s.errors?.length && !items.length ? t('sg.error') : t('sg.empty')}</div>`;
  $$('#sg-list [data-install]').forEach((b) => (b.onclick = () => openInstall(b.dataset.install)));
  $$('#sg-list [data-open]').forEach((b) => (b.onclick = () => api.openUrl(b.dataset.open)));
}

function ensureSelection() {
  const vs = versions();
  if (vs.length && !vs.some((v) => v.name === state.selectedVersion)) state.selectedVersion = state.hubState.hub.active || vs[0].name;
  if (!vs.length) state.selectedVersion = '';
}
function renderAll() { ensureSelection(); renderPresets(); renderHome(); renderVersions(); renderSuggestions(); }

/* ---------------- moteur ---------------- */
function applyHubState(json) {
  try { state.hubState = typeof json === 'string' ? JSON.parse(json) : json; } catch { return false; }
  $('gpu-pill').querySelector('b').textContent = (state.hubState.gpu || 'PC').split(',').pop().trim().replace(/^(NVIDIA|AMD)\s+/i, '');
  $('inst-known').innerHTML = `<option value="">${t('inst.custom')}</option>` +
    (state.hubState.known || []).map((k) => `<option value="${esc(k.url)}">${esc(k.label)}</option>`).join('');
  return true;
}
async function refreshState() {
  try {
    const res = await api.run('state', state.config.root ? { root: state.config.root } : {});
    applyHubState(res.stdout);
  } catch (e) {
    if (!state.hubState) $('gpu-pill').querySelector('b').textContent = 'Offline';
    logLine(`[ERR ] ${e.message}`, true);
  }
  renderAll();
}
async function execAction(action, opts = {}, label) {
  setLoading(true, label || t('op.running'));
  try {
    const res = await api.run(action, { root: state.config.root || undefined, gameDir: state.config.gameDir || undefined, gameExeName: state.config.gameExeName || undefined, ...opts });
    if (res.code !== 0) logLine(`[ERR ] ${t('log.code', { code: res.code })}`, true);
  } catch (e) { logLine(`[ERR ] ${e.message}`, true); }
  finally { setLoading(false); await refreshState(); }
}

/* ---------------- lancement : chargement -> en jeu ---------------- */
function showBoot(text, { art, actions = false } = {}) {
  const b = $('boot');
  b.classList.remove('hidden', 'fade');
  $('boot-art').style.backgroundImage = `url('${art || SLIDE_IMG[Math.floor(Math.random() * SLIDE_IMG.length)]}')`;
  $('boot-art').style.animation = 'none'; void $('boot-art').offsetWidth; $('boot-art').style.animation = '';
  $('boot-text').textContent = text;
  $('boot-line').textContent = '';
  $('boot-tip').textContent = t(`tip.${Math.floor(Math.random() * 5)}`);
  $('boot-actions').classList.toggle('hidden', !actions);
  b.querySelector('.boot-center').classList.remove('error');
}
function hideBoot() { const b = $('boot'); b.classList.add('fade'); setTimeout(() => b.classList.add('hidden'), 400); }
const fmtTime = (ms) => { const s = Math.floor(ms / 1000); return [s / 3600, (s % 3600) / 60, s % 60].map((n) => String(Math.floor(n)).padStart(2, '0')).join(':'); };

function pushPerf(p) {
  const g = state.game; if (!g || !p || !(p.fps >= 0)) return;
  const now = Date.now();
  if (g.lastPerfAt && now - g.lastPerfAt < 700) return; // titre de fenêtre + log : pas de doublon
  g.lastPerfAt = now;
  g.samples.push(p.fps); if (g.samples.length > 120) g.samples.shift();
  $('pf-fps').textContent = p.fps.toFixed(0);
  $('pf-ms').textContent = p.ms.toFixed(1);
  $('pf-dps').textContent = fmtK(Math.round(p.draws * p.fps));
  $('pf-dpf').textContent = fmtK(Math.round(p.draws));
  const s = g.samples, avg = s.reduce((a, b) => a + b, 0) / s.length;
  $('pf-avg').textContent = t('ig.avg', { avg: avg.toFixed(1), min: Math.min(...s).toFixed(0), max: Math.max(...s).toFixed(0) });
  drawGraph(s);
}
function drawGraph(s) {
  const c = $('pf-graph'), x = c.getContext('2d');
  const W = c.width = c.clientWidth * devicePixelRatio, H = c.height = c.clientHeight * devicePixelRatio;
  x.clearRect(0, 0, W, H);
  const max = Math.max(35, ...s) * 1.1;
  const y = (v) => H - (v / max) * H;
  x.setLineDash([4 * devicePixelRatio, 4 * devicePixelRatio]); x.strokeStyle = 'rgba(255,255,255,.18)'; x.lineWidth = devicePixelRatio;
  x.beginPath(); x.moveTo(0, y(30)); x.lineTo(W, y(30)); x.stroke(); x.setLineDash([]);
  x.fillStyle = 'rgba(255,255,255,.35)'; x.font = `${10 * devicePixelRatio}px Segoe UI, sans-serif`; x.fillText('30', 4, y(30) - 4);
  if (s.length < 2) return;
  const step = W / 119, off = W - (s.length - 1) * step;
  x.beginPath(); s.forEach((v, i) => (i ? x.lineTo(off + i * step, y(v)) : x.moveTo(off, y(v))));
  x.strokeStyle = '#ffb3d1'; x.lineWidth = 2 * devicePixelRatio; x.stroke();
  x.lineTo(W, H); x.lineTo(off, H); x.closePath(); x.fillStyle = 'rgba(255,179,209,.12)'; x.fill();
}
function renderInGameSpecs(memMB) {
  const g = state.game, p = g.preset, sys = state.sys || {};
  const specs = [
    ['sliders', t('ig.preset'), p.label, 2],
    ['monitor', t('ig.console'), p.console === 'series-x' ? 'Series X (4K)' : 'Series S (1080p)'],
    ['gauge', t('ig.scale'), p.scale ? `${Math.round(p.scale * 100)} %` : t('spec.native')],
    ['gpu', t('ig.gpu'), (state.hubState?.gpu || '—').split(',').pop().trim(), 2],
    ['wave', 'Smooth Motion', p.smoothMotion ? t('ig.on') : t('ig.off')],
    ['ram', t('ig.mem'), memMB ? `${(memMB / 1024).toFixed(1)} GB` : '…'],
    ['cpu', t('ig.cpu'), sys.cpu || '—', 2],
    ['ram', t('ig.ram'), sys.ramGB ? `${g.freeGB ?? sys.freeGB} / ${sys.ramGB} GB` : '—'],
    ['layers', t('ig.version'), g.version],
    ['folder', t('ig.folder'), state.config.gameDir || '—', 4]
  ];
  $('ig-specs').innerHTML = specs.map(([ic, k, v, span]) => `<div class="spec" style="grid-column: span ${span || 1}"><span>${icon(ic)}${esc(k)}</span><strong title="${esc(v)}">${esc(v)}</strong></div>`).join('');
}
async function launch() {
  if (!state.selectedVersion) return showView('versions');
  if (!state.config.gameDir) return showView('settings');
  const p = getActivePreset();
  const extraEnv = Object.entries({ ...state.presetsData.commonEnv, ...(p.env || {}) }).map(([k, v]) => `${k}=${v}`).join(';');
  const art = SLIDE_IMG[slider.i];
  state.game = { preset: p, version: state.selectedVersion, started: 0, sawRunning: false, samples: [], lastPerfAt: 0 };
  $('ig-log').innerHTML = '';
  ['pf-fps', 'pf-ms', 'pf-dps', 'pf-dpf'].forEach((id) => ($(id).textContent = '—'));
  $('pf-avg').textContent = t('ig.wait');
  showBoot(t('boot.launching'), { art, actions: true });
  $('boot-cancel').textContent = t('common.cancel');
  if (state.config.rpc !== false) api.rpc?.('launching', { preset: p.label, version: state.selectedVersion });
  state.sys = await api.sysInfo?.().catch(() => null) || state.sys;

  const poll = async () => {
    if (!state.game) return;
    const st = await api.gameStatus?.().catch(() => null);
    if (!state.game) return;
    if (st?.running) {
      if (!state.game.sawRunning) {
        state.game.sawRunning = true; state.game.started = Date.now();
        $('ig-art').style.backgroundImage = `url('${art}')`;
        $('ig-version').textContent = state.game.version;
        $('ingame').classList.remove('hidden'); hideBoot();
        drawGraph([]);
        if (state.config.rpc !== false) api.rpc?.('playing', { start: state.game.started, preset: p.label, version: state.game.version });
      }
      state.game.freeGB = st.freeGB;
      renderInGameSpecs(st.memMB);
      if (st.perf) pushPerf(st.perf);
    }
    state.game.pollT = setTimeout(poll, 1500);
  };
  const tick = setInterval(() => { if (state.game?.started) $('ig-time').textContent = fmtTime(Date.now() - state.game.started); }, 1000);
  poll();

  let res = null, err = null;
  try {
    res = await api.run('launch', { root: state.config.root || undefined, gameDir: state.config.gameDir || undefined, gameExeName: state.config.gameExeName || undefined,
      name: state.selectedVersion, console: p.console, smoothMotion: p.smoothMotion, extraEnv });
  } catch (e) { err = e; logLine(`[ERR ] ${e.message}`, true); }

  const g = state.game; clearTimeout(g.pollT); clearInterval(tick); state.game = null;
  if (state.config.rpc !== false) api.rpc?.('idle');
  $('ingame').classList.add('hidden');
  if (!g.sawRunning && (err || res?.code !== 0)) {
    $('boot').querySelector('.boot-center').classList.add('error');
    $('boot-text').textContent = t('boot.failed');
    $('boot-cancel').textContent = t('common.close');
    $('boot-actions').classList.remove('hidden');
    return;
  }
  hideBoot();
  if (g.started) logLine(`[ OK ] ${t('log.session', { time: fmtTime(Date.now() - g.started) })}`);
  refreshState();
}

/* ---------------- installation ---------------- */
function openInstall(url = '') {
  $('inst-confirm').checked = false; $('inst-go').disabled = true;
  $('inst-url').value = url; $('inst-name').value = '';
  $('inst-known').value = [...$('inst-known').options].some((o) => o.value === url) ? url : '';
  $('dlg-install').showModal();
}
function fillSettings() {
  $('cfg-lang').value = LANG;
  $('cfg-gamedir').value = state.config.gameDir || '';
  $('cfg-exe').value = state.config.gameExeName || 'game_scarlett_master.exe';
  $('cfg-root').value = state.config.root || '';
  $('cfg-queries').value = (state.config.ghQueries || []).join('\n');
  $('cfg-rpc').checked = state.config.rpc !== false;
  $('cfg-saved').classList.add('hidden');
}
function openCustom() {
  const c = state.config.customPreset || {};
  $('c-console').value = c.console || 'series-s';
  $('c-scale').value = c.scale ?? 0.5; $('c-scale-val').textContent = $('c-scale').value;
  $('c-upscaler').checked = c.env?.VICTORY_OWN_UPSCALER !== '0';
  $('c-compose').checked = c.env?.VICTORY_COMPOSE !== '0';
  $('c-bvh').checked = c.env?.VICTORY_BVH_MISS !== '0';
  $('c-sm').checked = c.smoothMotion !== false;
  $('c-extra').value = c.freeEnv || '';
  $('dlg-custom').showModal();
}

/* ---------------- portwatch ---------------- */
function mountPortwatch() {
  const host = $('pw-host');
  if (host.firstElementChild) return;
  const el = document.createElement(IS_ELECTRON ? 'webview' : 'iframe');
  el.setAttribute('src', 'https://portwatch-vi.xyz/');
  if (IS_ELECTRON) el.setAttribute('partition', 'persist:portwatch');
  host.appendChild(el);
}

/* ---------------- suivi PC ---------------- */
const fmtDate = (d) => (d ? new Date(d + 'T12:00:00').toLocaleDateString(LANG === 'fr' ? 'fr-FR' : 'en-GB', { day: 'numeric', month: 'long', year: 'numeric' }) : '');
const KIND_ICON = { Trailer: 'film', Music: 'music', Musique: 'music', Release: 'rocket', Sortie: 'rocket', Patch: 'wrench', PC: 'monitor' };
async function renderTracker(force = false) {
  if (!state.tracker || force) state.tracker = await api.getTracker?.().catch(() => null) || { steps: [], news: [], patches: [] };
  const tr = state.tracker, steps = tr.steps || [];
  $('tr-updated').textContent = t('tr.updated', { date: fmtDate(tr.updatedAt) || '—' }) + (tr.source === 'remote' ? ` · ${t('tr.online')}` : '');
  const pcOut = steps.find((x) => x.id === 'pc-release')?.status === 'done';
  $('tr-buy').disabled = !pcOut;
  $('tr-buy').textContent = pcOut ? t('tr.buy') : t('tr.notYet');
  const box = $('tr-steps'), n = steps.length || 1;
  const lastDone = steps.map((x) => x.status).lastIndexOf('done');
  const cur = steps.findIndex((x) => x.status === 'current');
  const reach = cur >= 0 ? cur - 0.5 : lastDone;
  box.style.setProperty('--n', n); box.style.setProperty('--fill', '0%');
  box.innerHTML = steps.map((x) => `<div class="tr-step ${x.status}">
      <span class="tr-node">${icon(x.status === 'done' ? 'check' : x.status === 'current' ? 'clock' : 'lock')}</span>
      <strong>${esc(L(x.label))}</strong>
      <small>${x.date ? fmtDate(x.date) : x.status === 'current' ? t('tr.pending') : t('tr.upcoming')}</small>
      ${x.note ? `<span class="tr-note">${esc(L(x.note))}</span>` : ''}
    </div>`).join('');
  const pct = n > 1 && reach > 0 ? (reach / (n - 1)) * (100 - 100 / n) : 0;
  requestAnimationFrame(() => box.style.setProperty('--fill', pct + '%'));
  $('tr-news').innerHTML = (tr.news || []).map((x) => `<div class="tr-item"><span class="tile">${icon(KIND_ICON[L(x.kind)] || KIND_ICON[x.kind?.en] || 'news')}</span>
      <div><small>${esc(L(x.kind) || 'News')} · ${fmtDate(x.date)}</small><strong>${esc(L(x.title))}</strong></div></div>`).join('')
    || `<div class="pick-empty">${t('tr.noNews')}</div>`;
  $('tr-patches').innerHTML = (tr.patches || []).map((x) => `<div class="tr-item"><span class="tile">${icon('wrench')}</span>
      <div><small>${esc(x.version || 'Patch')} · ${fmtDate(x.date)}</small><strong>${esc(L(x.title))}</strong>
      ${(L(x.notes) || []).length ? `<ul>${L(x.notes).map((nn) => `<li>${esc(nn)}</li>`).join('')}</ul>` : ''}</div></div>`).join('')
    || `<div class="tr-item"><span class="tile">${icon('wrench')}</span><div><strong>${t('tr.noPatch')}</strong><small>${t('tr.noPatchSub')}</small></div></div>`;
}

/* ---------------- détection du dossier du jeu ---------------- */
async function detectInto(box, onPick) {
  box.classList.remove('hidden');
  box.innerHTML = `<div class="pick-empty">${esc(t('detect.searching', { exe: state.config.gameExeName || 'game_scarlett_master.exe' }))}</div>`;
  const dirs = await api.detectGame?.(state.config.gameExeName).catch(() => []) || [];
  if (!dirs.length) { box.innerHTML = `<div class="pick-empty">${t('detect.none')}</div>`; return []; }
  box.innerHTML = dirs.map((d, i) => `<button class="pick" data-i="${i}">${icon('folder')}<span>${esc(d)}</span><em>${t('detect.choose')}</em></button>`).join('');
  box.querySelectorAll('.pick').forEach((el) => (el.onclick = (e) => {
    e.preventDefault();
    box.querySelectorAll('.pick').forEach((x) => { x.classList.remove('on'); x.querySelector('em').textContent = t('detect.choose'); });
    el.classList.add('on'); el.querySelector('em').textContent = t('detect.selected');
    onPick(dirs[+el.dataset.i]);
  }));
  if (dirs.length === 1) box.querySelector('.pick').click();
  return dirs;
}

/* ---------------- premier lancement ---------------- */
const ob = { step: 0, gameDir: '', presetId: '', installUrl: '', presetTouched: false };
function startOnboarding() {
  ob.step = 0; ob.gameDir = state.config.gameDir || ''; ob.installUrl = ''; ob.presetTouched = false;
  ob.presetId = suggestPreset()?.id || state.config.presetId || 'series-s-med';
  $('ob-game-results').classList.add('hidden'); $('ob-scan-results').classList.add('hidden');
  renderOb();
  $('onboard').classList.remove('hidden');
  obGo(0);
}
function renderOb() {
  $$('#ob-lang button').forEach((b) => b.classList.toggle('on', b.dataset.lang === LANG));
  renderObSel();
  const sug = suggestPreset();
  $('ob-presets').innerHTML = state.presetsData.presets.filter((p) => !p.isCustom).map((p) =>
    `<button class="ob-p" data-id="${esc(p.id)}"><strong>${esc(p.label)}</strong><small>${esc(L(p.fpsHint))}</small>${sug?.id === p.id ? `<small class="ob-sug">${t('presets.suggested')}</small>` : ''}</button>`).join('');
  $$('.ob-p').forEach((el) => (el.onclick = () => { ob.presetId = el.dataset.id; ob.presetTouched = true; markObPreset(); }));
  markObPreset();
  const os = $('ob-suggest');
  if (sug) { os.classList.remove('hidden'); os.innerHTML = `${icon('spark')}<span><b>${esc(sug.preset.label)}</b> — ${esc(sug.reason)}</span>`; }
  else os.classList.add('hidden');
  renderObReco();
}
function renderObReco() {
  const box = $('ob-reco');
  const top = state.sugg?.top || [];
  const vend = gpuVendor(state.hubState?.gpu);
  let list = top.filter((e) => !vend || !e.gpu?.length || e.gpu.includes(vend));
  if (!list.length) list = top;
  if (!list.length) { box.innerHTML = `<div class="pick-empty">${state.sugg ? t('sg.empty') : t('sg.loading')}</div>`; return; }
  const inst = installedRepos();
  box.innerHTML = list.map((e) => {
    const url = `https://github.com/${e.repo}`, done = inst.has(e.repo.toLowerCase()), on = ob.installUrl === url;
    return `<button class="pick${on || done ? ' on' : ''}" data-url="${esc(url)}" ${done ? 'disabled' : ''}>${icon('trophy')}<span>${esc(e.repo)}</span>
      ${e.fps ? `<i class="pill-tag">~${e.fps} fps</i>` : ''}<i class="pill-tag">${esc((e.gpu || []).join('/') || '—')}</i>
      <em class="${done || on ? 'ok' : ''}">${done ? t('common.installed') : on ? t('ob.s1.picked') : t('ob.s1.pick')}</em></button>`;
  }).join('');
  box.querySelectorAll('.pick:not([disabled])').forEach((el) => (el.onclick = () => { ob.installUrl = ob.installUrl === el.dataset.url ? '' : el.dataset.url; renderObReco(); }));
}
function markObPreset() { $$('.ob-p').forEach((el) => el.classList.toggle('on', el.dataset.id === ob.presetId)); }
function renderObSel() {
  const el = $('ob-game-sel');
  el.classList.toggle('hidden', !ob.gameDir);
  el.innerHTML = ob.gameDir ? `${icon('check')}<span>${esc(ob.gameDir)}</span>` : '';
}
function obGo(i) {
  ob.step = i;
  $$('.ob-step').forEach((el) => el.classList.toggle('on', +el.dataset.step === i));
  $$('#ob-dots i').forEach((d, k) => { d.className = k === i ? 'on' : k < i ? 'done' : ''; });
  $('ob-back').style.visibility = i === 0 || i === 3 ? 'hidden' : 'visible';
  $('ob-skip').style.visibility = i === 3 ? 'hidden' : 'visible';
  $('ob-next').textContent = i === 0 && !ob.gameDir ? t('ob.later') : i === 3 ? t('ob.open') : t('common.continue');
  if (i === 3) {
    const p = presetById(ob.presetId), nv = versions().length;
    $('ob-summary').innerHTML = [
      [!!ob.gameDir, ob.gameDir ? t('ob.sum.game', { dir: ob.gameDir }) : t('ob.sum.noGame')],
      [nv > 0 || !!ob.installUrl, nv ? t('ob.sum.versions', { n: nv }) : ob.installUrl ? t('ob.sum.willInstall', { repo: repoOf(ob.installUrl) }) : t('ob.sum.noVersion')],
      [true, t('ob.sum.preset', { preset: p?.label || '—' })]
    ].map(([ok, txt]) => `<li>${icon(ok ? 'check' : 'dot', 'ic ' + (ok ? 'ok' : 'bad'))}<span>${esc(txt)}</span></li>`).join('');
  }
}
async function finishOnboarding() {
  state.config = await api.saveConfig({ ...state.config, gameDir: ob.gameDir || state.config.gameDir, presetId: ob.presetId, onboarded: true, lang: LANG });
  $('onboard').classList.add('hidden');
  renderAll();
  if (ob.installUrl && !versions().length) openInstall(ob.installUrl);
}
function wireOnboarding() {
  $$('#ob-lang button').forEach((b) => (b.onclick = () => changeLang(b.dataset.lang)));
  $('ob-detect').onclick = () => detectInto($('ob-game-results'), (d) => { ob.gameDir = d; renderObSel(); obGo(0); });
  $('ob-browse').onclick = async () => { const p = await api.pickPath('dir'); if (p) { ob.gameDir = p; renderObSel(); obGo(0); } };
  $('ob-scan').onclick = async () => {
    const box = $('ob-scan-results');
    box.classList.remove('hidden');
    box.innerHTML = `<div class="pick-empty">${t('ob.scanning')}</div>`;
    const paths = await api.scanLocal(state.config.root).catch(() => []);
    const known = new Set(versions().map((v) => (v.path || '').toLowerCase()));
    if (!paths.length) { box.innerHTML = `<div class="pick-empty">${t('ob.scanNone')}</div>`; return; }
    box.innerHTML = paths.map((p, i) => {
      const k = known.has(p.toLowerCase());
      return `<button class="pick${k ? ' on' : ''}" data-i="${i}" ${k ? 'disabled' : ''}>${icon('layers')}<span>${esc(p)}</span><em class="${k ? 'ok' : ''}">${k ? t('ob.already') : t('ob.import')}</em></button>`;
    }).join('');
    box.querySelectorAll('.pick:not([disabled])').forEach((el) => (el.onclick = async () => {
      const em = el.querySelector('em'); el.disabled = true; em.textContent = t('ob.importing');
      const r = await api.run('import', { path: paths[+el.dataset.i], yes: true, root: state.config.root || undefined }).catch(() => null);
      if (r && r.code === 0) { em.textContent = t('ob.imported'); em.className = 'ok'; el.classList.add('on'); await refreshState(); renderObReco(); }
      else { em.textContent = t('ob.importFail'); el.disabled = false; }
    }));
  };
  $('ob-back').onclick = () => obGo(Math.max(0, ob.step - 1));
  $('ob-next').onclick = () => (ob.step < 3 ? obGo(ob.step + 1) : finishOnboarding());
  $('ob-skip').onclick = () => finishOnboarding();
}

/* ---------------- langue ---------------- */
async function changeLang(l) {
  setLang(l);
  state.config = await api.saveConfig({ ...state.config, lang: LANG });
  slideText();
  if (state.hubState) applyHubState(state.hubState);
  renderAll();
  if (state.tracker) renderTracker();
  if (!$('onboard').classList.contains('hidden')) { renderOb(); obGo(ob.step); }
}

/* ---------------- événements ---------------- */
function wireEvents() {
  api.onLog(({ stream, line }) => logLine(line, stream === 'stderr'));
  $('scroller').addEventListener('scroll', updateTopbar, { passive: true });
  $$('[data-view]').forEach((el) => (el.onclick = () => showView(el.dataset.view)));
  $$('[data-url]').forEach((el) => (el.onclick = () => api.openUrl(el.dataset.url)));
  $$('[data-goto]').forEach((el) => (el.onclick = () => showView(el.dataset.goto)));
  $('feature-card').onclick = () => showView('presets');
  $('top-install').onclick = () => openInstall();
  $('slide-pause').onclick = togglePause;
  $('btn-primary').onclick = () => {
    const a = $('btn-primary').dataset.act;
    if (a === 'install') showView('versions');
    else if (a === 'settings') showView('settings');
    else launch();
  };
  $('btn-secondary').onclick = () => showView('presets');
  $('btn-cancel').onclick = () => api.cancel();
  $('btn-clear-log').onclick = () => { $('log-box').innerHTML = ''; };

  // chargement / en jeu
  $('boot-cancel').onclick = () => { if (state.game) api.cancel(); else hideBoot(); };
  $('boot-logs').onclick = () => { hideBoot(); showView('logs'); };
  $('ig-kill').onclick = async () => {
    $('ig-kill').disabled = true; $('ig-kill').textContent = t('ig.closing');
    await api.killGame();
    setTimeout(() => { $('ig-kill').disabled = false; $('ig-kill').textContent = t('ig.kill'); }, 1500);
  };
  $('ig-logs-toggle').onclick = () => $('ig-log').classList.toggle('hidden');

  // portwatch / suivi
  $('pw-reload').onclick = () => { const w = $('pw-host').firstElementChild; if (w?.reload) w.reload(); else if (w) w.src = w.src; };
  $('tr-official').onclick = () => api.openUrl(state.tracker?.buyUrl || 'https://www.rockstargames.com/VI');
  $('tr-buy').onclick = () => api.openUrl(state.tracker?.buyUrl || 'https://www.rockstargames.com/VI');
  $('tr-patchnotes').onclick = () => api.openUrl(state.tracker?.patchNotesUrl || 'https://support.rockstargames.com/');

  // suggestions
  $$('#sg-tabs .tab').forEach((b) => (b.onclick = () => { state.sgTab = b.dataset.tab; renderSuggestions(); }));
  $('sg-refresh').onclick = () => loadSuggestions(true);

  // disclaimer
  $('disc-ok').onclick = () => $('dlg-disclaimer').close();
  $('disc-track').onclick = () => { $('dlg-disclaimer').close(); showView('tracker'); };
  $('dlg-disclaimer').addEventListener('cancel', (e) => e.preventDefault());

  // paramètres
  $('cfg-lang').onchange = (e) => changeLang(e.target.value);
  $('detect-gamedir').onclick = (e) => { e.preventDefault(); detectInto($('detect-results'), (dir) => { $('cfg-gamedir').value = dir; }); };
  $('btn-rerun-setup').onclick = () => startOnboarding();
  $('pick-gamedir').onclick = async (e) => { e.preventDefault(); const p = await api.pickPath('dir'); if (p) $('cfg-gamedir').value = p; };
  $('pick-root').onclick = async (e) => { e.preventDefault(); const p = await api.pickPath('dir'); if (p) $('cfg-root').value = p; };
  $('cfg-save').onclick = async () => {
    const queries = $('cfg-queries').value.split('\n').map((s) => s.trim()).filter(Boolean);
    const changedQ = JSON.stringify(queries) !== JSON.stringify(state.config.ghQueries || []);
    state.config = await api.saveConfig({ ...state.config, gameDir: $('cfg-gamedir').value.trim(), gameExeName: $('cfg-exe').value.trim(), root: $('cfg-root').value.trim(), ghQueries: queries, rpc: $('cfg-rpc').checked });
    $('cfg-saved').classList.remove('hidden');
    await refreshState();
    if (changedQ) loadSuggestions(true);
  };

  // versions
  $('btn-install').onclick = () => openInstall();
  $('btn-scan-local').onclick = async () => {
    const paths = await api.scanLocal(state.config.root);
    const known = new Set(versions().map((v) => (v.path || '').toLowerCase()));
    const fresh = paths.filter((p) => !known.has(p.toLowerCase()));
    const box = $('local-found');
    box.classList.remove('hidden');
    if (!fresh.length) { box.textContent = t('versions.noneFound'); return; }
    box.innerHTML = `<span>${t('versions.found')}</span>`;
    fresh.forEach((p) => {
      const b = document.createElement('button');
      b.className = 'pill-outline sm';
      b.textContent = t('versions.import', { name: p.split('\\').pop() });
      b.onclick = () => { box.classList.add('hidden'); execAction('import', { path: p, yes: true }, t('op.import')); };
      box.appendChild(b);
    });
  };

  // installation
  const checkInst = () => { $('inst-go').disabled = !($('inst-confirm').checked && $('inst-url').value.trim()); };
  $('inst-known').onchange = (e) => { if (e.target.value) $('inst-url').value = e.target.value; checkInst(); };
  $('inst-url').oninput = checkInst;
  $('inst-confirm').onchange = checkInst;
  $('inst-close').onclick = () => $('dlg-install').close();
  $('inst-go').onclick = () => {
    $('dlg-install').close();
    execAction('install', { url: $('inst-url').value.trim(), name: $('inst-name').value.trim(), yes: true, noLaunch: true }, t('op.install'));
  };
  $('uninst-close').onclick = () => $('dlg-uninstall').close();
  $('uninst-go').onclick = () => {
    $('dlg-uninstall').close();
    execAction('uninstall', { name: state.selectedVersion, keepSaves: $('uninst-keep').checked, yes: true }, t('op.uninstall'));
  };

  // custom
  $('btn-custom-edit').onclick = openCustom;
  $('c-scale').oninput = () => { $('c-scale-val').textContent = $('c-scale').value; };
  $('c-close').onclick = () => $('dlg-custom').close();
  $('c-save').onclick = async () => {
    const sc = parseFloat($('c-scale').value);
    const env = { VICTORY_BVH_MISS: $('c-bvh').checked ? '1' : '0', VICTORY_COMPOSE: $('c-compose').checked ? '1' : '0', VICTORY_OWN_UPSCALER: $('c-upscaler').checked ? '1' : '0' };
    if (sc < 1) env.VICTORY_RENDER_SCALE = String(sc);
    $('c-extra').value.split(';').forEach((pair) => { const i = pair.indexOf('='); if (i > 0) env[pair.slice(0, i).trim()] = pair.slice(i + 1).trim(); });
    state.config = await api.saveConfig({ ...state.config, presetId: 'custom', customPreset: { console: $('c-console').value, scale: sc < 1 ? sc : null, smoothMotion: $('c-sm').checked, env, freeEnv: $('c-extra').value } });
    $('dlg-custom').close();
    renderAll();
  };
}

/* ---------------- démarrage : tout s'affiche depuis le cache, le reste se met à jour derrière ---------------- */
(async () => {
  paintIcons();
  const [presets, config, cached] = await Promise.all([api.getPresets(), api.getConfig(), api.stateCached?.().catch(() => null)]);
  state.presetsData = presets; state.config = config;
  setLang(config.lang || 'en');
  buildSlides();
  wireEvents();
  wireOnboarding();
  if (cached) applyHubState(cached);
  renderAll();
  api.ready?.();                         // la fenêtre principale remplace le splash ici
  if (!state.config.onboarded) startOnboarding();
  $('dlg-disclaimer').showModal();
  // en arrière-plan
  refreshState();
  loadSuggestions(false);
  renderTracker(true);
  api.sysInfo?.().then((s) => (state.sys = s)).catch(() => {});
})();
