'use strict';
// Temporary, narrowly scoped diagnostic ingress. Never change routes, OEM firewall tables,
// or the Store's port. Uplink rules are installed only while an unexpired QR exists.
const fs=require('fs'),os=require('os'),cp=require('child_process'),path=require('path');
const RUN=process.env.M3_DIAG_RUN||'/run/m3-suite-diagnostics',TAG='m3-suite-qr-8471';
function json(p){try{const st=fs.statSync(p);if(!st.isFile()||st.size>262144)return null;return JSON.parse(fs.readFileSync(p,'utf8'));}catch(e){return null;}}
function valid(a){const n=String(a).split('.').map(Number);return n.length===4&&n.every(x=>Number.isInteger(x)&&x>=0&&x<=255)&&(n[0]===10||n[0]===172&&n[1]>=16&&n[1]<=31||n[0]===192&&n[1]===168);}
function iface(n){return typeof n==='string'&&/^[a-zA-Z0-9_.:-]{1,32}$/.test(n);}
function ipnum(a){return a.split('.').reduce((n,x)=>(n*256+Number(x))>>>0,0);}
function subnet(a,p){p=Math.max(24,Math.min(32,p));const n=(ipnum(a)&(0xffffffff<<(32-p)))>>>0;return [n>>>24,n>>>16&255,n>>>8&255,n&255].join('.')+'/'+p;}
function command(bin,args){try{return {ok:true,out:cp.execFileSync(bin,args,{encoding:'utf8',timeout:1200,maxBuffer:524288,stdio:['ignore','pipe','pipe']})};}catch(e){return {ok:false,out:String(e.stderr||e.message).slice(0,200)};}}
function findBin(names){return names.find(x=>fs.existsSync(x));}
const nft=findBin(['/usr/sbin/nft','/sbin/nft','/usr/bin/nft','/bin/nft']);
let lastWifi=0,wifiNames={};
function wirelessNames(){if(Date.now()-lastWifi<10000)return wifiNames;lastWifi=Date.now();wifiNames={};const iw=findBin(['/usr/sbin/iw','/sbin/iw','/usr/bin/iw']);if(iw){const a=command(iw,['dev']);if(a.ok){let k='';for(const line of a.out.split('\n')){let m=line.trim().match(/^Interface (\S+)$/);if(m){k=m[1];continue;}m=line.trim().match(/^ssid (.+)$/);if(k&&m)wifiNames[k]=m[1].slice(0,64);}}}return wifiNames;}
function info(){const st=json('/run/mgu-uplink/status.json')||{},lease=json('/run/mgu-uplink/lease.json')||{},w=st.wifi||{},rows=[],names=wirelessNames();let all={};try{all=os.networkInterfaces();}catch(e){}
 for(const name of Object.keys(all)){if(!iface(name))continue;for(const x of all[name]||[]){if(x.internal||!valid(x.address))continue;const uplink=lease.interface===name&&lease.ip===x.address;const wifi=/^(wl|p2p|ap)/i.test(name);if(!wifi&&!uplink)continue;const ssid=uplink&&['connected','online'].includes(w.link)?w.ssid:names[name];rows.push({ip:x.address,interface:name,ssid:ssid||null,kind:uplink?'uplink':'hotspot',prefix:uplink?Number(lease.prefix):null,router:uplink&&valid(lease.router)?lease.router:null});}}
 // Some SDK namespaces cannot enumerate the lease but the root state is authoritative.
 if(iface(lease.interface)&&valid(lease.ip)&&!rows.some(r=>r.ip===lease.ip))rows.push({ip:lease.ip,interface:lease.interface,ssid:['connected','online'].includes(w.link)?w.ssid||null:null,kind:'uplink',prefix:Number(lease.prefix),router:valid(lease.router)?lease.router:null});
 rows.sort((a,b)=>Number(b.kind==='uplink')-Number(a.kind==='uplink'));
 return {rows,ssid:['connected','online'].includes(w.link)?w.ssid||null:null,wifiLink:w.link||null,lease:lease.ip||null};
}
function table(){if(!nft)return null;const res=command(nft,['-j','-a','list','table','inet','mgu_uplink']);if(!res.ok)return null;try{return JSON.parse(res.out).nftables||[];}catch(e){return null;}}
function rules(t){return (t||[]).filter(o=>o.rule&&o.rule.comment===TAG&&o.rule.family==='inet'&&o.rule.table==='mgu_uplink'&&iface(o.rule.chain)&&Number.isInteger(o.rule.handle)).map(o=>o.rule);}
function remove(t){for(const r of rules(t))command(nft,['delete','rule','inet','mgu_uplink',r.chain,'handle',String(r.handle)]);}
let signature='',firewall='NOT_REQUIRED';
function reconcile(rows,active){const uplink=rows.find(x=>x.kind==='uplink');const key=active&&uplink&&Number.isInteger(uplink.prefix)&&uplink.prefix>=1&&uplink.prefix<=32?[uplink.interface,uplink.ip,subnet(uplink.ip,uplink.prefix)].join('|'):'';
 const t=table();if(!t){signature='';return key?'UPLINK_RULE_UNAVAILABLE':'NOT_REQUIRED';}
 const current=rules(t);
 if(!key){if(current.length)remove(t);signature='';return 'NOT_REQUIRED';}
 if(key===signature&&current.length===1)return 'QR_RULE_ACTIVE';
 if(current.length)remove(t);signature='';
 const chain=t.find(o=>o.chain&&o.chain.hook==='input'&&o.chain.family==='inet'&&o.chain.table==='mgu_uplink'&&iface(o.chain.name));if(!chain)return 'UPLINK_INPUT_UNKNOWN';
 const c=chain.chain.name,src=subnet(uplink.ip,uplink.prefix);
 const result=command(nft,['insert','rule','inet','mgu_uplink',c,'iifname',JSON.stringify(uplink.interface),'ip','saddr',src,'ip','daddr',uplink.ip,'tcp','dport','8471','accept','comment',JSON.stringify(TAG)]);
 if(!result.ok)return 'UPLINK_RULE_ERROR';
 signature=key;return 'QR_RULE_ACTIVE';
}
function publish(active){try{const n=info();firewall=reconcile(n.rows,active.length>0);const status={version:'1.2.0',at:Date.now(),port:8471,listening:true,firewall,ssid:n.ssid,wifiLink:n.wifiLink,addresses:n.rows,exports:active};fs.mkdirSync(RUN,{recursive:true,mode:0o755});const f=path.join(RUN,'status.json');fs.writeFileSync(f+'.tmp',JSON.stringify(status),{mode:0o644});fs.renameSync(f+'.tmp',f);return status;}catch(e){return null;}}
function cleanup(){try{const t=table();if(t)remove(t);fs.unlinkSync(path.join(RUN,'status.json'));}catch(e){}}
module.exports={info,publish,cleanup,subnet,valid};
