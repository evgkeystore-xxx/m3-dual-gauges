'use strict';
// Local lease service: observes the already active Drive Recorder receiver, never requests
// a camera mode, writes an ECU, or overrides an OEM parking view. Only fixed decoder executable.
const fs=require('fs'),net=require('net'),crypto=require('crypto'),spawn=require('child_process').spawn;
const SOCK='/run/pops-oem-rear/ctl.sock',RX='/var/opt/iteriodev-drplay/recd.sock',BIN='/var/opt/iteriodev-turnview/current/mgu-camcluster';
let owner=null,child=null,file=null,last=0,rxWait=false,next=0,active=false,decoding=false,stopping=false,lastStatus='';
function write(s){if(owner&&!owner.destroyed&&s!==lastStatus){lastStatus=s;owner.write(s+'\n');}}
function drop(){decoding=false;if(child&&!stopping){stopping=true;const c=child;try{c.stdin.end('hu off\n');c.kill('SIGTERM');}catch(e){}setTimeout(()=>{if(child===c)try{c.kill('SIGKILL');}catch(e){}},1200).unref();}}
function release(s){if(owner!==s)return;owner=null;active=false;lastStatus='';drop();}
function query(){return new Promise(resolve=>{let s,b='',done=false;const finish=v=>{if(done)return;done=true;clearTimeout(t);if(s)s.destroy();resolve(v);};const t=setTimeout(()=>finish(null),900);
 try{s=net.createConnection(RX);}catch(e){return finish(null);}s.on('connect',()=>s.write('hello\nstatus\n'));s.on('error',()=>finish(null));s.on('close',()=>finish(null));s.on('data',d=>{b+=d.toString();if(b.length>4096)return finish(null);let i;while((i=b.indexOf('\n'))>=0){const f=b.slice(0,i).trim().split('\t');b=b.slice(i+1);if(f[0]==='status'&&f.length>=6)return finish(f[1]==='RECORDING'&&Number(f[4])>0&&Number(f[5])===2);}});});}
function launch(){next=Date.now()+15000;try{fs.accessSync(BIN,fs.constants.X_OK);const real=fs.realpathSync(BIN),st=fs.statSync(real);if(!st.isFile()||st.uid!==0||(st.mode&0o022)||!real.startsWith('/var/opt/iteriodev-turnview/'))throw Error('UNTRUSTED_DECODER');
 file='/dev/shm/mgu-video-pops-bmw-'+crypto.randomBytes(16).toString('hex');if(fs.existsSync(file))throw Error('ALREADY_EXISTS');
 const c=spawn(real,['--camera','rear','--control','stdin','--fps','10','--hu',file],{stdio:['pipe','pipe','pipe'],env:{PATH:'/usr/bin:/bin',HOME:'/root',LANG:'C'}});child=c;stopping=false;let b='';c.stdin.on('error',()=>{});c.stderr.on('data',()=>{});c.stdout.on('data',d=>{if(child!==c||stopping)return;b+=d.toString();if(b.length>8192)b='';let i;while((i=b.indexOf('\n'))>=0){const l=b.slice(0,i).trim();b=b.slice(i+1);if(/^hu (off|waiting|decoding|stalled)$/.test(l)){decoding=l==='hu decoding';if(!decoding)write('WAITING_FRAMES');}}});c.on('error',()=>write('DECODER_ERROR'));c.on('close',()=>{if(child!==c)return;child=null;stopping=false;decoding=false;try{const st=fs.lstatSync(file);if(st.isFile()&&st.uid===0)fs.unlinkSync(file);}catch(e){}file=null;write('DECODER_STOPPED');});c.stdin.write('video off\nhu on\n');write('STARTING');
 }catch(e){write(e.code==='ENOENT'?'MISSING_TURNVIEW':e.code==='EACCES'?'DENIED':'DECODER_ERROR');}}
function frameOK(){try{const st=fs.lstatSync(file);return st.isFile()&&st.uid===0&&st.size>=64&&st.size<=12583000;}catch(e){return false;}}
const server=net.createServer(s=>{if(owner){s.end('BUSY\n');return;}owner=s;last=Date.now();active=false;lastStatus='';s.setEncoding('utf8');let b='';s.on('data',d=>{b+=d;if(b.length>100){s.destroy();return;}let i;while((i=b.indexOf('\n'))>=0){const l=b.slice(0,i);b=b.slice(i+1);if(l==='VIEW'){active=true;last=Date.now();}else if(l==='STOP'){s.end();release(s);}else{s.destroy();return;}}});s.on('error',()=>release(s));s.on('close',()=>release(s));});
try{fs.unlinkSync(SOCK);}catch(e){if(e.code!=='ENOENT')throw e;}
server.listen(SOCK,()=>fs.chmodSync(SOCK,0o666));
setInterval(()=>{if(!owner||!active||Date.now()-last>2200){drop();if(owner&&Date.now()-last>2200)owner.destroy();return;}if(rxWait)return;rxWait=true;query().then(ok=>{rxWait=false;if(!owner||!active||Date.now()-last>2200){drop();return;}if(!ok){drop();write(ok===null?'RX_UNAVAILABLE':'REAR_NOT_ACTIVE');return;}if(!child&&Date.now()>=next)launch();if(decoding&&frameOK())write('FRAME '+file);});},1000);
process.on('SIGTERM',()=>{drop();if(owner)owner.destroy();server.close();setTimeout(()=>process.exit(0),1500);});
