const fs=require('node:fs')
const dir='release/Kova'
fs.cpSync('node_modules/electron/dist',dir,{recursive:true})
const app=dir+'/resources/app'
fs.mkdirSync(app,{recursive:true})
for (const name of ['dist','main.cjs','preload.cjs','package.json']) fs.cpSync(name,app+'/'+name,{recursive:true})
fs.renameSync(dir+'/electron.exe',dir+'/Kova.exe')
