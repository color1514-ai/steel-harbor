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
  const W=m.wpn.filter(x=>x.parent===m.G[6]),b=new T.Box3,v=V();o.W=W.map(x=>{x.geometry.boundingBox||x.geometry.computeBoundingBox();const q=x.geometry.boundingBox.clone();q.min.multiply(x.scale).add(x.position);q.max.multiply(x.scale).add(x.position);b.union(q);return[x,x.position.clone(),x.quaternion.clone()]});o.c=W.length?b.getCenter(V()):V();
  const sw=m.tipR.ax.y>.4,[x,y,z]=MT[m.u.k];o.mq=face(sw?V(-.5,-.86,0):V(.5,.86,0),V(0,0,-1)).multiply(face(m.tipR.ax,X1).invert());o.mp=V(x,y,z-(m.lv.bk?m.u.k==='igni'?.35:.5:0));o.ht=m.halo}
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
