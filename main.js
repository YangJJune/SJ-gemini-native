const { app, BrowserWindow, Menu } = require('electron');
const path = require('path');

let mainWindow;

function createWindow() {
  // 메뉴바 제거
  Menu.setApplicationMenu(null);

  mainWindow = new BrowserWindow({
    width: 1200,
    height: 800,
    webPreferences: {
      nodeIntegration: false,
      contextIsolation: true,
      webviewTag: false
    },
    icon: path.join(__dirname, 'icon.ico'),
    title: 'Gemini'
  });

  // Gemini 웹사이트 로드
  mainWindow.loadURL('https://gemini.google.com');

  // 개발자 도구 (필요시 주석 해제)
  // mainWindow.webContents.openDevTools();

  // 외부 링크는 기본 브라우저에서 열기
  mainWindow.webContents.setWindowOpenHandler(({ url }) => {
    require('electron').shell.openExternal(url);
    return { action: 'deny' };
  });

  mainWindow.on('closed', () => {
    mainWindow = null;
  });
}

app.on('ready', createWindow);

app.on('window-all-closed', () => {
  if (process.platform !== 'darwin') {
    app.quit();
  }
});

app.on('activate', () => {
  if (mainWindow === null) {
    createWindow();
  }
});

// User Agent 설정 (Gemini가 모바일로 인식하지 않도록)
app.on('web-contents-created', (event, contents) => {
  contents.setUserAgent(contents.getUserAgent().replace(/Electron\/[^\s]+\s/, ''));
});
