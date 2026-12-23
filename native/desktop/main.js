const {app,BrowserWindow,protocol,Menu,shell,powerSaveBlocker,globalShortcut}=require('electron'),path=require('path'),fs=require('fs');
const WWW=path.join(__dirname,'www'),SMOKE=process.env.QB_SMOKE;
const MIME={html:'text/html; charset=utf-8',js:'text/javascript; charset=utf-8',css:'text/css; charset=utf-8',png:'image/png',jpg:'image/jpeg',webp:'image/webp',woff2:'font/woff2',mp3:'audio/mpeg',webmanifest:'application/manifest+json'};
protocol.registerSchemesAsPrivileged([{scheme:'app',privileges:{standard:true,secure:true,supportFetchAPI:true,stream:true,codeCache:true}}]);
app.commandLine.appendSwitch('autoplay-policy','no-user-gesture-required');
if(!app.requestSingleInstanceLock())app.quit();
let win;app.on('second-instance',()=>{if(win){if(win.isMinimized())win.restore();win.focus();}});
app.whenReady().then(async()=>{
  Menu.setApplicationMenu(null);
  protocol.handle('app',async r=>{const p=path.normalize(path.join(WWW,decodeURIComponent(new URL(r.url).pathname)));if(!p.startsWith(WWW))return new Response('',{status:403});
    try{const b=await fs.promises.readFile(p);return new Response(b,{headers:{'content-type':MIME[p.split('.').pop()]||'application/octet-stream'}});}catch{return new Response('',{status:404});}});
  win=new BrowserWindow({width:1100,height:860,minWidth:420,minHeight:600,show:false,backgroundColor:'#0b1a14',icon:path.join(__dirname,'icon.png'),title:'كتاب القرآن',webPreferences:{contextIsolation:true,sandbox:true,nodeIntegration:false}});
  win.once('ready-to-show',()=>{win.maximize();win.show();});powerSaveBlocker.start('prevent-display-sleep');
  win.webContents.on('before-input-event',(e,i)=>{if(i.type==='keyDown'&&i.key==='F11'){win.setFullScreen(!win.isFullScreen());e.preventDefault();}});
  win.webContents.setWindowOpenHandler(({url})=>{if(/^https:/.test(url))shell.openExternal(url);return{action:'deny'}});
  win.webContents.on('will-navigate',(e,u)=>{if(!u.startsWith('app://book/'))e.preventDefault();});
  await win.loadURL('app://book/index.html');if(SMOKE)require('fs').writeFileSync(SMOKE+'.json',JSON.stringify(await smoke()));if(SMOKE)app.quit();
});
app.on('window-all-closed',()=>app.quit());
async function smoke(){const J=s=>win.webContents.executeJavaScript(s,true),W=t=>new Promise(r=>setTimeout(r,t)),S=async n=>fs.writeFileSync(SMOKE+n+'.png',(await win.webContents.capturePage()).toPNG());const o={};
  try{await W(5000);await J("$('skip').click()");await W(2000);await S(1);await J("openScene(100,0)");await W(7000);o.st=await J("JSON.stringify(LV.st)");await S(2);await J("LV.close()");
    o.film=await J("FILM.make({key:'Husary_128kbps',sid:108,from:2,to:2,rate:1,bism:false},()=>{}).then(r=>JSON.stringify([r.w,r.h,r.len,r.blob.size]),e=>'ERR '+(e.message||e))");}catch(e){o.err=String(e);}return o;}
