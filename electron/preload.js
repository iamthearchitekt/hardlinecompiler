const { contextBridge, ipcRenderer } = require('electron');

contextBridge.exposeInMainWorld('electronAPI', {
  saveFile: (content) => ipcRenderer.invoke('file:save', content),
  saveBuffer: (content, extension, title) => ipcRenderer.invoke('file:saveBuffer', { content, extension, title }),
  openFile: () => ipcRenderer.invoke('file:open'),
  quitApp: () => ipcRenderer.send('app:quit')
});
