const electron = require('electron');
console.log("ELECTRON MODULE EXPORTS: ", Object.keys(electron));
console.log("APP OBJECT: ", electron.app);
if (electron.app) {
  electron.app.whenReady().then(() => {
    console.log("APP READY");
    electron.app.quit();
  });
} else {
  console.log("APP IS UNDEFINED! EXITING!");
  process.exit(1);
}
