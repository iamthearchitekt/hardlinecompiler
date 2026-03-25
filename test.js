const electron = require('electron');
console.log("Keys in electron:", Object.keys(electron));
console.log("App inside electron:", electron.app);
if (electron.app) {
  electron.app.quit();
} else {
  process.exit(1);
}
