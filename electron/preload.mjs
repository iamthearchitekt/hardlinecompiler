import { contextBridge } from 'electron';

contextBridge.exposeInMainWorld('electronAPI', {
  // Methods for inter-process communication
});
