// Modules
const {app, BrowserWindow,ipcMain} = require('electron')
const windowStateKeeper = require('electron-window-state')
const path = require('path')
// Keep a global reference of the window object, if you don't, the window will
// be closed automatically when the JavaScript object is garbage collected.
let mainWindow

ipcMain.on('new-item',(event,itemUrl)=>{
  setTimeout(() => {
    event.sender.send('new-item-success','New item from main process')
  }, 2000);
})
// Create a new BrowserWindow when `app` is ready
function createWindow () {

  // Win state keeper
  let state = windowStateKeeper({
    defaultWidth: 500, defaultHeight: 650
  })

  mainWindow = new BrowserWindow({
    x: state.x, y: state.y,
    width: state.width, height: state.height,
    minWidth: 350, maxWidth: 650, minHeight: 300,
    webPreferences: {
     preload: path.join(__dirname, 'preload.js'),
    }
  })
  mainWindow.loadFile('renderer/main.html')


  state.manage(mainWindow)

 
  // mainWindow.webContents.openDevTools();

  mainWindow.on('closed',  () => {
    mainWindow = null
  })
}

app.on('ready', createWindow)

app.on('window-all-closed', () => {
  if (process.platform !== 'darwin') app.quit()
})

app.on('activate', () => {
  if (mainWindow === null) createWindow()
})
