const { app, BrowserWindow, ipcMain, dialog } = require('electron');
const path = require('path');
const fs = require('fs');

function createWindow() {
  const mainWindow = new BrowserWindow({
    width: 1400,
    height: 900,
    minWidth: 1024,
    minHeight: 768,
    backgroundColor: '#000000',
    titleBarStyle: 'hidden',
    titleBarOverlay: {
      color: '#000000',
      symbolColor: '#82F9A3',
      height: 32
    },
    webPreferences: {
      preload: path.join(__dirname, 'preload.js'),
      nodeIntegration: false,
      contextIsolation: true
    },
    autoHideMenuBar: true,
    title: "Hardline Compiler",
    show: true
  });

  const isDev = process.env.NODE_ENV === 'development';

  if (isDev) {
    mainWindow.loadURL('http://localhost:5173');
  } else {
    mainWindow.loadFile(path.join(__dirname, '../dist/index.html'));
  }
}

app.whenReady().then(() => {
  createWindow();

  app.on('activate', () => {
    if (BrowserWindow.getAllWindows().length === 0) createWindow();
  });
});



ipcMain.handle('file:save', async (event, content) => {
  const { filePath } = await dialog.showSaveDialog({
    title: 'Save Shader Code',
    defaultPath: 'shader.txt',
    filters: [{ name: 'Text Files', extensions: ['txt'] }, { name: 'All Files', extensions: ['*'] }]
  });
  if (filePath) {
    fs.writeFileSync(filePath, content);
    return true;
  }
  return false;
});

ipcMain.handle('file:open', async () => {
  const { filePaths } = await dialog.showOpenDialog({
    title: 'Load Shader Code',
    filters: [{ name: 'Text Files', extensions: ['txt'] }, { name: 'All Files', extensions: ['*'] }],
    properties: ['openFile']
  });
  if (filePaths && filePaths.length > 0) {
    return fs.readFileSync(filePaths[0], 'utf-8');
  }
  return null;
});

ipcMain.handle('file:saveBuffer', async (event, { content, extension, title }) => {
  const { filePath } = await dialog.showSaveDialog({
    title: title || 'Save File',
    defaultPath: `output.${extension}`,
    filters: [{ name: 'Audio Files', extensions: [extension] }, { name: 'All Files', extensions: ['*'] }]
  });
  if (filePath) {
    fs.writeFileSync(filePath, Buffer.from(content));
    return true;
  }
  return false;
});

ipcMain.on('app:quit', () => {
  app.quit();
});

app.on('window-all-closed', () => {
  if (process.platform !== 'darwin') app.quit();
});
