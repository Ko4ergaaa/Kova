const {contextBridge,ipcRenderer}=require('electron')
contextBridge.exposeInMainWorld('launcher',{catalog:q=>ipcRenderer.invoke('catalog',q),open:id=>ipcRenderer.invoke('open',id)})
