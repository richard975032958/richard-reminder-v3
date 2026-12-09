const {app,BrowserWindow,Tray,Menu,nativeImage}=require('electron');const path=require('path');
let win,tray,quitting=false;app.setAppUserModelId('com.richard.reminder');
if(!app.requestSingleInstanceLock())app.quit();
app.on('second-instance',()=>{if(win){win.show();win.focus()}});
app.whenReady().then(()=>{Menu.setApplicationMenu(null);
 const icon=nativeImage.createFromPath(path.join(__dirname,'icon.png'));
 win=new BrowserWindow({width:1100,height:780,title:'RICHARD REMINDER',icon,backgroundColor:'#0f1220',webPreferences:{backgroundThrottling:false}});
 win.loadFile(path.join(__dirname,'www','index.html'));
 win.on('close',e=>{if(!quitting){e.preventDefault();win.hide()}}); // keep running in tray so reminders still fire
 tray=new Tray(icon.resize({width:16,height:16}));tray.setToolTip('RICHARD REMINDER');
 tray.setContextMenu(Menu.buildFromTemplate([{label:'Open',click:()=>win.show()},{label:'Quit completely',click:()=>{quitting=true;app.quit()}}]));
 tray.on('click',()=>win.show());
 if(app.isPackaged||process.env.RR_AUTOSTART)app.setLoginItemSettings({openAtLogin:true});});
