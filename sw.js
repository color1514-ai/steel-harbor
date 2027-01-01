/* 스틸 하버 앱: 게임 파일을 기기에 담아 두고, 새 판이 나오면 바뀐 파일만 받아 다음에 열 때 바꾼다.
   파일은 내용 지문(sha256)으로 담고, 모든 파일이 맞게 도착한 판만 쓴다. 새 판이 세 번 켜지지 않으면 앞 판으로 돌아간다. */
const C='steel-harbor',B=new URL('./',self.location).href,K=h=>B+'__/'+h,ST=B+'__/state';
let st=null,busy=null;
const load=async()=>{if(st)return st;const r=await(await caches.open(C)).match(ST);return st=r?await r.json():{}},
save=async()=>(await caches.open(C)).put(ST,new Response(JSON.stringify(st))),
tell=async m=>{for(const c of await self.clients.matchAll({includeUncontrolled:true}))c.postMessage(m)};
self.addEventListener('install',()=>self.skipWaiting());
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));
const parse=t=>{const v=+(/^v (\d+)$/m.exec(t)||[])[1],f={};for(const m of t.matchAll(/^([0-9a-f]{64}) (\d+) (.+)$/gm))f[m[3]]=[m[1],+m[2]];return v&&f['index.html']&&f['main.js']?{v,f}:null};
const gc=async()=>{const c=await caches.open(C),keep=new Set([ST]);for(const g of[st.cur,st.next,st.prev])if(g)for(const p in g.f)keep.add(K(g.f[p][0]));for(const q of await c.keys())if(!keep.has(q.url))await c.delete(q)};
const get=async(c,p,[h])=>{const r=await fetch(B+p.split('/').map(encodeURIComponent).join('/')+'?h='+h.slice(0,10),{cache:'no-store'});if(!r.ok)throw Error(r.status+' '+p);const b=await r.arrayBuffer(),d=[...new Uint8Array(await crypto.subtle.digest('SHA-256',b))].map(x=>x.toString(16).padStart(2,'0')).join('');if(d!==h)throw Error('지문 '+p);await c.put(K(h),new Response(b,{headers:{'content-type':r.headers.get('content-type')||'application/octet-stream','content-length':b.byteLength}}))};
/** 새 판이 있으면 바뀐 파일만 받는다. full이 아니면 이미 담아 둔 기기에서만 움직인다 */
const update=full=>busy??=(async()=>{try{await load();if(!st.cur&&!full)return;const r=await fetch(B+'update.txt?t='+Date.now(),{cache:'no-store'});if(!r.ok)return;const n=parse(await r.text());if(!n)return;
 if(st.cur&&(n.v<=st.cur.v||n.v===st.bad)||st.next&&n.v<=st.next.v){await tell({t:st.next?'ready':'same',v:(st.next||st.cur).v});return}
 const c=await caches.open(C),has=new Set((await c.keys()).map(q=>q.url)),L=Object.entries(n.f).filter(([,q])=>!has.has(K(q[0]))),T=L.reduce((a,[,q])=>a+q[1],0);let d=0,at=0,last=0;const first=!st.cur;
 await tell({t:'load',d,T,first});await Promise.all([0,1,2,3].map(async()=>{while(at<L.length){const[p,q]=L[at++];for(let i=0;;i++)try{await get(c,p,q);break}catch(e){if(i>1)throw e;await new Promise(r=>setTimeout(r,1500*(i+1)))}d+=q[1];if(Date.now()-last>300){last=Date.now();tell({t:'load',d,T,first})}}}));
 if(first){st.cur=n;st.ok=1}else st.next=n;await save();await tell({t:first?'done':'ready',v:n.v})}catch(e){await tell({t:'fail',m:String(e.message||e)})}})().finally(()=>busy=null);
self.addEventListener('message',e=>{const t=e.data?.t;if(t==='check')e.waitUntil(update(false));if(t==='full')e.waitUntil(update(true));if(t==='ok')e.waitUntil(load().then(async()=>{if(st.cur&&!st.ok&&e.data.v===st.cur.v){st.ok=1;st.tr=0;st.prev=null;await save();await gc()}}));if(t==='state')e.waitUntil(load().then(()=>e.source.postMessage({t:'state',v:st.cur?.v||0})))});
/** 화면을 새로 열 때: 받아 둔 새 판으로 바꾸고, 켜지지 않는 판은 되돌린다 */
const turn=async()=>{if(st.next){st.prev=st.ok?st.cur:st.prev;st.cur=st.next;st.next=null;st.ok=0;st.tr=1;await save()}else if(st.cur&&!st.ok){st.tr=(st.tr||0)+1;if(st.tr>3&&st.prev){st.bad=st.cur.v;st.cur=st.prev;st.prev=null;st.ok=1;st.tr=0}await save()}};
self.addEventListener('fetch',e=>{const q=e.request,u=new URL(q.url);if(q.method!=='GET'||!u.href.startsWith(B))return;let p;try{p=decodeURIComponent(u.pathname.slice(new URL(B).pathname.length))}catch{return}if(/^(app\/|__|sw\.js|update\.txt|manifest\.|pwa-)/.test(p))return;const nav=q.mode==='navigate';p=p||'index.html';
 e.respondWith((async()=>{await load();if(nav&&p==='index.html')await turn();const h=st.cur?.f[p];if(!h)return fetch(q);const r=await(await caches.open(C)).match(K(h[0]));if(!r)return fetch(q);const g=/^bytes=(\d+)-(\d*)$/.exec(q.headers.get('range')||'');if(!g)return r;const b=await r.blob(),a=+g[1],z=Math.min(b.size-1,g[2]?+g[2]:b.size-1);return a>z?new Response(null,{status:416,headers:{'content-range':'bytes */'+b.size}}):new Response(b.slice(a,z+1),{status:206,headers:{'content-type':r.headers.get('content-type'),'content-range':`bytes ${a}-${z}/${b.size}`,'content-length':z-a+1,'accept-ranges':'bytes'}})})())});
