const { contextBridge, ipcRenderer } = require('electron');

contextBridge.exposeInMainWorld('victoryHub', {
  getPresets: () => ipcRenderer.invoke('presets:get'),
  getConfig: () => ipcRenderer.invoke('config:get'),
  saveConfig: (cfg) => ipcRenderer.invoke('config:save', cfg),
  pickPath: (type) => ipcRenderer.invoke('dialog:pick', type),
  run: (action, opts) => ipcRenderer.invoke('ps:run', action, opts),
  cancel: () => ipcRenderer.invoke('ps:cancel'),
  openUrl: (url) => ipcRenderer.invoke('shell:open', url),
  getGithubInfo: (url) => ipcRenderer.invoke('github:info', url),
  scanLocal: (root) => ipcRenderer.invoke('local:scan', root),
  getTracker: () => ipcRenderer.invoke('tracker:get'),
  detectGame: (exe) => ipcRenderer.invoke('game:detect', exe),
  sysInfo: () => ipcRenderer.invoke('sys:info'),
  gameStatus: () => ipcRenderer.invoke('game:status'),
  killGame: () => ipcRenderer.invoke('game:kill'),
  stateCached: () => ipcRenderer.invoke('state:cached'),
  getSuggestions: (opts) => ipcRenderer.invoke('suggest:get', opts),
  ready: () => ipcRenderer.send('app:ready'),
  rpc: (kind, info) => ipcRenderer.invoke('rpc:set', kind, info),
  onLog: (cb) => {
    const listener = (_, payload) => cb(payload);
    ipcRenderer.on('ps:log', listener);
    return () => ipcRenderer.removeListener('ps:log', listener);
  }
});
