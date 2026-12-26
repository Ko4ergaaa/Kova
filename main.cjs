const {app,BrowserWindow,shell,ipcMain,net}=require('electron')
const path=require('node:path')
app.setName('Kova')
ipcMain.handle('catalog',async (_,{query,sort,filters,version,offset})=>{
  const params=new URLSearchParams({facets:JSON.stringify([['project_type:modpack'],...filters.filter(g=>g.length).map(g=>g.map(v=>'categories:'+v)),...(version?[['versions:'+version]]:[])]),limit:'24',index:sort,offset:String(offset),query:String(query).slice(0,100)})
  const r=await net.fetch('https://api.modrinth.com/v2/search?'+params,{headers:{'User-Agent':'Ko4ergaaa/Kova/0.1.0 (https://github.com/Ko4ergaaa/Kova)'},signal:AbortSignal.timeout(12000)})
  if(!r.ok) throw Error(String(r.status))
  const json=await r.json(); return {total:json.total_hits,items:json.hits.map(p=>({id:p.project_id,title:p.title,author:p.author,icon:p.icon_url,downloads:p.downloads,description:p.description,tags:p.categories,followers:p.follows}))}
})
ipcMain.handle('open',(_,id)=>{
  if(id==='curseforge') return shell.openExternal('https://www.curseforge.com/minecraft/search?class=modpacks')
  if(/^[a-zA-Z0-9]+$/.test(id)) return shell.openExternal('https://modrinth.com/modpack/'+id)
})
app.whenReady().then(()=>{
 const w=new BrowserWindow({width:1220,height:840,minWidth:930,minHeight:680,backgroundColor:'#101218',titleBarStyle:'hidden',titleBarOverlay:{color:'#1d2025',symbolColor:'#c7cbd3',height:44},autoHideMenuBar:true,webPreferences:{preload:path.join(__dirname,'preload.cjs'),sandbox:true,contextIsolation:true,nodeIntegration:false}})
 w.webContents.setWindowOpenHandler(()=>({action:'deny'}))
 w.webContents.on('will-navigate',e=>e.preventDefault())
 w.loadFile(path.join(__dirname,'dist','index.html'))
})
app.on('window-all-closed',()=>app.quit())
