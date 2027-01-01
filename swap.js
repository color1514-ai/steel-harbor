// 무기 바꿔 들기: 들고 있던 무기를 등에 메고, 등 뒤에서 다른 무기를 뽑아 쥔다. 총잡이는 가까이에서 검을, 칼잡이는 멀리서 총을 쓴다
import * as T from 'three';
import {LIB,allyMat} from './ally.js';
const V=(x=0,y=0,z=0)=>new T.Vector3(x,y,z),ss=k=>k<=0?0:k>=1?1:k*k*(3-2*k),X1=V(1,0,0);
/* 기체마다: [무기, 크기, 색, 빛 색]. beam은 칼자루에서 빛의 날이 뻗는 빔 세이버 */
export const SIDE={
 valk:['beam',1,'#dfe6ee','#58c8ff'],orion:['kat',.84,'#8fb4bd','#c4ff6a'],helix:['brd',.84,'#a5cfd2','#8fe2ff'],igni:['brd',1,'#e8a184','#ff7a2c'],phan:['kat',.66,'#7f7f96','#ff4a3c'],
 saber:['rif',.86,'#bccbe8','#86e4ff'],zeni:['lon',.8,[2.5,2.3,1.9],'#ffd57a'],nox:['ral',.78,[.95,.6,1.05],'#a45cff'],wrai:['smg',.8,[1.2,.8,1.1],'#ff4a9c']};
/** 등에 메는 자리: [가운데 x, 위로, 등에서 뒤로] */
const MT={valk:[.1,.7,-.95],orion:[.1,.7,-.85],helix:[-.5,.8,-1.08],igni:[-.1,.6,-1.62],phan:[.1,.6,-.95],saber:[.1,.75,-1.0],zeni:[.1,.7,-1.1],nox:[.1,.75,-1.1],wrai:[.1,.7,-1.05]};
/** 몸 그림에서 오른손의 가운데를 찾는다 (팔꿈치 기준) */
const hand=L=>{if(L.hd)return L.hd;const b=V(...L.bones[6][1]),P=[],v=V();for(const e of L.geo)if(e.k&&/^(ar0|base)$/.test(e.grp)){const p=e.g.attributes.position,I=e.g.attributes.skinIndex,w=e.g.attributes.skinWeight;for(let i=0;i<p.count;i++){let m=0;for(let j=1;j<4;j++)if(w.getComponent(i,j)>w.getComponent(i,m))m=j;if(I.getComponent(i,m)!==6)continue;v.fromBufferAttribute(p,i).multiplyScalar(e.s).sub(b);P.push([v.z*.8-v.y*.6,v.x,v.y,v.z])}}P.sort((a,b)=>b[0]-a[0]);const n=Math.max(1,P.length*.16|0),s=[0,0,0];for(let i=0;i<n;i++)for(let j=0;j<3;j++)s[j]+=(P[i]?.[j+1]||0)/n;return L.hd=V(...s)};
/** 무기의 축과 옆면을 맞춘 방향 */
const face=(z,x)=>{const a=z.clone().normalize(),b=x.clone().addScaledVector(a,-x.dot(a)).normalize();return new T.Quaternion().setFromRotationMatrix(new T.Matrix4().makeBasis(b,V().crossVectors(a,b),a))};
const geoBeam=(()=>{let g;return()=>g??=(()=>{const L=4.3,c=(r,h,n=12)=>{const q=new T.CylinderGeometry(r,r,h,n);q.rotateX(Math.PI/2);return q},bl=new T.CapsuleGeometry(.085,L,6,12);bl.rotateX(Math.PI/2);bl.translate(0,0,.52+L/2);const gl=new T.PlaneGeometry(1.15,L+1.1,1,1);gl.rotateX(Math.PI/2);gl.translate(0,0,.52+L/2);return{hilt:c(.105,1.05),ring:c(.15,.14),bl,gl,L}})()})();
const HM=new T.MeshStandardMaterial({color:'#d5dae0',metalness:.55,roughness:.35}),HD=new T.MeshStandardMaterial({color:'#31363d',metalness:.7,roughness:.4});
/** 무기 하나를 만든다: 손이 원점. 돌려주는 것은 무리, 끝 자리와 축, 늘이는 함수 */
function make(m){const[id,s,tn,gc]=SIDE[m.u.k],g=new T.Group;if(id==='beam'){const q=geoBeam(),ax=V(-.1,.83,.55).normalize(),i=new T.Group,c=new T.Color(gc);i.quaternion.copy(face(ax,X1));const h=new T.Mesh(q.hilt,HM),r1=new T.Mesh(q.ring,HD),r2=new T.Mesh(q.ring,HD);r1.position.z=.5;r2.position.z=-.42;h.castShadow=true;
   const bm=new T.MeshBasicMaterial({color:c.clone().lerp(new T.Color('#fff'),.72).multiplyScalar(1.7)}),b=new T.Mesh(q.bl,bm),gm=new T.ShaderMaterial({transparent:true,depthWrite:false,side:T.DoubleSide,blending:T.AdditiveBlending,uniforms:{c:{value:c},k:{value:1}},vertexShader:'varying vec2 q;void main(){q=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',fragmentShader:'varying vec2 q;uniform vec3 c;uniform float k;void main(){float x=abs(q.x-.5)*2.,y=smoothstep(0.,.12,q.y)*smoothstep(1.,.88,q.y),a=pow(1.-x,2.6)*y;gl_FragColor=vec4(c*a*.85*k,1.);}'}),g1=new T.Mesh(q.gl,gm),g2=new T.Mesh(q.gl,gm);g2.rotation.z=Math.PI/2;g1.renderOrder=g2.renderOrder=7;const B=new T.Group;B.add(b,g1,g2);i.add(h,r1,r2,B);g.add(i);
   return{g,ax,at:ax.clone().multiplyScalar(q.L+.55),dr(k){B.visible=k>.03;B.scale.set(Math.min(1,k*3),Math.min(1,k*3),Math.max(.03,k))},own:[bm,gm]}}
 const L=LIB.side,e=L.geo.find(e=>e.grp===id),[t,a]=L.tips[id],M=m.sm??=allyMat('side',m.u.side==='foe'?'e':'a',m.mat.u),x=new T.Mesh(e.g,M.a);Array.isArray(tn)?M.a.color.setRGB(...tn):M.a.color.set(tn);x.scale.setScalar(e.s*s);x.castShadow=true;g.add(x);return{g,ax:V(...a).normalize(),at:V(...t).multiplyScalar(s),dr(){},own:[]}}
/** 가까이에서 검을 꺼내는 총잡이인지 */
export const gunner=m=>hasSide(m)&&/beam|kat|brd/.test(SIDE[m.u.k][0]),sideC=k=>SIDE[k]?.[3];
export const hasSide=m=>!!SIDE[m.u.k]&&(SIDE[m.u.k][0]==='beam'||!!LIB.side)&&!m.quad&&!!m.G[6];
/** 바꿔 들기 시작. 끝나면 stow(m)로 되돌린다 */
export function draw(m,sp=2.5){const o=m.sv??=(()=>{const q=make(m),L=LIB[m.u.k];q.h=hand(L);q.g.position.copy(q.h);m.G[6].add(q.g);return Object.assign(q,{k:0,to:0})})();o.to=1;o.sp=sp;if(!o.on){o.on=1;o.tip=m.tipR;o.edge=Object.hasOwn(m,'edge')?m.edge:null;
  const W=m.wpn.filter(x=>x.parent===m.G[6]),b=new T.Box3,v=V();o.W=W.map(x=>{x.geometry.boundingBox||x.geometry.computeBoundingBox();const q=x.geometry.boundingBox.clone();q.min.multiply(x.scale).add(x.position);q.max.multiply(x.scale).add(x.position);b.union(q);return[x,x.position.clone(),x.quaternion.clone()]});o.c=W.length?b.getCenter(V()):V();if(m.tw&&W.length){const x=W[0];x.geometry.boundingBox.getCenter(o.c).multiply(x.scale).applyQuaternion(x.quaternion).add(x.position)}
  const sw=m.tipR.ax.y>.4,[x,y,z]=MT[m.u.k];o.mq=face(sw?V(-.5,-.86,0):V(.5,.86,0),V(0,0,-1)).multiply(face(m.tipR.ax,m.tw?.x||X1).invert());o.mp=m.tw&&m.lv.bk?V(-.05,.55,-2.1):V(x,y,z-(m.lv.bk?m.u.k==='igni'?.35:.5:0));o.ht=m.halo}
 m.tipR={at:o.h.clone().add(o.at),ax:o.ax};const s=SIDE[m.u.k][0];if(s==='beam'||s==='kat'||s==='brd')m.edge=()=>[m.G[6].localToWorld(o.h.clone().addScaledVector(o.ax,.7)),m.G[6].localToWorld(m.tipR.at.clone())];return o}
export const stow=m=>{if(m.sv?.on){m.sv.to=0;m.sv.sp=2.6}};
const P=V(),Q=new T.Quaternion,A=V(),B=V(),q1=new T.Quaternion,q2=new T.Quaternion,S=V();
/** 매 장면: 메는 무기는 손에서 등으로 호를 그리며 옮겨 가고, 뽑는 무기는 손에 나타나 펴진다 */
export function moveSide(m,dt){const o=m.sv;if(!o)return;o.k+=Math.max(-dt*o.sp,Math.min(dt*o.sp,o.to-o.k));const k=o.k;o.g.visible=k>.5&&!m.dead;o.dr(ss((k-.55)/.42));if(!o.on)return;if(m.halo)for(const h of m.halo)if(h.parent===m.G[6])h.visible=false;
 if(k<=0&&!o.to){o.on=0;m.tipR=o.tip;if(o.edge)m.edge=o.edge;else delete m.edge;for(const[x,p,q]of o.W){x.position.copy(p);x.quaternion.copy(q)}return}
 const u=ss(k/.5),G6=m.G[6],G1=m.G[1];G6.updateWorldMatrix(true,false);G1.updateWorldMatrix(true,false);A.copy(o.c).applyMatrix4(G6.matrixWorld);G6.getWorldQuaternion(q1);B.copy(o.mp).applyMatrix4(G1.matrixWorld);G1.getWorldQuaternion(q2).multiply(o.mq);S.set(-1.3,.5,-.3).transformDirection(G1.matrixWorld);P.lerpVectors(A,B,u).addScaledVector(S,Math.sin(Math.PI*u)*1.2);Q.slerpQuaternions(q1,q2,u);
 G6.worldToLocal(P);Q.premultiply(q1.invert());for(const[x,p,q]of o.W){x.position.copy(p).sub(o.c).applyQuaternion(Q).add(P);x.quaternion.copy(Q).multiply(q)}}
/** 기체를 치울 때 */
export const dropSide=m=>{const o=m.sv;if(!o)return;if(o.on){m.tipR=o.tip;if(o.edge)m.edge=o.edge;else delete m.edge;for(const[x,p,q]of o.W){x.position.copy(p);x.quaternion.copy(q)}}o.g.parent?.remove(o.g);o.own.forEach(x=>x.dispose());m.sm?.dispose();m.sv=m.sm=null};
/* ── 두 손으로 드는 큰 포: 포는 가슴에 붙어 다니고, 두 손이 뒤 손잡이와 앞 손잡이를 따라가 잡는다 ── */
/* g: 포의 뒤 손잡이 자리(뿌리 기준), y, p: 포가 향하는 쪽, tw: 몸통을 트는 만큼. 앞은 평소, 뒤는 겨눌 때. hz: 손잡이 자리(파츠 없음, 있음) */
const TWO={helix:{r:{g:[-.6,4.33,.25],y:.55,p:.15,tw:-.66},rp:{g:[-.72,4.2,.3],y:.8,p:.2,tw:-.3},a:{g:[-.6,4.2,.3],y:.1,p:.02,tw:-.95},hz:[[[-.17,-.5,1.25],[-.17,-.72,2.95]],[[-.17,-.5,1.05],[-.17,-.8,3.15]]]}};
export const two=k=>!!TWO[k];
const C=(x,a,b)=>x<a?a:x>b?b:x,mix=(a,b,k)=>a+(b-a)*k,UP=V(0,1,0);
/** 몸 그림에서 왼손의 가운데: 오른손을 뒤집은 자리 */
const handL=L=>L.hl??=hand(L).clone().multiply(V(-1,1,1));
/** 처음 자리를 적어 둔다: 포와 포의 빛. 파츠를 갈아 끼운 뒤에 부른다 */
export function seat2(m){const c=TWO[m.u.k];if(!c){m.tw=null;return}const G6=m.G[6],T6=m.tipR={at:m.tipR.at.clone(),ax:m.tipR.ax.clone()};m.tw={c,at:T6.at.clone(),ax:T6.ax.clone(),t:T6,W:[...m.wpn,...m.halo||[]].filter(x=>x.parent===G6).map(x=>[x,x.position.clone(),x.quaternion.clone()])}}
/** 어깨와 팔꿈치를 꺾어 손을 tg에 댄다. k만큼만 섞는다 */
function reach2(m,u,H,tg,hint,k){const G=m.G,a=G[u],b=G[u+1],s=m.root.scale.x,S0=a.getWorldPosition(V()),l1=b.position.length()*s,l2=H.length()*s,d=tg.clone().sub(S0),D=C(d.length(),Math.abs(l1-l2)+.02,(l1+l2)*.995);d.normalize();const c=C((l1*l1+D*D-l2*l2)/(2*l1*D),-1,1),n=hint.clone().addScaledVector(d,-hint.dot(d)).normalize(),E=d.clone().multiplyScalar(l1*c).addScaledVector(n,l1*Math.sqrt(1-c*c)),q=new T.Quaternion,p=new T.Quaternion,
  put=(g,f,to)=>{g.parent.getWorldQuaternion(p).invert();q.setFromUnitVectors(f.clone().normalize(),to.clone().applyQuaternion(p).normalize());k>=1?g.quaternion.copy(q):g.quaternion.slerp(q,k);g.updateMatrixWorld(true)};put(a,b.position,E);put(b,H,S0.addScaledVector(d,D).sub(b.getWorldPosition(V())))}
/** 자세 셈이 다 끝난 뒤 매 장면 부른다 */
export function hold2(m){const o=m.tw,v=m.sv;if(!o)return;const w=v?.on?1-ss(v.k/.34):1;if(w<=0)return;
 const G=m.G,c=o.c,ai=C(m.aim||0,0,1),r=m.lv.wp?c.rp:c.r,a=c.a,L=LIB[m.u.k],s=m.root.scale.x,[hr,hf]=c.hz[m.lv.wp?1:0].map(q=>V(...q)),cq=new T.Quaternion,q=new T.Quaternion,e=new T.Euler;
 // 몸통을 틀기 전의 가슴에 포를 싣는다. 걸음과 숨, 자세가 그대로 따라온다
 G[1].updateWorldMatrix(true,false);const b1=L.bones[1][1],at=G[1].localToWorld(V(...[0,1,2].map(i=>mix(r.g[i],a.g[i],ai)-b1[i])));G[1].getWorldQuaternion(cq);q.copy(cq).multiply(Q.setFromEuler(e.set(mix(r.p,a.p,ai),mix(r.y,a.y,ai),0,'YXZ')));
 if(ai>0&&m.at){const d=m.at.clone().sub(at),y=Math.atan2(d.x,d.z),yy=C(Math.atan2(Math.sin(y-m.yaw),Math.cos(y-m.yaw)),-.7,.7),pi=C(-Math.atan2(d.y,Math.hypot(d.x,d.z)),-1.05,.5)+.1;q.slerp(Q.setFromEuler(e.set(pi,m.yaw+yy,0,'YXZ')),ai)}
 {/* 걸을 때 포도 걸음에 맞춰 묵직하게 흔들린다 */const g=m.rig,k=(1-ai)*Math.min(1,m.w||0);if(g&&k>.01){at.y+=(g.nd||0)*.07*k*s;q.multiply(Q.setFromEuler(e.set((g.nd||0)*.05*k,-(g.S||0)*.1*k,(g.swy||0)*.35*k,'YXZ')))}}
 const rc=m.rec||0;if(rc)at.addScaledVector(V(0,0,-1).applyQuaternion(q),Math.min(.5,rc*.16)*s),q.multiply(Q.setFromAxisAngle(X1,-Math.min(.25,rc*.05)));
 const tw=mix(r.tw,a.tw,ai)*w;G[1].rotation.y+=tw;G[2].rotation.y-=tw*.92;G[1].updateMatrixWorld(true);
 const side=V(1,0,0).applyQuaternion(cq),back=V(0,0,-1).applyQuaternion(cq),F=at.clone().add(hf.clone().sub(hr).multiplyScalar(s).applyQuaternion(q));
 reach2(m,5,hand(L),at,side.clone().multiplyScalar(-1).addScaledVector(UP,-.6).addScaledVector(back,.4),w);reach2(m,7,handL(L),F,side.clone().addScaledVector(UP,-1).addScaledVector(back,-.2*ai),w);
 if(v?.on)return;
 // 포를 오른팔 기준으로 옮겨 적는다
 const G6=G[6],iq=G6.getWorldQuaternion(Q).invert(),lq=iq.clone().multiply(q),lp=G6.worldToLocal(at.clone()).sub(hr.applyQuaternion(lq));for(const[x,p,z]of o.W){x.position.copy(p).applyQuaternion(lq).add(lp);x.quaternion.copy(lq).multiply(z)}o.t.at.copy(o.at).applyQuaternion(lq).add(lp);o.t.ax.copy(o.ax).applyQuaternion(lq);o.x=(o.x||V()).set(1,0,0).applyQuaternion(lq);G6.updateMatrixWorld(true)}
