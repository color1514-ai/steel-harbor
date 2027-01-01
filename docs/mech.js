// 실사 기체를 조립하고 움직인다
import * as T from 'three';
import {world} from './diorama.js';
import {tint,LIB,loadAlly,allyMat,hand} from './ally.js';
import {greatSword} from './sword.js';
import {moveGear,arm} from './gear.js';
import {moveSide,dropSide,hold2,seat2,two} from './swap.js';
import {Rig,Kit} from './rig.js';
export const SC=.7;
const calm=false,V=(x=0,y=0,z=0)=>new T.Vector3(x,y,z),cl=(v,a=0,b=1)=>Math.min(b,Math.max(a,v)),lerp=(a,b,k)=>a+(b-a)*k,ease=k=>k*k*(3-2*k),Z0=V();
export const FLY={};const QUAD={tara:1,levi:1};
/** 부위마다 늦게 출발하는 정도 */
const LAG={0:0,1:.1,2:.04,7:.14,8:.24,5:.2,6:.32},PART=/^(wp|bk|ar|lg|hd)\d$/;
/** 걸을 때 팔: [오른어깨 흔들림, 오른팔꿈치 굽힘, 왼어깨 흔들림, 왼팔꿈치 굽힘] */
const k0=m=>m.u.k,ARM={_:[.3,.1,.34,.16],valk:[.12,.2,.2,.1],saber:[.2,-.1,.36,.2],atlas:[.24,-.05,.32,.16],helix:[.14,0,.14,0],orion:[.1,.25,.34,.2],igni:[.1,.2,.32,.2],zeni:[.18,-.1,.2,.1],nox:[.18,-.1,.34,.16]};
/** 팔마다 하는 일: f=빈 팔, w=검을 든 팔, c=집게 팔, s=방패 팔, g=총을 든 팔. [어깨 흔들림, 팔꿈치 기본 굽힘, 앞으로 갈 때 더 굽힘, 서 있을 때 굽힘, 어깨 자리] */
const AT={f:[.54,.24,.56,.34,.02],w:[.36,.56,.34,.72,-.04],c:[.44,.34,.42,.46,0],s:[.3,.74,.28,.84,0]},WHO={valk:'gs',saber:'wf',atlas:'wf',helix:'gg',orion:'gf',igni:'gf',zeni:'ws',nox:'wf'};
/** 그림에서 팔이 굽어 있던 각도: [위팔, 아래팔]. 앞으로 든 만큼 + */
const armA=(k,u)=>{const L=LIB[k],n='arm'+u;if(L[n])return L[n];const e=u+1,a=L.bones[u][1],b=L.bones[e][1],P=[];for(const g of L.geo){if(!g.k&&g.b!==e||/^wp|1$/.test(g.grp))continue;const q=g.g.attributes.position,I=g.g.attributes.skinIndex,w=g.g.attributes.skinWeight;for(let i=0;i<q.count;i+=3){if(g.k){let m=0;for(let j=1;j<4;j++)if(w.getComponent(i,j)>w.getComponent(i,m))m=j;if(I.getComponent(i,m)!==e)continue}const y=q.getY(i)*g.s-b[1],z=q.getZ(i)*g.s+(g.z||0)-b[2];P.push([y,z,Math.hypot(q.getX(i)*g.s-b[0],y,z)])}}P.sort((x,y)=>y[2]-x[2]);const c=Math.max(1,P.length*.15|0),h=[0,1].map(j=>P.slice(0,c).reduce((s,x)=>s+x[j],0)/c);return L[n]=P.length>40?[Math.atan2(b[2]-a[2],a[1]-b[1]),Math.atan2(h[1],-h[0])]:[-.25,1.2]};
/** 무기 모양에서 스물여섯 쪽으로 가장 튀어나온 점들 */
const DIR=[];for(const x of[-1,0,1])for(const y of[-1,0,1])for(const z of[-1,0,1])if(x||y||z)DIR.push([x,y,z]);
const tips=g=>{if(g.userData.tips)return g.userData.tips;const p=g.attributes.position,b=DIR.map(()=>[-1e9,0]);for(let i=0;i<p.count;i++){const x=p.getX(i),y=p.getY(i),z=p.getZ(i);for(let j=0;j<26;j++){const d=DIR[j],q=x*d[0]+y*d[1]+z*d[2];if(q>b[j][0]){b[j][0]=q;b[j][1]=i}}}return g.userData.tips=[...new Set(b.map(q=>q[1]))].map(i=>new T.Vector3().fromBufferAttribute(p,i))};
const P0=V(),P1=V(),O1=V(),AX=V(),QA=new T.Quaternion,QB=new T.Quaternion,GY=.28;
/** 팔에 든 것 가운데 가장 낮은 점. 등에 멘 것은 따로 본다 */
export const lowest=(m,u,out)=>{let y=1e9;const back=m.sv?.on&&m.sv.k>.02?m.sv.W:null;for(const o of m.G[u].children)o.traverseVisible(x=>{if(!x.isMesh||x.isSkinnedMesh||x.material?.blending===T.AdditiveBlending||!x.geometry.attributes.position||back?.some(w=>w[0]===x))return;for(const q of tips(x.geometry)){P0.copy(q).applyMatrix4(x.matrixWorld);if(P0.y<y){y=P0.y;out?.copy(P0)}}});return y};
/** 무기 끝이 땅에 닿으려 하면 팔꿈치에서 그만큼 들어 올린다 */
const offGround=m=>{if(m.quad||m.fall||m.dead||!m.G[6]||window.__nog)return;for(const u of[6,8]){if(!m.G[u]?.children.length)continue;/* 팔꿈치로 모자라면 어깨까지 쓴다 */for(let n=0;n<6;n++){const g=m.G[n<3?u:u-1];g.updateMatrixWorld(true);const y=lowest(m,u,P1);if(y>=GY-.01)break;g.getWorldPosition(O1);const h=Math.hypot(P1.x-O1.x,P1.z-O1.z),v=O1.y-P1.y,R=Math.hypot(h,v),a=Math.min(.9,Math.atan2(v,h)-Math.asin(cl((O1.y-GY)/R,-1,1))+.004);if(a<=0)break;if(h<.05)AX.set(Math.cos(m.yaw),0,-Math.sin(m.yaw)).negate();else AX.set(-(P1.z-O1.z)/h,0,(P1.x-O1.x)/h);/* 점이 위로 가는 쪽으로 돈다 */QA.setFromAxisAngle(AX,a);P0.copy(P1).sub(O1).applyQuaternion(QA);if(P0.y+O1.y<P1.y)QA.invert();g.getWorldQuaternion(QB);QB.premultiply(QA);g.parent.getWorldQuaternion(QA).invert();g.quaternion.copy(QA.multiply(QB));g.updateMatrixWorld(true)}}
 /* 등으로 넘기는 무기가 땅에 끌리면 그만큼 위로 든다 */const v=m.sv;if(v?.on&&v.k>.02&&v.W.length){let y=1e9;for(const[x]of v.W){x.updateMatrixWorld(true);for(const q of tips(x.geometry)){P0.copy(q).applyMatrix4(x.matrixWorld);y=Math.min(y,P0.y)}}if(y<GY){const g=m.G[6];P0.set(0,GY-y,0).applyQuaternion(g.getWorldQuaternion(QA).invert()).divideScalar(m.root.scale.y);for(const[x]of v.W){x.position.add(P0);x.updateMatrixWorld(true)}}}};
/** 필살기 자세: 뼈 번호마다 [x,y,z] */
export const POSE={brace:{0:[.05,-.16,0],1:[-.1,.1,0],2:[.06,-.05,0],5:[-.3,0,-.1],6:[.1,0,0],7:[-.5,.25,.05],8:[-.2,-.3,0]},
 rest:{},
 /* 등 뒤로 손을 넘겨 무기를 메고 뽑는 자세 */
 reach:{0:[-.02,-.18,0],1:[-.14,-.42,.05],2:[.06,.45,0],5:[-2.95,-.1,-.3],6:[-.6,0,0],7:[-.55,.1,.15],8:[-.4,-.2,0]},
 /* 집게를 감았다가 내지르기, 총을 겨누며 옆으로 서기, 발사관을 열고 버티기 */
 wind:{0:[.02,-.32,0],1:[-.06,-.55,-.04],2:[.02,.75,0]},
 punch:{0:[.14,.3,0],1:[.26,.6,.05],2:[-.12,-.75,0]},
 shoot:{0:[.03,.3,0],1:[.05,.22,0],2:[.02,-.45,0],7:[-.45,.2,.12],8:[-.55,-.25,0]},
 shootL:{0:[.03,-.3,0],1:[.06,-.3,0],2:[.02,.5,0],5:[.25,-.1,-.3],6:[-.35,0,0],7:[-1.15,0,.12],8:[-.35,0,0]},
 grip:{0:[.2,0,0],1:[.16,0,0],2:[-.3,0,0],5:[-1.5,0,-.12],6:[-.22,0,0],7:[-1.5,0,.12],8:[-.22,0,0]},
 plant:{0:[-.03,-.12,0],1:[-.1,-.1,0],2:[-.12,.2,0]},
 /* 정비소에 서 있는 자세: 팔을 내려 무기와 방패가 잘 보이게 한다 */
 show:{1:[0,-.06,0],2:[.02,.1,0],5:[.02,0,-.1],6:[.98,0,0],7:[.02,0,.1],8:[.98,0,0]},
 /* 아틀라스가 대검을 앞으로 비스듬히 내려 든 자세 */
 stand:{1:[0,-.06,0],2:[.02,.1,0],5:[.3,0,-.3],6:[1.2,-.1,-.5],7:[.02,0,.1],8:[.98,0,0]},
 back:{0:[.02,-.35,0],1:[-.05,-.95,-.06],2:[0,.9,0],5:[-1.15,-.5,-.75],6:[.35,0,-.3],7:[-.5,.2,.2]},
 over:{0:[-.04,-.1,0],1:[-.22,-.3,0],2:[.1,.2,0],5:[-2.5,0,-.2],6:[-.35,0,0],7:[-1.5,.2,-.3]},
 cut:{0:[.12,.35,0],1:[.22,.95,.06],2:[-.1,-.8,0],5:[-1.05,.55,.35],6:[1.05,0,.2],7:[.35,0,.35]},
 down:{0:[.16,.1,0],1:[.42,.22,0],2:[-.25,-.1,0],5:[-.75,.1,.12],6:[1.15,0,0],7:[-.3,.1,.2]},
 low:{0:[.1,-.5,0],1:[.12,-.7,0],2:[-.1,1.1,0],5:[.5,-.3,-.5],6:[1.5,0,-.3],7:[-.6,.2,.1]},
 leap:{0:[-.05,0,0],1:[-.28,0,0],2:[.25,0,0],5:[-2.55,0,-.2],6:[-.3,0,0],7:[-2.55,0,.2],8:[-.3,0,0]},
 slam:{0:[.2,0,0],1:[.5,0,0],2:[-.35,0,0],5:[-.95,0,-.1],6:[.35,0,0],7:[-.95,0,.1],8:[.35,0,0]},
 pull:{0:[.08,-.55,0],1:[.05,-.75,0],2:[0,1.0,0],5:[.55,-.2,-.35],6:[-.75,0,0],7:[-.9,.3,.15],8:[-.5,-.3,0]},
 thrust:{0:[.2,.35,0],1:[.28,.6,.05],2:[-.25,-.7,0],5:[-1.35,.1,.1],6:[1.1,0,0],7:[.55,0,.5],8:[-.2,0,0]},
 rise:{0:[-.05,0,0],1:[-.16,.1,0],2:[-.22,0,0],5:[-2.35,0,-.35],6:[-.25,0,0],7:[-.5,0,.75],8:[-.3,0,0]},
 /* 낫을 옆으로 눕혀 한 바퀴 휘두르는 자세, 낫을 메고 노려보는 자세 */
 sweep:{0:[.06,0,0],1:[.12,-.2,0],2:[-.05,.2,0],5:[-.55,0,-.75],6:[1.7,0,0],7:[.3,0,.55],8:[-.3,0,0]},
 reap:{0:[.04,-.3,0],1:[.06,-.45,0],2:[.05,.7,0],5:[-1.2,-.2,-.35],6:[.5,0,.3],7:[-.4,.2,.35],8:[-.4,-.3,0]},
 hold:{0:[.02,-.1,0],1:[.02,-.15,0],5:[-.5,.1,-.12],6:[-.3,0,0],7:[-.75,.35,-.1],8:[-.35,-.4,0]}};
/** 정비소와 결과 화면에서 기체마다 서 있는 자세 */
export const SHOW=(()=>{const b=POSE.show,sw={5:[.2,0,-.24],6:[.24,-.62,-.05]},sh={7:[.12,0,.24],8:[.1,-.3,0]};return k=>({...b,...(k==='zeni'||k==='nox'||k==='saber'?sw:{}),...(k==='atlas'?{5:[.3,0,-.3],6:[1.2,-.1,-.5]}:{}),...(k==='zeni'||k==='valk'?sh:{}),...(k==='tara'||k==='levi'?POSE.rest:{})})})();
const wait4={},loadSide=()=>wait4.side??=loadAlly('side').catch(()=>{delete wait4.side});/** 아직 안 읽은 기체만 읽는다 */
export const need=(L,cb)=>{let got=0;loadSide();return Promise.all([...new Set(L)].map(k=>(wait4[k]??=loadAlly(k).catch(e=>{delete wait4[k];throw e})).then(()=>cb?.(++got/L.length))))};
export function loadMechs({sc,tween,step}){
 const mesh=(e,mat)=>{const x=new T.Mesh(e.g,mat);x.scale.setScalar(e.s);x.castShadow=x.receiveShadow=true;return x};
 class Mech{
  constructor(u){this.u=u;this.root=new T.Group;sc.add(this.root);this.root.position.copy(world(u.x,u.y));this.root.scale.setScalar(u.sc||SC);this.yaw=u.side==="ally"?Math.PI:0;this.t=Math.random()*9;this.ph=0;this.w=this.want=0;this.aim=0;this.rec=0;this.crouch=0;this.guard=0;this.lean=0;this.lift=0;this.hitT=0;this.wg=0;this.mats={};this.parts={};this.build()}
  build(){this.prongs=[];const k=this.u.k,L=LIB[k],B=L.bones,at=i=>V(...B[i][1]),G=this.G={};this.kf=!!FLY[k];this.quad=!!QUAD[k];for(const i of Object.keys(B).sort((a,b)=>a-b)){const g=G[i]=new T.Group,p=B[i][0];g.rotation.order='YXZ';g.position.copy(at(i))}for(const i in B){const p=B[i][0];if(p>=0)G[i].position.sub(at(p));(p<0?this.root:G[p]).add(G[i])}
   const mt=this.mat=allyMat(k,this.u.side==='foe'?'e':'a',null,this.u.side==='ally'||!!this.u.own);this.mats={a:mt.a,g:mt.g};this.glow={get emissiveIntensity(){return mt.glow/.8},set emissiveIntensity(v){mt.glow=v*.8}};mt.glow=2;this.addon=[];this.lv={};
   if(L.v===2){this.wpn=[];this.skel=new T.Skeleton(Object.keys(B).map(i=>G[i]),Object.keys(B).map(i=>new T.Matrix4().makeTranslation(...B[i][1].map(v=>-v))))}
   for(const e of L.geo)if(!PART.test(e.grp)){const x=this.piece(e,mt.a);if(L.v===2&&(e.b===6||e.b===8))this.wpn.push(x)}
   if(this.quad){this.leg=[];this.legs4=[[9,-1,0],[12,1,Math.PI],[17,-1,Math.PI],[20,1,0]].map(([b,sd,ph])=>{const h=at(b),a=at(b+2),o=V(a.x-h.x,0,a.z-h.z).normalize();return{b:[b,b+1,b+2],sd,ph,ax:V(-o.z,0,o.x),ay:a.y}})}
   else this.leg=[[9,10,11],[12,13,14]].map(b=>{const[h,n,a]=b.map(at);return{b,t:Math.atan2(n.z-h.z,h.y-n.y),s:Math.atan2(a.z-n.z,n.y-a.y),ay:a.y}});
   const tp=(s,b)=>({at:V(...L.tips[s][0]).sub(at(b)),ax:V(...L.tips[s][1]).normalize()});this.tipR=tp('R',6);this.tipL=tp('L',8);if(L.tips.R1)this.tip1={R:tp('R1',6),L:L.tips.L1?tp('L1',8):null};for(const[t,b]of[[this.tipR,6],...(k==='helix'||k==='fang'?[[this.tipL,8]]:[])]){if(L.v===2)break;const p=[],v=V();let far=-1e9;for(const m of G[b].children)if(m.isMesh){const q=m.geometry.attributes.position;for(let i=0;i<q.count;i++){v.fromBufferAttribute(q,i).multiply(m.scale);const e=v.dot(t.ax);p.push([e,v.x,v.y,v.z]);if(e>far)far=e}}const z=p.filter(e=>e[0]>far-.12);if(z.length)t.at.set(...[1,2,3].map(i=>z.reduce((n,e)=>n+e[i],0)/z.length))}this.hy=k==='levi'?3.5:at(2).y;if(L.tips.B)this.tipB={at:V(...L.tips.B[0]).sub(at(18)),ax:V(...L.tips.B[1]).normalize(),w:-2*L.tips.B[0][0]};if(L.v===2){this.fit();this.Y0=G[0].position.y;this.rig=new Rig(this,at,step);if(!this.quad){this.kit=new Kit(this,L,at);this.kat=at}}this.pose(0)}
  /** 몸통 조각은 뼈를 따라 휘고, 나머지는 뼈에 붙는다 */
  piece(e,mat){if(!e.k){const m=mesh(e,e.gl?this.mat.g:mat);m.position.z=e.z||0;this.G[e.b].add(m);return m}const m=new T.SkinnedMesh(e.g,mat);m.castShadow=m.receiveShadow=true;m.frustumCulled=false;m.scale.setScalar(e.s);m.position.z=e.z||0;this.root.add(m);m.updateMatrix();m.bind(this.skel,m.matrix.clone());return m}
  /** 새 기체: 부위마다 기본 모양(0)과 파츠 모양(1)을 갈아 끼운다 */
  fit2(){const p=this.lv,wp=[],L=LIB[this.u.k].geo,up=new Set(L.filter(e=>/1$/.test(e.grp)).map(e=>e.grp.slice(0,2)));for(const e of L)if(PART.test(e.grp)){const sl=e.grp.slice(0,2),l=p[sl]||0;if(+e.grp[2]?!l:l&&up.has(sl))continue;if(sl==='wp'&&(e.b===8&&two(this.u.k)||e.b===6&&this.u.k==='atlas'))continue;const m=this.piece(e,sl==='wp'?this.mat.w:l>1?this.mat.x:this.mat.a);m.userData.sl=sl;if(!e.k&&l){const z=l>2?1.06:l>1?1.03:1,f=sl==='wp'?'a':p.f?.[sl];m.scale.multiply(f==='b'?V(1.12*z,1.05*z,1.14*z):f==='c'?V(.95*z,1.1*z,.98*z):V(z,z,z))}this.addon.push(m);if(sl==='wp'&&(e.b===6||e.b===8))wp.push(m)}
   if(this.u.k==='atlas'){const q=greatSword(p.wp||0),h=hand(LIB.atlas);q.g.position.copy(h);q.g.userData.sl='wp';this.G[6].add(q.g);this.addon.push(q.g);this.blade=q;this.tipR={at:h.clone().add(q.at),ax:q.ax};this.edge=()=>[this.G[6].localToWorld(h.clone().add(q.lo)),this.G[6].localToWorld(h.clone().add(q.at))]}
   const w=p.wp||0;if(this.u.k==='atlas')this.wpn=[];else if(up.has('wp')){this.wpn=wp;for(const h of'RL')this['tip'+h]=(w&&this.tip1?.[h])||(this.tip0??={R:this.tipR,L:this.tipL})[h]}else for(const m of this.wpn){m.userData.s??=m.scale.x;m.scale.setScalar(m.userData.s*(1+.05*w));m.material=this.mat.w}if(this.kit&&this.kat){const q=new Kit(this,LIB[this.u.k],this.kat,1);if(q.I){this.kit.remove();this.kit=q}}arm(this,w);seat2(this)}
  fit(p={}){dropSide(this);for(const m of this.addon)m.parent?.remove(m);this.addon=[];this.lv={...p};this.ex=['wp','ar','bk','lg','hd'].every(z=>p[z]>2);this.mat.u.uRs.value=this.ex?1:0;if(LIB[this.u.k].v===2)return this.fit2();for(const e of LIB[this.u.k].geo){const sl=e.grp.slice(0,2);const l=Math.min(2,p[sl]||0),x=p[sl]>2;if(l&&e.grp===sl+l){const g=new T.Group;g.userData.sl=sl;const m=mesh(e,e.gl?this.mat.g:x?this.mat.x:this.mat.a);if(x)m.scale.multiplyScalar(1.09);g.add(m);this.G[e.b].add(g);this.addon.push(g)}}}
  /** 도색: 색과 세기. 벗겨진 자국과 때는 그대로 남는다 */
  paint(i){this.pt=i|0;tint(this.mat.u,this.u.k,i|0)}
  get pos(){return this.root.position}
  chest(){return V(this.pos.x,this.pos.y+this.hy*(this.quad?1:.86)*this.root.scale.y,this.pos.z)}
  muzzle(s){if(this.tw)s='armR';if(s==='back')return this.G[18].localToWorld(this.tipB.at.clone().add(V((this.flip=!this.flip)?this.tipB.w:0,0,0)));const g=this.G[s==='armR'?6:8];return g.localToWorld((s==='armR'?this.tipR:this.tipL).at.clone())}
  /** 두 자세 사이를 k만큼 섞는다. 골반이 먼저 돌고 허리, 어깨, 팔꿈치가 차례로 따라온다 */
  mix(a,b,k){const o={};for(const i of new Set([...Object.keys(a),...Object.keys(b)])){const p=a[i]||[0,0,0],q=b[i]||[0,0,0],w=LAG[i]||0,h=k>=1?1:k<=0?0:ease(cl((k-w)/(1-w)*(1.25-w*.6)));o[i]=p.map((v,j)=>v+(q[j]-v)*h)}this.act=o}
  /** 검의 밑동과 끝 */
  edge(){const g=this.G[6],a=this.tipR.at.clone(),b=a.clone().addScaledVector(this.tipR.ax,-3.3);return[g.localToWorld(b),g.localToWorld(a)]}
  burn(k){for(const s in this.mats)this.mats[s].userData.u.uBurn.value=k}
  pose(dt){this.pose0(dt);offGround(this);this.kit?.step()}
  pose0(dt){const G=this.G,k=this.kf;this.t+=dt;this.mat.u.uT.value=this.t;this.w+=(this.want-this.w)*(1-Math.exp(-dt*9));if(!this.want&&this.w<.01)this.w=0;const w=this.w,A=.44,t=this.t;this.ph+=dt*2*Math.PI*(w>0?this.rig?Math.max(.5,Math.min(2.6,this.rig.vs.length()/5.4)):1/.86:0);this.rec*=Math.exp(-dt*8);this.hitT*=Math.exp(-dt*6);
   const br=calm||this.dead?0:Math.sin(t*1.5),S=this.rig&&!this.quad?this.rig.S*w*1.35:Math.sin(this.ph)*w,aim=this.aim,low=1-aim,c=Math.max(this.crouch,this.guard*.35),rec=this.rec,hit=this.hitT,ln=this.lean;this.root.rotation.y=this.yaw;
   if(this.quad)this.walk4(w,c);else if(!this.rig)this.leg.forEach((l,i)=>{const p=this.ph+i*Math.PI,sw=Math.max(0,Math.cos(p)),b0=k?0:l.t,b1=k?-.2:l.s,ft=lerp(l.t,A*Math.sin(p)+(k?.1:b0),w)+c*.75+ln*(i?.15:.5),fs=lerp(l.s,A*Math.sin(p)+b1-(k?.85:.6)*sw,w)-c*.6-ln*(i?.95:.7),ff=w*(Math.sin(p)>0?.16*Math.sin(p)*sw:-.25*sw)-ln*.5,[a,b,d]=l.b;
    G[a].rotation.x=-(ft-l.t);G[b].rotation.x=-((fs-l.s)-(ft-l.t));G[d].rotation.x=-(ff-(fs-l.s));if(G[15+i])G[15+i].rotation.x=-Math.max(0,ft-l.t)*.75;
    if(w>.5&&this['st'+i]>0&&sw===0){step(this,G[d].getWorldPosition(V()))}this['st'+i]=sw});
   G[0].rotation.set(.05*w+ln*.32+this.crouch*.06,.05*S,this.rig?0:.025*Math.cos(this.ph)*w+this.crouch*.09);
   if(this.quad)G[0].rotation.set(this.crouch*.05+.02*Math.sin(this.ph*2)*w,.04*S,.03*S);
   G[1].rotation.set(.012*br+.03*w-rec*.07-hit*.22+this.guard*.14,-.1*S-.12*aim+low*(1-w)*.05*Math.sin(t*.5)+this.guard*-.35,hit*.08);
   if(!this.quad)G[2].rotation.set(-.02*br,.2*aim+low*(1-w)*.16*Math.sin(t*.7)+this.guard*.3,0);else if(G[2])G[2].rotation.x=-(this.pod??0);
   const K5=this.kf;G[5].rotation.set((K5?.1:0)*low+.2*S-rec*.1,0,-.03*low);G[6].rotation.set((K5?.32:.22)*low+.05*S,0,0);G[7].rotation.set(-.22*S-this.guard*.35-(this.swing??0)*.9,0,.02*br);G[8].rotation.set(-.08*w-this.guard*.25-(this.swing??0)*.5,this.guard*-.4,0);
   // 걸을 때의 팔: 빈 팔은 반대쪽 다리와 함께 흔들고, 무기를 든 팔은 덜 흔들며 앞을 겨눈다
   if(this.rig&&!this.quad&&w){const[a5,e5,a7,e7]=ARM[k0(this)]||ARM._,q=S/1.35;G[5].rotation.x=lerp(G[5].rotation.x,.06+a5*q-rec*.1,w);G[6].rotation.x=lerp(G[6].rotation.x,-e5+.3*a5*q,w);G[7].rotation.x=lerp(G[7].rotation.x,.04-a7*q-this.guard*.35-(this.swing??0)*.9,w);G[8].rotation.x=lerp(G[8].rotation.x,-e7-.35*a7*q-this.guard*.25-(this.swing??0)*.5,w)}
   // 여덟 기체: 위팔은 어깨에서 늘어져 흔들리고, 팔꿈치는 앞으로 나갈 때 접히고 뒤로 갈 때 펴진다
   const hw=WHO[k0(this)];if(hw&&this.rig&&!this.quad){const q=cl(S/1.35,-1,1);this.qe=(this.qe??0)+(q-(this.qe??0))*(1-Math.exp(-dt*11));const fr=(1-aim)*(1-cl(Math.max(this.guard,Math.abs(this.bash??0),Math.abs(this.swing??0))*1.4));[5,7].forEach((u,i)=>{const sd=i?1:-1,f=(q*sd),fe=this.qe*sd,ty=hw[i],X=G[u].rotation,E=G[u+1].rotation;if(ty==='g'){const a=-.24*f*w*fr;X.x+=a;E.x-=a*.62+.07*fe*w*fr;X.z+=sd*.045*f*w*fr;X.y+=.06*f*w*fr;return}const[sw,e0,e1,es,x0]=AT[ty],[bu,bf]=armA(k0(this),u),th=x0+sw*f*w+.02*br*(1-w),fl=lerp(es,e0+e1*(.5+.5*fe),w)+.025*br*(1-w);X.x=lerp(X.x,bu-th-rec*.1,fr);E.x=lerp(E.x,bf-bu-fl,fr);X.z+=sd*fr*w*(.05+.06*f)-sd*.05*fr*(ty==='f'?1:0);X.y+=.1*fe*w*fr;E.y+=-.08*sd*(.5+.5*fe)*w*fr})}
   // 방패 밀기: 왼어깨를 앞세워 방패 면을 정면으로 민다. 집게: 세 갈래를 벌렸다가 오므린다
   const ba=this.bash??0,sw=Math.max(0,this.swing??0);G[1].rotation.y-=sw*.38;G[8].rotation.y+=sw*.3;if(ba){G[1].rotation.y-=ba*.5;G[7].rotation.x-=ba*1.05;G[8].rotation.x-=ba*.45;G[8].rotation.y+=ba*.35}for(const q of this.prongs)q.h.quaternion.setFromAxisAngle(q.ax,this.grip??0);
   const o=.06*br+.12*aim+.3*ln+.35*hit;if(G[3]){G[3].rotation.set(-o*.5,o,0);G[4].rotation.set(-o*.5,-o,0);if(this.wg){const w=this.wg,f=Math.sin(t*9)*.02*w;G[3].rotation.z+=w*.42+f;G[4].rotation.z-=w*.42+f;G[3].rotation.y+=w*.3;G[4].rotation.y-=w*.3}}
   this.after();this.rig?.step(dt);moveGear(this);
   if(this.rig&&!this.quad){if(!this.fall)this.pos.y=this.lift+(this.base??.1);this.root.updateMatrixWorld(true)}else if(!this.fall){this.root.updateMatrixWorld(true);let m=1e9;for(const l of this.quad?this.legs4:this.leg)m=Math.min(m,G[l.b[2]].getWorldPosition(V()).y-l.ay*this.root.scale.y);this.pos.y+=this.lift+(this.base??.1)-m;this.root.updateMatrixWorld(true)}
   if(this.tw)hold2(this);if(aim>0&&this.at&&(!this.tw||this.sv?.on)){const L=!this.tw&&this.aimArm==='armL',g=G[L?8:6],q=(L?this.tipL:this.tipR).ax,o=g.getWorldPosition(V()),pq=g.parent.getWorldQuaternion(new T.Quaternion),z=new T.Quaternion().setFromUnitVectors(q,this.at.clone().sub(o).normalize().applyQuaternion(pq.invert()));z.multiply(new T.Quaternion().setFromAxisAngle(V(1,0,0),-rec*.13));g.quaternion.slerp(z,aim);g.updateMatrixWorld(true)}if(this.sv)moveSide(this,dt)}
  after(){const G=this.G,t=this.t;if(this.kf&&G[3]){const f=this.lean*.5+Math.max(0,this.aim)*.22,s=Math.sin(t*1.3)*.035;G[3].rotation.set(0,.12+f*.6+s,-f*.5-s);G[4].rotation.set(0,-.12-f*.6-s,f*.5+s);const c=-.92*(1-Math.max(0,this.aim))-this.rec*.12+s*.4;if(G[17]){G[17].rotation.set(c,0,0);G[18].rotation.set(c,0,0)}}
   /* 걷는 동안은 대기 자세를 풀고 팔다리를 걸음에 맡긴다 */const ak=this.ak*(1-ease(cl(this.w*1.15)));if(ak>0)for(const i in this.act){const r=G[i].rotation,a=this.act[i];r.set(lerp(r.x,a[0],ak),lerp(r.y,a[1],ak),lerp(r.z,a[2],ak))}}
  // 네발 걸음: 대각선 두 다리씩 번갈아 엉덩이 축으로 쓸고, 옮길 때만 들어 올린다
  walk4(w,c){for(const[i,l]of this.legs4.entries()){const G=this.G,p=this.ph+l.ph,sw=Math.max(0,Math.cos(p))*w,q=(k)=>new T.Quaternion().setFromAxisAngle(l.ax,k),br=calm||this.dead?0:.012*Math.sin(this.t*1.5);
    G[l.b[0]].quaternion.setFromAxisAngle(V(0,1,0),-l.sd*.34*Math.sin(p)*w).multiply(q(.42*sw+c*.22+br));G[l.b[1]].quaternion.copy(q(-.3*sw-c*.3-br));G[l.b[2]].quaternion.copy(q(-.12*sw+c*.08));
    if(w>.5&&this['st'+i]>0&&sw===0)step(this,G[l.b[2]].getWorldPosition(V()));this['st'+i]=sw}}
  async turn(p,d=.32){const a=this.yaw,q=Math.atan2(p.x-this.pos.x,p.z-this.pos.z);let k=((q-a+Math.PI)%(2*Math.PI)+2*Math.PI)%(2*Math.PI)-Math.PI;if(Math.abs(k)<.02)return;await tween(d*Math.min(1,.4+Math.abs(k)/2),t=>this.yaw=a+k*ease(t))}

  remove(){dropSide(this);sc.remove(this.root);this.kit?.remove();this.skel?.dispose();for(const s in this.mats)this.mats[s].dispose();for(const q of this.ext||[])q.userData.own?.forEach(x=>x.dispose());this.gl2?.forEach(x=>x.dispose());this.gm?.dispose();this.md?.dispose();this.gw?.dispose()}}
 return{Mech}}
