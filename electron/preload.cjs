const { contextBridge, ipcRenderer } = require('electron');

contextBridge.exposeInMainWorld('electronAPI', {
  // Reserved for explicit backend commands (like writing .wav files to disk later)
});
