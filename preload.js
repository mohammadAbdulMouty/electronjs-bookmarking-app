const { contextBridge,ipcRenderer } = require("electron")

contextBridge.exposeInMainWorld('electronAPI', {
  sendNewItem: (url) => ipcRenderer.send('new-item', url),
  newItemSuccess:(callback)=>{
    ipcRenderer.on('new-item-success',(e, newItem)=>{
        console.log(newItem)
        callback(e,newItem)
    })
  }
})