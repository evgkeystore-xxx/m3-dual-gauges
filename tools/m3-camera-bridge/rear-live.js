'use strict';
// Feed live I420 from an authorized camera decoder, not a saved recording.
// Usage: decoder | node rear-live.js; fixed output 640x360 I420 at 10 fps.
const fs=require('fs'),p='/dev/shm/mgu-video-pops-rear',m='/dev/shm/pops-rear-live.json';
const source=process.env.POPS_CAMERA_SOURCE==='external'?'rear-live-external':'rear-live';
const w=640,h=360,n=3,len=w*h*3/2;
let fd,metaOwned=false,seq=0,slot=0,buf=Buffer.alloc(0),closed=false;
function writeAll(fd,b,pos){let i=0;while(i<b.length){const n=fs.writeSync(fd,b,i,b.length-i,pos+i);if(!n)throw Error('WRITE');i+=n;}}
function finish(code){if(closed)return;closed=true;try{if(fd!==undefined){fs.closeSync(fd);fs.unlinkSync(p);}}catch(e){}try{if(metaOwned)fs.unlinkSync(m);}catch(e){}process.exitCode=code;}
try{fd=fs.openSync(p,'wx',0o644);const mf=fs.openSync(m,'wx',0o644);metaOwned=true;fs.closeSync(mf);fs.ftruncateSync(fd,64+len*n);const hdr=Buffer.alloc(64);[0x4656474d,1,w,h,0,0,n,1,0,0].forEach((v,i)=>hdr.writeUInt32LE(v,i*4));writeAll(fd,hdr,0);}
catch(e){console.error('Nie można utworzyć źródła:',e.code||e.message);finish(1);}
if(!closed){process.stdin.on('data',d=>{try{buf=Buffer.concat([buf,d]);while(buf.length>=len){slot=(slot+1)%n;writeAll(fd,buf.slice(0,len),64+slot*len);buf=buf.slice(len);seq=(seq+1)>>>0||1;const a=Buffer.alloc(4);a.writeUInt32LE(slot);writeAll(fd,a,20);a.writeUInt32LE(seq);writeAll(fd,a,16);const tmp=m+'.'+process.pid;const mf=fs.openSync(tmp,'wx',0o644);try{fs.writeFileSync(mf,JSON.stringify({source:source,seq,at:Date.now()}));}finally{fs.closeSync(mf);}fs.renameSync(tmp,m);}}catch(e){console.error('Błąd źródła:',e.code||e.message);finish(1);process.stdin.destroy();}});
 process.stdin.on('end',()=>finish(0));process.stdin.on('error',()=>finish(1));process.on('SIGINT',()=>{finish(0);process.stdin.destroy();});process.on('SIGTERM',()=>{finish(0);process.stdin.destroy();});}
