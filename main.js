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
const configPath = () => path.join(app.getPath('appData'), 'victory-hub', 'config.json');

function loadConfig() {
  const def = { root: '', gameDir: '', gameExeName: 'game_scarlett_master.exe', presetId: 'series-s-med', customPreset: null, onboarded: false };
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
    const req = https.get(`https://api.github.com/repos/${m[1]}/${m[2]}`, { headers: { 'User-Agent': 'VictoryHub' } }, (res) => {
      let raw = '';
      res.on('data', (c) => (raw += c));
      res.on('end', () => {
        try {
          const j = JSON.parse(raw);
          resolve({ fullName: j.full_name, desc: j.description, stars: j.stargazers_count, pushedAt: j.pushed_at });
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

function httpsJson(url, timeout = 6000) {
  return new Promise((resolve) => {
    if (!/^https:\/\//.test(url || '')) return resolve(null);
    const req = https.get(url, { headers: { 'User-Agent': 'VictoryHub' }, timeout }, (res) => {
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

app.whenReady().then(() => {
  Menu.setApplicationMenu(null);
  splashWin = new BrowserWindow({ width: 380, height: 160, frame: false, alwaysOnTop: true, backgroundColor: '#000000', resizable: false });
  splashWin.loadFile(path.join(__dirname, 'renderer', 'splash.html'));

  mainWin = new BrowserWindow({
    width: 1140, height: 700, minWidth: 960, minHeight: 600, show: false, backgroundColor: '#090612',
    webPreferences: { contextIsolation: true, nodeIntegration: false, webviewTag: true, preload: path.join(__dirname, 'preload.js') }
  });
  mainWin.loadFile(path.join(__dirname, 'renderer', 'index.html'));
  mainWin.once('ready-to-show', () => setTimeout(() => { if (splashWin && !splashWin.isDestroyed()) splashWin.close(); mainWin.show(); }, 900));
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
ipcMain.handle('ps:run', (_, action, opts) => runPs(action, opts, action !== 'state'));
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
// Etat du jeu : process victory(.exe|_sm.exe) + memoire utilisee
ipcMain.handle('game:status', () => new Promise((resolve) => {
  execFile('tasklist', ['/FO', 'CSV', '/NH'], { windowsHide: true }, (err, out) => {
    if (err) return resolve({ running: false });
    let memKB = 0, running = false;
    for (const line of out.split(/\r?\n/)) {
      const cols = line.split('","').map((c) => c.replace(/"/g, ''));
      if (GAME_PROCS.includes((cols[0] || '').toLowerCase())) { running = true; memKB += parseInt((cols[4] || '0').replace(/[^\d]/g, ''), 10) || 0; }
    }
    resolve({ running, memMB: Math.round(memKB / 1024), freeGB: +(os.freemem() / 1073741824).toFixed(1) });
  });
}));
ipcMain.handle('game:kill', () => new Promise((resolve) => {
  const args = ['/T', '/F'];
  GAME_PROCS.forEach((p) => args.push('/IM', p));
  execFile('taskkill', args, { windowsHide: true }, () => resolve(true));
}));
ipcMain.handle('game:detect', (_, exe) => detectGameDirs(exe || undefined));
