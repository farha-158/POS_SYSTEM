const { app, BrowserWindow } = require('electron');
const { exec } = require('child_process');
const path = require('path');

let serverProcess;

function createWindow() {
  const win = new BrowserWindow({
    width: 1200,
    height: 800,
    webPreferences: {
      nodeIntegration: true,
      contextIsolation: false,
    }
  });

  win.loadURL('http://localhost:3000');
}

app.whenReady().then(() => {
  const serverPath = path.join(__dirname, 'app.js');

  serverProcess = exec(`node ${serverPath}`);

  serverProcess.stdout.on('data', (data) => {
    console.log(`[Server]: ${data}`);
    
    // لو السيرفر بدأ نفتح النافذة
    if (data.toString().toLowerCase().includes('server work')) {
      createWindow();
    }
  });

  serverProcess.stderr.on('data', (data) => {
    console.error(`[Server Error]: ${data}`);
  });

  serverProcess.on('close', (code) => {
    console.log(`[Server closed with code ${code}]`);
  });
});

app.on('window-all-closed', () => {
  if (serverProcess) serverProcess.kill(); // وقف السيرفر
  if (process.platform !== 'darwin') app.quit();
});
