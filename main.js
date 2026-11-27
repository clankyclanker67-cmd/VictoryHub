const { app, BrowserWindow, ipcMain, dialog, Menu, shell } = require('electron');
const { spawn } = require('child_process');
const https = require('https');
const fs = require('fs');
const path = require('path');
const os = require('os');
const { execFile } = require('child_process');
const GAME_PROCS = ['victory.exe', 'victory_sm.exe'];

const URL_REGEX = /^https:\/\/github\.com\/([A-Za-z0-9_.-]+)\/([A-Za-z0-9_.-]+?)(?:\.git)?\/?$/;
const ALLOWED_ACTIONS = new Set(['state', 'list', 'install', 'launch', 'update', 'uninstall', 'uninstall-all', 'import', 'shaders']);
let mainWin = null, splashWin = null, activeProc = null;

const enginePath = () => app.isPackaged
  ? path.join(process.resourcesPath, 'engine', 'victory-launcher.ps1')
  : path.join(__dirname, 'engine', 'victory-launcher.ps1');
const dataDir = () => path.join(app.getPath('appData'), 'victory-hub');
const configPath = () => path.join(dataDir(), 'config.json');
const cachePath = (name) => path.join(dataDir(), `${name}-cache.json`);
function readCache(name, maxAgeMs = Infinity) {
  try {
    const c = JSON.parse(fs.readFileSync(cachePath(name), 'utf8'));
    return Date.now() - c.at <= maxAgeMs ? c.data : null;
  } catch { return null; }
}
function writeCache(name, data) {
  try { fs.mkdirSync(dataDir(), { recursive: true }); fs.writeFileSync(cachePath(name), JSON.stringify({ at: Date.now(), data }), 'utf8'); } catch {}
}

function loadConfig() {
  const def = { root: '', gameDir: '', gameExeName: 'game_scarlett_master.exe', presetId: 'series-s-med', customPreset: null, onboarded: false, lang: 'en', ghQueries: ['victory language:rust'], rpc: true };
  try { return { ...def, ...JSON.parse(fs.readFileSync(configPath(), 'utf8')) }; } catch { return def; }
}
function saveConfig(cfg) {
  const p = configPath();
  fs.mkdirSync(path.dirname(p), { recursive: true });
  fs.writeFileSync(p, JSON.stringify(cfg, null, 2), 'utf8');
  return cfg;
}

function buildPsArgs(action, opts = {}) {
  if (!ALLOWED_ACTIONS.has(action)) throw new Error(`Action invalide: ${action}`);
  const args = ['-NoProfile', '-ExecutionPolicy', 'Bypass', '-File', enginePath(), '-Action', action];
  if (opts.url) {
    if (!URL_REGEX.test(String(opts.url).trim())) throw new Error('URL GitHub invalide.');
    args.push('-Url', String(opts.url).trim());
  }
  const strMap = { name: '-Name', path: '-Path', preset: '-Preset', extraEnv: '-ExtraEnv', root: '-Root', gameDir: '-GameDir', gameExeName: '-GameExeName', console: '-Console' };
  for (const [k, f] of Object.entries(strMap)) if (opts[k]) args.push(f, String(opts[k]));
  const swMap = { dryRun: '-DryRun', smoothMotion: '-SmoothMotion', keepSaves: '-KeepSaves', cleanCargoCache: '-CleanCargoCache', noTweaks: '-NoTweaks', rebuild: '-Rebuild', noLaunch: '-NoLaunch', yes: '-Yes' };
  for (const [k, f] of Object.entries(swMap)) if (opts[k]) args.push(f);
  return args;
}

function runPs(action, opts, streamLogs = true) {
  return new Promise((resolve, reject) => {
    let args;
    try { args = buildPsArgs(action, opts); } catch (e) { return reject(e); }
    if (streamLogs && activeProc) return reject(new Error('Une operation est deja en cours.'));
    const child = spawn('powershell.exe', args, { windowsHide: true });
    if (streamLogs) activeProc = child;
    let stdout = '', outCarry = '', errCarry = '';
    const emit = (buf, stream, carry) => {
      const lines = (carry + buf.toString('utf8')).split(/\r?\n/);
      const rem = lines.pop();
      if (streamLogs && mainWin && !mainWin.isDestroyed()) lines.forEach((line) => mainWin.webContents.send('ps:log', { stream, line }));
      return rem;
    };
    child.stdout.on('data', (d) => { stdout += d.toString('utf8'); outCarry = emit(d, 'stdout', outCarry); });
    child.stderr.on('data', (d) => { errCarry = emit(d, 'stderr', errCarry); });
    child.on('error', (err) => { if (streamLogs) activeProc = null; reject(err); });
    child.on('close', (code) => {
      if (streamLogs) {
        if (outCarry && mainWin && !mainWin.isDestroyed()) mainWin.webContents.send('ps:log', { stream: 'stdout', line: outCarry });
        if (errCarry && mainWin && !mainWin.isDestroyed()) mainWin.webContents.send('ps:log', { stream: 'stderr', line: errCarry });
        activeProc = null;
      }
      resolve({ code, stdout });
    });
  });
}

function fetchGithubInfo(repoUrl) {
  const m = URL_REGEX.exec((repoUrl || '').trim());
  if (!m) return Promise.resolve(null);
  return new Promise((resolve) => {
    const req = https.get(`https://api.github.com/repos/${m[1]}/${m[2]}`, { headers: { 'User-Agent': 'VictoryHub', Accept: 'application/vnd.github+json' } }, (res) => {
      let raw = '';
      res.on('data', (c) => (raw += c));
      res.on('end', () => {
        try {
          const j = JSON.parse(raw);
          resolve({ fullName: j.full_name, desc: j.description, stars: j.stargazers_count, pushedAt: j.pushed_at, parent: j.parent?.full_name || null });
        } catch { resolve(null); }
      });
    });
    req.on('error', () => resolve(null));
  });
}

function scanLocalVersions(rootDir) {
  const found = [], roots = [rootDir, path.join(app.getPath('appData'), '..', 'Local', 'VictoryHub', 'versions'), 'D:\\', 'C:\\VictoryHub\\versions'].filter(Boolean);
  const seen = new Set();
  for (const r of roots) {
    try {
      for (const ent of fs.readdirSync(r, { withFileTypes: true })) {
        if (!ent.isDirectory()) continue;
        const p = path.join(r, ent.name);
        if (!seen.has(p) && fs.existsSync(path.join(p, 'Cargo.toml'))) { seen.add(p); found.push(p); }
      }
    } catch {}
  }
  return found;
}

function httpsJson(url, timeout = 8000) {
  return new Promise((resolve) => {
    if (!/^https:\/\//.test(url || '')) return resolve(null);
    const headers = { 'User-Agent': 'VictoryHub', Accept: /api\.github\.com/.test(url) ? 'application/vnd.github+json' : 'application/json' };
    const req = https.get(url, { headers, timeout }, (res) => {
      if (res.statusCode !== 200) { res.resume(); return resolve(null); }
      let raw = '';
      res.on('data', (c) => (raw += c));
      res.on('end', () => { try { resolve(JSON.parse(raw)); } catch { resolve(null); } });
    });
    req.on('timeout', () => req.destroy());
    req.on('error', () => resolve(null));
  });
}

async function loadTracker() {
  let local = null;
  try { local = JSON.parse(fs.readFileSync(path.join(__dirname, 'tracker.json'), 'utf8')); } catch {}
  const remote = local?.remote ? await httpsJson(local.remote) : null;
  return remote ? { ...remote, source: 'remote' } : { ...(local || {}), source: 'local' };
}

// ---------------------------------------------------------------
// Suggestions : PortWatch (top 3 par score), forks populaires (> 5 ★) de ces 3 dépôts,
// et recherche GitHub (par étoiles). Cache disque 30 min, l'API GitHub anonyme est limitée.
// ---------------------------------------------------------------
const PW_DATA = 'https://portwatch-vi.xyz/data/tracker.json';
const LADDER = [['loads', 10], ['boots', 20], ['menu', 30], ['world', 40], ['playable', 50]];
const GW_W = { loader: 0.2, shaders: 0.28, graphics: 0.32, proven: 0.2 };
const STAB = { unknown: 0, constant: 0, often: 0.25, sometimes: 0.55, rarely: 0.8, stable: 1 };
const c01 = (v) => (Number.isFinite(+v) ? Math.min(1, Math.max(0, +v)) : 0);
const lv = (v) => (v === true ? 1 : v === false || v == null ? 0 : c01(v));
// Même barème que portwatch-vi.xyz (assets/js/scoring.js).
function pwScore(e) {
  const gta = e.gta || {};
  let score = 10 * Object.entries(GW_W).reduce((s, [k, w]) => s + w * c01(e.groundwork?.[k]), 0);
  let prev = score, reached = 'groundwork';
  for (const [k, at] of LADDER) {
    const v = lv(gta[k]);
    if (v >= 1) { score = at; prev = at; reached = k; continue; }
    if (v > 0) score = Math.max(score, prev + v * (at - prev));
    break;
  }
  if (reached === 'playable') {
    const stab = typeof gta.stability === 'number' ? c01(gta.stability) : STAB[gta.stability] || 0;
    const q = 0.35 * c01(gta.story) + 0.25 * c01(gta.render) + 0.2 * c01((+gta.fps || 0) / 30) + 0.2 * stab;
    score = 50 + q * 50;
  }
  if (Number.isFinite(e.manualScore)) score = e.manualScore;
  return { score: Math.round(score * 10) / 10, reached };
}
const gpuFromText = (t = '') => {
  const g = [];
  if (/nvidia|rtx|gtx|geforce/i.test(t)) g.push('NVIDIA');
  if (/\bamd\b|radeon|rx ?\d{3,4}|xtx/i.test(t)) g.push('AMD');
  if (/intel|\barc\b/i.test(t)) g.push('Intel');
  return g;
};
const slimRepo = (r, extra = {}) => ({
  repo: r.full_name, url: r.html_url, stars: r.stargazers_count, forks: r.forks_count,
  desc: r.description || '', pushedAt: r.pushed_at, lang: r.language, ...extra
});

async function getSuggestions({ force = false, queries } = {}) {
  if (!force) { const c = readCache('suggest', 30 * 60 * 1000); if (c) return { ...c, cached: true }; }
  const out = { fetchedAt: new Date().toISOString(), portwatch: null, top: [], forks: [], search: [], errors: [] };

  const pw = await httpsJson(PW_DATA, 12000);
  if (pw?.efforts) {
    const efforts = pw.efforts.filter((e) => !e.nuked).map((e) => {
      const sc = pwScore(e);
      return {
        id: e.id, name: e.name, repo: typeof e.repo === 'string' && e.repo.includes('/') ? e.repo : null,
        tier: e.tier, gpu: e.gpu || [], basedOn: e.basedOn || [], summary: e.summary || '', highlights: e.highlights || [],
        fps: +(e.gta?.fps || 0), playable: sc.reached === 'playable', score: sc.score, reached: sc.reached,
        stars: e.stats?.stars || 0, pushedAt: e.stats?.pushedAt || null
      };
    }).sort((a, b) => b.score - a.score || b.stars - a.stars);
    out.portwatch = { updated: pw.updated, efforts };
    out.top = efforts.filter((e) => e.repo).slice(0, 3);
  } else out.errors.push('portwatch');

  // Forks des 3 meilleurs : les 3 plus étoilés au-delà de 5 étoiles, pour chacun.
  for (const t of out.top) {
    const list = await httpsJson(`https://api.github.com/repos/${t.repo}/forks?sort=stargazers&per_page=100`);
    if (!Array.isArray(list)) { out.errors.push('forks:' + t.repo); continue; }
    list.filter((f) => f.stargazers_count > 5).sort((a, b) => b.stargazers_count - a.stargazers_count).slice(0, 3)
      .forEach((f) => out.forks.push(slimRepo(f, { parent: t.repo, gpu: gpuFromText(`${f.name} ${f.description || ''}`).length ? gpuFromText(`${f.name} ${f.description || ''}`) : t.gpu })));
  }

  // Recherche GitHub globale, triée par étoiles.
  const qs = (queries && queries.length ? queries : ['victory language:rust']).slice(0, 4);
  const seen = new Set();
  for (const q of qs) {
    const r = await httpsJson(`https://api.github.com/search/repositories?q=${encodeURIComponent(q)}&sort=stars&order=desc&per_page=10`);
    if (!r?.items) { out.errors.push('search:' + q); continue; }
    r.items.forEach((it) => {
      if (seen.has(it.full_name)) return;
      seen.add(it.full_name);
      out.search.push(slimRepo(it, { query: q, gpu: gpuFromText(`${it.name} ${it.description || ''}`) }));
    });
  }
  out.search.sort((a, b) => b.stars - a.stars);
  out.search = out.search.slice(0, 10);

  if (out.portwatch || out.search.length) writeCache('suggest', out);
  else { const old = readCache('suggest'); if (old) return { ...old, cached: true, stale: true }; }
  return out;
}

// Cherche game_scarlett_master.exe dans les emplacements courants de chaque disque.
function detectGameDirs(exeName = 'game_scarlett_master.exe') {
  const found = new Set();
  const has = (d) => { try { return fs.existsSync(path.join(d, exeName)); } catch { return false; } };
  const subdirs = (d) => { try { return fs.readdirSync(d, { withFileTypes: true }).filter((e) => e.isDirectory()).map((e) => path.join(d, e.name)); } catch { return []; } };
  const check = (d) => { if (has(d)) found.add(d); const c = path.join(d, 'Content'); if (has(c)) found.add(c); };
  const drives = [];
  for (let c = 67; c <= 90; c++) { const r = String.fromCharCode(c) + ':\\'; if (fs.existsSync(r)) drives.push(r); }
  const home = app.getPath('home');
  const parents = [path.join(home, 'Downloads'), path.join(home, 'Desktop'), path.join(home, 'Documents'), path.join(home, 'Games')];
  for (const d of drives) {
    parents.push(d, path.join(d, 'XboxGames'), path.join(d, 'Games'), path.join(d, 'Jeux'),
      path.join(d, 'Program Files', 'Rockstar Games'), path.join(d, 'Program Files (x86)', 'Rockstar Games'),
      path.join(d, 'SteamLibrary', 'steamapps', 'common'), path.join(d, 'Program Files', 'Epic Games'));
  }
  for (const p of parents) {
    check(p);
    for (const s of subdirs(p)) {
      check(s);
      if (/gta|grand.?theft|vi\b|6/i.test(path.basename(s))) subdirs(s).forEach(check);
    }
  }
  return [...found];
}

const ICON = path.join(__dirname, 'assets', 'icon.ico');

app.whenReady().then(() => {
  Menu.setApplicationMenu(null);
  // Fenêtre de chargement affichée tout de suite, la principale se prépare derrière.
  splashWin = new BrowserWindow({ width: 420, height: 250, frame: false, resizable: false, center: true, show: true, alwaysOnTop: true, skipTaskbar: false, backgroundColor: '#0c0c0e', icon: ICON, title: 'Victory Hub' });
  splashWin.loadFile(path.join(__dirname, 'renderer', 'splash.html'));

  mainWin = new BrowserWindow({
    width: 1240, height: 740, minWidth: 960, minHeight: 600, show: false, backgroundColor: '#0c0c0e', icon: ICON, title: 'Victory Hub',
    // Barre de titre Windows retirée : la topbar de l'app sert de barre (glisser), boutons natifs par-dessus.
    titleBarStyle: 'hidden', titleBarOverlay: { color: '#00000000', symbolColor: '#ffffff', height: 40 },
    webPreferences: { contextIsolation: true, nodeIntegration: false, webviewTag: true, preload: path.join(__dirname, 'preload.js'), backgroundThrottling: false }
  });
  mainWin.loadFile(path.join(__dirname, 'renderer', 'index.html'));
  const reveal = () => {
    if (!mainWin || mainWin.isDestroyed() || mainWin.isVisible()) return;
    mainWin.show();
    if (splashWin && !splashWin.isDestroyed()) splashWin.close();
  };
  ipcMain.once('app:ready', reveal);
  setTimeout(reveal, 8000); // filet de sécurité
});

app.on('window-all-closed', () => {
  if (activeProc?.pid) spawn('taskkill', ['/pid', String(activeProc.pid), '/T', '/F'], { windowsHide: true });
  app.quit();
});

ipcMain.handle('presets:get', () => JSON.parse(fs.readFileSync(path.join(__dirname, 'presets.json'), 'utf8')));
ipcMain.handle('config:get', () => loadConfig());
ipcMain.handle('config:save', (_, cfg) => saveConfig(cfg));
ipcMain.handle('dialog:pick', async (_, type) => {
  const res = await dialog.showOpenDialog(mainWin, { properties: [type === 'dir' ? 'openDirectory' : 'openFile'] });
  return res.canceled ? null : res.filePaths[0];
});
ipcMain.handle('ps:run', async (_, action, opts) => {
  const res = await runPs(action, opts, action !== 'state');
  if (action === 'state' && res.code === 0) { try { JSON.parse(res.stdout); writeCache('state', res.stdout); } catch {} }
  return res;
});
ipcMain.handle('state:cached', () => readCache('state'));
ipcMain.handle('suggest:get', (_, opts) => getSuggestions(opts || {}));
ipcMain.handle('ps:cancel', () => activeProc?.pid ? (spawn('taskkill', ['/pid', String(activeProc.pid), '/T', '/F'], { windowsHide: true }), true) : false);
ipcMain.handle('shell:open', (_, url) => /^https:\/\//.test(url) && shell.openExternal(url));
ipcMain.handle('github:info', (_, url) => fetchGithubInfo(url));
ipcMain.handle('local:scan', (_, root) => scanLocalVersions(root));
ipcMain.handle('tracker:get', () => loadTracker());
ipcMain.handle('sys:info', () => ({
  cpu: (os.cpus()[0]?.model || '').replace(/\s+/g, ' ').trim(),
  threads: os.cpus().length,
  ramGB: Math.round(os.totalmem() / 1073741824),
  freeGB: +(os.freemem() / 1073741824).toFixed(1),
  os: `Windows ${os.release()}`
}));
// Etat du jeu : process victory*.exe, mémoire, et la légende de fenêtre
// « | VIctory 22 fps 45.1 ms/frame 3300 draws/frame » mise à jour chaque seconde par le moteur.
const CAPTION_RE = /VIctory\s+([\d.]+)\s*fps\s+([\d.]+)\s*ms\/frame\s+([\d.]+)\s*draws\/frame/i;
ipcMain.handle('game:status', () => new Promise((resolve) => {
  execFile('tasklist', ['/V', '/FO', 'CSV', '/NH', '/FI', 'IMAGENAME eq victory*'], { windowsHide: true, timeout: 4000 }, (err, out) => {
    if (err) return resolve({ running: false });
    let memKB = 0, running = false, perf = null;
    for (const line of out.split(/\r?\n/)) {
      if (!line.startsWith('"')) continue;
      const cols = line.slice(1, -1).split('","');
      if (!GAME_PROCS.includes((cols[0] || '').toLowerCase())) continue;
      running = true;
      memKB += parseInt((cols[4] || '0').replace(/[^\d]/g, ''), 10) || 0;
      const m = CAPTION_RE.exec(cols[cols.length - 1] || '');
      if (m) perf = { fps: +m[1], ms: +m[2], draws: +m[3] };
    }
    resolve({ running, memMB: Math.round(memKB / 1024), freeGB: +(os.freemem() / 1073741824).toFixed(1), perf });
  });
}));

// ---------------------------------------------------------------
// Discord Rich Presence (IPC local de Discord, sans dépendance).
// Application Discord officielle « Grand Theft Auto VI » : vrai nom et vraie icône du jeu.
// ---------------------------------------------------------------
const net = require('net');
const DISCORD_APP_ID = '1445160676522856458';
const GTA6_ICON = 'https://cdn.discordapp.com/app-icons/1445160676522856458/251322eb2a778edc62ecce8d791e3701.png?size=512';
const rpc = { sock: null, ready: false, pending: null, connecting: false };
function rpcSend(op, payload) {
  if (!rpc.sock) return;
  const json = Buffer.from(JSON.stringify(payload), 'utf8');
  const head = Buffer.alloc(8);
  head.writeInt32LE(op, 0); head.writeInt32LE(json.length, 4);
  rpc.sock.write(Buffer.concat([head, json]));
}
function rpcConnect(i = 0) {
  if (rpc.sock || rpc.connecting || process.platform !== 'win32') return;
  if (i > 9) return;
  rpc.connecting = true;
  const sock = net.createConnection(`\\\\?\\pipe\\discord-ipc-${i}`);
  sock.once('connect', () => {
    rpc.connecting = false; rpc.sock = sock;
    rpcSend(0, { v: 1, client_id: DISCORD_APP_ID });
  });
  sock.on('data', (buf) => {
    // op 1 / evt READY après le handshake
    try { const msg = JSON.parse(buf.slice(8).toString('utf8')); if (msg.evt === 'READY') { rpc.ready = true; if (rpc.pending !== null) rpcActivity(rpc.pending); } } catch {}
  });
  sock.on('error', () => { rpc.connecting = false; if (!rpc.sock) rpcConnect(i + 1); });
  sock.on('close', () => { rpc.sock = null; rpc.ready = false; rpc.connecting = false; });
}
function rpcActivity(activity) {
  rpc.pending = activity;
  if (!rpc.sock) { if (activity) rpcConnect(); return; }
  if (!rpc.ready) return;
  rpcSend(1, { cmd: 'SET_ACTIVITY', args: { pid: process.pid, activity: activity || undefined }, nonce: String(Date.now()) + Math.random() });
}
ipcMain.handle('rpc:set', (_, kind, info = {}) => {
  if (kind === 'launching') {
    rpcActivity({ details: 'Launching GTA VI in Victory Hub !', state: info.preset ? `Preset: ${info.preset}` : 'Victory Hub',
      assets: { large_image: GTA6_ICON, large_text: 'Grand Theft Auto VI' }, instance: false });
  } else if (kind === 'playing') {
    rpcActivity({ details: 'Playing GTA VI', state: info.preset ? `${info.preset} · via Victory Hub` : 'via Victory Hub',
      timestamps: { start: Math.floor((info.start || Date.now()) / 1000) },
      assets: { large_image: GTA6_ICON, large_text: 'Grand Theft Auto VI' }, instance: false });
  } else {
    rpcActivity(null);
  }
  return true;
});

ipcMain.handle('game:kill', () => new Promise((resolve) => {
  const args = ['/T', '/F'];
  GAME_PROCS.forEach((p) => args.push('/IM', p));
  execFile('taskkill', args, { windowsHide: true }, () => resolve(true));
}));
ipcMain.handle('game:detect', (_, exe) => detectGameDirs(exe || undefined));
