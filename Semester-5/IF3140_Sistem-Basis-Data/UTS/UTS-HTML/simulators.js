/* Simulator deterministik untuk pembelajaran; tanpa dependensi eksternal. */
'use strict';
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
function parseSchedule(raw){
 const tokens=raw.trim().split(/[;\n]+/).map(s=>s.trim()).filter(Boolean);
 if(!tokens.length||tokens.length>180)throw Error('Masukkan 1–180 operasi, dipisahkan titik koma.');
 const done=new Set();
 return tokens.map((s,i)=>{let m=s.match(/^([RW])(\d+)\(([A-Za-z][\w]*)\)$/i),o;
  if(m)o={type:m[1].toUpperCase(),t:m[2],x:m[3],i};
  else {m=s.match(/^([C])(\d+)$/i);if(!m)throw Error(`Operasi ${i+1} tidak dikenal: ${s}. Gunakan R1(X), W1(X), atau C1.`);o={type:'C',t:m[2],i};}
  if(done.has(o.t))throw Error(`T${o.t} mempunyai operasi setelah commit.`);if(o.type==='C')done.add(o.t);return o;
 });
}
const opstr=o=>o.type+o.t+(o.x?'('+o.x+')':'');
function topo(nodes,edges){const degree=Object.fromEntries(nodes.map(n=>[n,0]));for(const [a,b]of edges)degree[b]++;const q=nodes.filter(n=>!degree[n]),order=[];while(q.length){const n=q.shift();order.push(n);for(const [a,b]of edges)if(a===n&&--degree[b]===0)q.push(b);}return order.length===nodes.length?order:null;}
function viewSignature(ops){const last=Object.create(null),reads=[],writes=Object.create(null);for(const o of ops){if(o.type==='R')reads.push([`${o.t}:${o.i}`,last[o.x]??'INITIAL']);if(o.type==='W'){last[o.x]=`${o.t}:${o.i}`;writes[o.x]=o.t;}}return JSON.stringify({reads:reads.sort((a,b)=>a[0].localeCompare(b[0])),writes:Object.fromEntries(Object.entries(writes).sort())});}
function analyzeSchedule(ops){
 const nodes=[...new Set(ops.map(o=>o.t))],pairs=[],edgeMap=new Map(),last=Object.create(null),deps=[],commits={};
 for(const o of ops)if(o.type==='C')commits[o.t]=o.i;
 for(let i=0;i<ops.length;i++)for(let j=i+1;j<ops.length;j++){const a=ops[i],b=ops[j];if(a.x&&a.x===b.x&&a.t!==b.t&&(a.type==='W'||b.type==='W')){pairs.push([a,b]);edgeMap.set(a.t+'>'+b.t,[a.t,b.t]);}}
 for(const o of ops){if(o.type==='R'&&last[o.x]&&last[o.x].t!==o.t)deps.push({w:last[o.x],r:o});if(o.type==='W')last[o.x]=o;}
 const edges=[...edgeMap.values()],order=topo(nodes,edges),badRecover=deps.filter(d=>commits[d.r.t]!==undefined&&(commits[d.w.t]===undefined||commits[d.w.t]>commits[d.r.t])),badCascade=deps.filter(d=>commits[d.w.t]===undefined||commits[d.w.t]>d.r.i);
 let viewOrder=null,viewChecked=nodes.length<=6;
 if(order)viewOrder=order;
 else if(viewChecked){const target=viewSignature(ops);function find(prefix,left){if(!left.length){const serial=prefix.flatMap(t=>ops.filter(o=>o.t===t));if(viewSignature(serial)===target){viewOrder=prefix;return true;}return false;}for(const t of left)if(find([...prefix,t],left.filter(x=>x!==t)))return true;return false;}find([],nodes);}
 return {nodes,pairs,edges,order,deps,commits,badRecover,badCascade,recoverable:!badRecover.length,cascadeless:!badCascade.length,viewOrder,viewChecked,incomplete:nodes.some(t=>commits[t]===undefined)};
}
class BPlus{
 constructor(n=5){this.n=n;this.root={leaf:true,keys:[]};this.log=[];}
 min(node){return node.leaf?node.keys[0]:this.min(node.children[0]);}
 refresh(node=this.root){if(!node.leaf){node.children.forEach(c=>this.refresh(c));node.keys=node.children.slice(1).map(c=>this.min(c));}}
 find(k){let v=this.root,path=[];while(!v.leaf){path.push(v);let i=v.keys.findIndex(x=>k<x);v=v.children[i<0?v.children.length-1:i];}path.push(v);return path;}
 insert(k){this.log=[];const path=this.find(k),leaf=path.at(-1);if(leaf.keys.includes(k)){this.log.push('Key '+k+' sudah ada; simulator key unik tidak menyisipkan duplikat.');return;}
 leaf.keys.push(k);leaf.keys.sort((a,b)=>a-b);this.log.push(`Masukkan ${k} ke leaf [${leaf.keys}].`);
 let node=leaf;
 while((node.leaf?node.keys.length:this.childrenSize(node))>(node.leaf?this.n-1:this.n)){
  const isleaf=node.leaf,cut=Math.ceil((isleaf?this.n:this.n+1)/2),right=isleaf?{leaf:true,keys:node.keys.splice(cut)}:{leaf:false,children:node.children.splice(cut),keys:[]};
  this.refresh(node);this.refresh(right);const separator=this.min(right);
  this.log.push(`${isleaf?'Leaf':'Internal'} overflow: split; ${isleaf?'salin':'naikkan'} separator ${separator} ke parent.`);
  path.pop();const parent=path.at(-1);if(!parent){this.root={leaf:false,keys:[separator],children:[node,right]};this.log.push('Root baru dibuat; tinggi bertambah.');break;}
  const i=parent.children.indexOf(node);parent.children.splice(i+1,0,right);node=parent;this.refresh(node);
 }
 this.refresh();this.validate();
 }
 childrenSize(n){return n.children.length;}
 delete(k){this.log=[];const path=this.find(k),leaf=path.at(-1),i=leaf.keys.indexOf(k);if(i<0){this.log.push(`Key ${k} tidak ada; struktur tetap.`);return;}leaf.keys.splice(i,1);this.log.push(`Hapus ${k} dari leaf.`);let node=leaf;
 while(node!==this.root){const min=node.leaf?Math.ceil((this.n-1)/2):Math.ceil(this.n/2),size=n=>n.leaf?n.keys.length:n.children.length;if(size(node)>=min)break;
  path.pop();const parent=path.at(-1),idx=parent.children.indexOf(node),left=parent.children[idx-1],right=parent.children[idx+1],field=node.leaf?'keys':'children';
  if(left&&size(left)>min){node[field].unshift(left[field].pop());this.log.push('Underflow: pinjam dari sibling kiri; perbarui separator.');break;}
  if(right&&size(right)>min){node[field].push(right[field].shift());this.log.push('Underflow: pinjam dari sibling kanan; perbarui separator.');break;}
  if(left){left[field].push(...node[field]);parent.children.splice(idx,1);this.log.push('Underflow: merge dengan sibling kiri; hapus satu child parent.');}
  else if(right){node[field].push(...right[field]);parent.children.splice(idx+1,1);this.log.push('Underflow: merge dengan sibling kanan; hapus satu child parent.');}
  node=parent;
 }
 if(!this.root.leaf&&this.root.children.length===1){this.root=this.root.children[0];this.log.push('Root hanya satu anak: anak menjadi root; tinggi turun.');}
 this.refresh();this.validate();
 }
 validate(){let depths=new Set();const all=[];const walk=(n,d,isroot)=>{if(n.leaf){if(n.keys.length>this.n-1||(!isroot&&n.keys.length<Math.ceil((this.n-1)/2)))throw Error('Invariant occupancy leaf gagal.');depths.add(d);all.push(...n.keys);}else{if(n.children.length>this.n||n.children.length<(isroot?2:Math.ceil(this.n/2)))throw Error('Invariant occupancy internal gagal.');if(n.keys.length!==n.children.length-1)throw Error('Separator tidak cocok.');n.children.forEach(c=>walk(c,d+1,false));}};walk(this.root,0,true);if(depths.size!==1||all.some((v,i)=>i&&v<=all[i-1]))throw Error('Invariant urutan/kedalaman gagal.');return all;}
}
function graphSVG(nodes,edges){
 const w=Math.max(420,nodes.length*115),h=260,pos={};nodes.forEach((n,i)=>{const a=-Math.PI/2+i*2*Math.PI/nodes.length;pos[n]=[w/2+Math.min(w/2-55,155)*Math.cos(a),h/2+85*Math.sin(a)];});
 let s=`<svg viewBox="0 0 ${w} ${h}" role="img" aria-label="Graf transaksi. Edge dirinci pada daftar di bawah."><defs><marker id="ga" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0 0L10 5L0 10Z" fill="currentColor"/></marker></defs>`;
 for(const [a,b]of edges){const [x1,y1]=pos[a],[x2,y2]=pos[b],dx=x2-x1,dy=y2-y1,len=Math.hypot(dx,dy)||1,sx=x1+dx/len*24,sy=y1+dy/len*24,ex=x2-dx/len*26,ey=y2-dy/len*26,rev=edges.some(e=>e[0]===b&&e[1]===a),cx=(sx+ex)/2-dy/len*(rev?35:0),cy=(sy+ey)/2+dx/len*(rev?35:0);s+=`<path d="M${sx} ${sy}Q${cx} ${cy} ${ex} ${ey}" fill="none" stroke="currentColor" stroke-width="2" marker-end="url(#ga)"/>`;}
 for(const n of nodes){const [x,y]=pos[n];s+=`<circle cx="${x}" cy="${y}" r="23" fill="var(--paper)" stroke="currentColor" stroke-width="2"/><text x="${x}" y="${y+5}" text-anchor="middle" fill="currentColor" font-family="JetBrains Mono, monospace" font-size="15">T${esc(n)}</text>`;}return s+'</svg>';
}
function treeSVG(root,highlight=[]){
 const leaves=[];function collect(n,d=0){n.depth=d;if(n.leaf)leaves.push(n);else n.children.forEach(c=>collect(c,d+1));}collect(root);
 const unit=160;let maxDepth=0;function place(n){maxDepth=Math.max(maxDepth,n.depth);if(n.leaf)n.x=leaves.indexOf(n)*unit+unit/2;else{n.children.forEach(place);n.x=(n.children[0].x+n.children.at(-1).x)/2;}n.y=n.depth*100+35;}place(root);const w=Math.max(400,leaves.length*unit),h=maxDepth*100+110;
 let s=`<svg viewBox="0 0 ${w} ${h}" style="min-width:${Math.min(w,1100)}px" role="img" aria-label="B+-tree. Isi leaf dirinci di bawah gambar.">`;
 function draw(n){if(!n.leaf){n.children.forEach(c=>{s+=`<path d="M${n.x} ${n.y+19}L${c.x} ${c.y-19}" stroke="currentColor" opacity=".55" fill="none"/>`;draw(c);});}const width=Math.max(60,n.keys.length*28+18);s+=`<rect x="${n.x-width/2}" y="${n.y-20}" width="${width}" height="40" rx="5" fill="${highlight.includes(n)?'var(--wash)':'var(--paper)'}" stroke="currentColor"/><text x="${n.x}" y="${n.y+5}" fill="currentColor" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="14">${n.keys.join(' | ')||'kosong'}</text>`;}
 draw(root);leaves.forEach((n,i)=>{if(i<leaves.length-1){const to=leaves[i+1];s+=`<path d="M${n.x+25} ${n.y+29}Q${(n.x+to.x)/2} ${n.y+60} ${to.x-28} ${to.y+29}" stroke="var(--accent)" fill="none"/><text x="${to.x-30}" y="${to.y+34}" fill="var(--accent)" font-size="13">›</text>`;}});return s+'</svg>';
}
const compatibility={IS:['IS','IX','S','SIX'],IX:['IS','IX'],S:['IS','S'],SIX:['IS'],X:[]};
function lockTrace(ops,mode='basic',lookahead=false){
 const ids=[...new Set(ops.map(o=>o.t))],rank=Object.fromEntries([...ids].sort((a,b)=>+a-+b).map((t,i)=>[t,i+1])),programs=Object.fromEntries(ids.map(t=>[t,ops.filter(o=>o.t===t)]));
 if(ids.some(t=>programs[t].at(-1)?.type!=='C'))throw Error('Simulator lock membutuhkan satu C pada akhir tiap transaksi.');
 const state=Object.fromEntries(ids.map(t=>[t,{q:[],status:'active',blockers:[],on:null,waitNo:0}])),locks=Object.create(null),frames=[];let clock=0,guard=0;
 const snapshot=(event,detail='')=>{frames.push({event,detail,locks:JSON.parse(JSON.stringify(locks)),state:JSON.parse(JSON.stringify(state))});if(++guard>600)throw Error('Trace terlalu panjang. Kurangi operasi atau pilih contoh preset.');};
 const release=t=>{for(const x of Object.keys(locks)){delete locks[x][t];if(!Object.keys(locks[x]).length)delete locks[x];}};
 function abort(t,on,why){release(t);state[t].status='restart';state[t].on=on;state[t].q=[];state[t].blockers=[];snapshot('ABORT T'+t,why+'; undo efek percobaan, hapus request, lepaskan semua lock. Timestamp tetap '+rank[t]+'.');}
 function attempt(t){let st=state[t];if(!st.q.length||st.status==='done'||st.status==='restart')return false;const o=st.q[0];
  if(o.type==='C'){st.q.shift();st.status='done';st.blockers=[];release(t);snapshot('C'+t+'; UL semua T'+t,'Commit melepaskan semua S/X; waiter akan diperiksa sebelum kedatangan berikut.');return true;}
  const writing=lookahead&&programs[t].some(p=>p.type==='W'&&p.x===o.x),want=o.type==='W'||writing?'X':'S',have=locks[o.x]?.[t];
  let blockers=Object.entries(locks[o.x]||{}).filter(([u,m])=>u!==t&&(want==='X'||m==='X')).map(([u])=>u);
  if(blockers.length&&mode==='wound'){
   const young=blockers.filter(u=>rank[t]<rank[u]);for(const u of young)abort(u,t,`Wound: peminta T${t} lebih tua daripada holder T${u}`);
   blockers=Object.entries(locks[o.x]||{}).filter(([u,m])=>u!==t&&(want==='X'||m==='X')).map(([u])=>u);
  }
  if(blockers.length){if(mode==='die'&&blockers.some(u=>rank[t]>rank[u])){const older=blockers.find(u=>rank[t]>rank[u]);abort(t,older,`Die: peminta T${t} lebih muda daripada holder T${older}`);return true;}
   const changed=st.status!=='wait'||st.blockers.join()!=blockers.join();st.status='wait';st.blockers=blockers;if(!st.waitNo)st.waitNo=++clock;if(changed)snapshot(`WAIT T${t}: ${want}(${o.x})`,`Terhalang ${blockers.map(u=>'T'+u).join(', ')}. ${opstr(o)} belum dieksekusi.`);return false;}
  locks[o.x]??={};if(have!=='X')locks[o.x][t]=want;st.q.shift();st.status='active';st.blockers=[];st.waitNo=0;
  snapshot(`${have==='S'&&want==='X'?'UP':have?'HOLD':want==='X'?'XL':'SL'}${t}(${o.x}); ${opstr(o)}`,`Lock ${locks[o.x][t]} tersedia; operasi dijalankan.`);return true;
 }
 function drain(){let changed=true,round=0;while(changed&&round++<300){changed=false;
  for(const t of ids){const st=state[t];if(st.status==='restart'&&state[st.on]?.status==='done'){
    st.status='active';st.q=programs[t].slice();st.on=null;snapshot('RESTART T'+t,'Ulangi seluruh program dengan timestamp semula; kedatangan asli T ini yang belum dikonsumsi akan diabaikan.');changed=true;}}
  const ready=[...ids].sort((a,b)=>(state[a].waitNo||Infinity)-(state[b].waitNo||Infinity));
  for(const t of ready){const st=state[t];while(st.q.length&&!['done','restart'].includes(st.status)){if(!attempt(t))break;changed=true;}}
 }}
 snapshot('Awal','Timestamp diurutkan dari nomor transaksi: '+ids.map(t=>`TS(T${t})=${rank[t]}`).join(', ')+'. Semua S/X ditahan sampai commit/abort.');
 const restarted=new Set();
 for(const o of ops){drain();const st=state[o.t];if(st.status==='done'||st.status==='restart')continue;
  // Setelah restart, seluruh program sudah ada di backlog; jangan tambahkan kedatangan asli lagi.
  if(frames.some(f=>f.event==='RESTART T'+o.t)){restarted.add(o.t);continue;}
  st.q.push(o);if(st.status==='wait')snapshot('QUEUE '+opstr(o),`T${o.t} terblok. Operasi disimpan dalam backlog.`);else attempt(o.t);drain();
 }
 drain();const pending=ids.filter(t=>state[t].status!=='done');if(pending.length){const edges=ids.flatMap(t=>state[t].blockers.map(u=>[t,u])),order=topo(ids,edges);snapshot(order?'Belum Selesai':'DEADLOCK',order?'Masih ada backlog/restart yang menunggu transaksi penyebab.':'Wait-for graph memiliki cycle; perlu abort victim atau skema prevention.');}
 else snapshot('Selesai','Seluruh transaksi commit; lock table kosong.');return frames;
}
if(typeof module!=='undefined')module.exports={parseSchedule,analyzeSchedule,BPlus,lockTrace,topo,compatibility};
