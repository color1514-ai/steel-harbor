// 특별 무기와 각성 장식을 로봇 뼈대에 붙이고 움직인다
import * as T from 'three';
import {LIB,allyMat} from './ally.js';
import {GEAR} from './grow.js';
const V=(x,y,z)=>new T.Vector3(x,y,z),WD={nox:.98,valk:1,saber:.93,atlas:1.24,helix:.98,orion:.93,igni:1.08,zeni:1};
/* 기체마다 다른 몸: [어깨포 x, y, z], 등판 z, 등 y, 어깨 장갑 크기, 방패 [x,y,z], 허리 폭 */
const FT={valk:[[1.0,1.25,-.5],-1.05,.95,.78,[.86,-.35,.3],.4],saber:[[.95,1.3,-.5],-1.05,.95,.76,[.45,-.3,.3],.38],atlas:[[1.0,1.5,-.55],-1.15,1.0,.88,[.55,-.5,.4],.46],helix:[[.55,1.55,-.6],-1.1,1.0,.74,[.5,-.2,.4],.42],orion:[[.9,1.2,-.5],-1.0,.9,.74,[.45,-.3,.3],.36],igni:[[1.0,1.35,-.35],-1.45,.95,.82,[.5,-.4,.4],.46],zeni:[[.95,1.25,-.5],-1.05,.95,.76,[.86,-.5,.35],.38],nox:[[.95,1.25,-.5],-1.15,.95,.78,[.45,-.4,.3],.38]};
/** 각성한 로봇의 빛 색 */
export const AWC={valk:'#5fe0ff',saber:'#7f8cff',atlas:'#ffb52a',helix:'#4affd0',orion:'#b8ff4a',igni:'#ff5a1c',zeni:'#ffe08a',nox:'#ff2f5e'};
/* 각성 장식의 바탕색: 기체 색을 따라간다 */
const AWP={saber:'#2a4590',atlas:'#66752c',helix:'#466f92',orion:'#24685f',igni:'#9a2016',zeni:'#d8cfb8',nox:'#101016'};
/* 빛날개: 뿌리는 하얗고 끝으로 갈수록 색이 흩어진다 */
const wingMat=(u,c)=>new T.ShaderMaterial({transparent:true,depthWrite:false,side:T.DoubleSide,blending:T.AdditiveBlending,uniforms:{t:u.uT,k:{value:1},c:{value:new T.Color(c)},bn:u.uBurn},vertexShader:'varying vec2 q;varying float s;attribute float sd;uniform float t,k;void main(){q=uv;s=sd;vec3 p=position;p.z-=.35*uv.y*uv.y*(1.+.5*sin(t*1.6+sd*2.));p.y+=.1*uv.y*sin(t*2.1+sd*1.7);p*=mix(.25,1.,k);gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.);}',
 fragmentShader:'varying vec2 q;varying float s;uniform float t,k,bn;uniform vec3 c;void main(){float x=abs(q.x-.5)*2.,e=smoothstep(1.,.2,x+q.y*.25),core=smoothstep(.42,.0,x)*(1.-q.y*.7),fl=.8+.2*sin(q.y*14.-t*5.+s*3.);float a=(e*.42*(1.-q.y*.55)+core*.75)*fl*smoothstep(0.,.06,q.y)*smoothstep(1.,.82,q.y);gl_FragColor=vec4((c*1.25+vec3(1.)*core*.8)*a*k*(1.-bn),1.);}'});
/* 불날개: 아래에서 위로 타오르며 끝이 갈라진다 */
const fireMat=(u,c)=>new T.ShaderMaterial({transparent:true,depthWrite:false,side:T.DoubleSide,blending:T.AdditiveBlending,uniforms:{t:u.uT,k:{value:1},c:{value:new T.Color(c)},bn:u.uBurn},vertexShader:'varying vec2 q;varying float s;attribute float sd;uniform float t,k;void main(){q=uv;s=sd;vec3 p=position;p.z-=.5*uv.y*uv.y;p.x+=.16*uv.y*sin(t*3.+sd*2.+uv.y*5.);gl_Position=projectionMatrix*modelViewMatrix*vec4(p*mix(.25,1.,k),1.);}',
 fragmentShader:'varying vec2 q;varying float s;uniform float t,k,bn;uniform vec3 c;float h(vec2 p){return fract(sin(dot(p,vec2(41.3,289.1)))*43758.5);}float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);}void main(){float x=abs(q.x-.5)*2.;vec2 p=vec2(q.x*4.+s*7.,q.y*5.-t*2.2);float w=n(p)*.6+n(p*2.1)*.4,d=1.-smoothstep(0.,.95,q.y*.95+x*.55+(w-.5)*.9);float a=d*smoothstep(0.,.08,q.y);vec3 z=mix(c*vec3(1.,.55,.4),vec3(1.5,1.,.45),smoothstep(.45,1.,d));gl_FragColor=vec4(z*a*k*.95*(1.-bn),1.);}'});
/* 기체마다 다른 빛날개: [길이, 폭, 각도] */
const LW={atlas:[[3.6,1.5,.75],[3.1,1.3,1.35],[2.5,1.1,1.95]],helix:[[5,.5,.8],[4.5,.46,1.2],[3.9,.42,1.6]],orion:[[6.2,.34,.35],[5.4,.3,2.35],[4.4,.28,1.9]],valk:[[6.4,.95,.36],[6,.9,.74],[5.2,.85,1.12],[4.2,.75,1.52],[3.2,.65,1.95]],saber:[[6.2,.42,2.2],[5.6,.34,2.55]],igni:[[5.6,2.1,.5],[5.2,2,1.02],[4.2,1.7,1.58]],zeni:[[4.6,2.3,.78],[3.7,2,1.75]],nox:[[4.8,.3,.52],[4.2,.28,1.12],[3.4,.26,1.85]]};
const feather=(L,w,a,sd,x0=0,y0=0)=>{const g=new T.PlaneGeometry(w,L,3,8);g.translate(0,L/2,0);const p=g.attributes.position,uv=g.attributes.uv;for(let i=0;i<p.count;i++){const v=uv.getY(i);p.setX(i,p.getX(i)*(.35+1.1*Math.sin(Math.PI*Math.min(1,v*.86+.1))))}g.rotateZ(-a);g.translate(x0,y0,0);g.setAttribute('sd',new T.BufferAttribute(new Float32Array(p.count).fill(sd),1));return g};
/** e={g:[무기],a:각성 단계}. 붙은 것은 g.ext에 모아 두고 다시 부를 때 떼어 낸다 */
export function fitGear(m,e={}){for(const q of m.ext||[]){q.parent?.remove(q);q.userData.own?.forEach(x=>x.dispose())}m.ext=[];m.bits=null;m.spin=null;m.lw=null;const L=LIB.gear,k=m.u.k,G=m.G,w=WD[k]||1,A=e.a||0,[C5,BZ,BY,S6,SH,HW]=FT[k]||FT.valk;m.mat.u.uEc.value.set(A?AWC[k]:m.mat.g0??=('#'+m.mat.u.uEc.value.getHexString()));m.mat.g.emissive.copy(m.mat.u.uEc.value);m.aw=A;if(!L||!(e.g?.length||A))return;
 const M=m.gm??=allyMat('gear',m.u.side==='foe'?'e':'a',m.mat.u),glo={};const gl=c=>glo[c]??=(()=>{const x=M.g.clone();x.emissive=new T.Color(c);x.emissiveIntensity=3;return x})();
 const put=(id,b,x,y,z,o={})=>{const g=new T.Group;for(const q of L.geo)if(q.grp===id){const s=new T.Mesh(q.g,q.gl?gl(o.c):M.a);s.scale.setScalar(q.s);s.castShadow=s.receiveShadow=true;g.add(s)}const s=o.s||1;g.scale.set(o.f?-s:s,s,s);g.rotation.set(o.rx||0,o.ry||0,o.rz||0);g.position.set(x,y,z);G[b].add(g);m.ext.push(g);return g},two=(id,bl,br,x,y,z,o={})=>{put(id,bl,x,y,z,o);put(id,br,-x,y,z,{...o,f:1,ry:-(o.ry||0),rz:-(o.rz||0)})};
 for(const id of e.g||[]){const c=GEAR[id][4];if(id==='g1')put('g1',8,...SH,{c,rx:-.18});if(id==='g2')put('g2',1,-C5[0],C5[1],C5[2],{c,s:.86});if(id==='g3')two('g3',8,6,k==='atlas'?.45:.3,-.16,.24,{c,rx:1.95,s:k==='atlas'?1.35:1.05});if(id==='g4')two('g4',0,0,HW,.1,-.5,{c,s:1.05});if(id==='g5')put('g5',1,...C5,{c,s:.84});if(id==='g6')two('g6',7,5,.1,.12,0,{c,s:S6});if(id==='g7')two('g7',1,1,.3*w,BY,BZ,{c,s:1.02});if(id==='g8')put('g8',1,0,BY+.2,BZ-.2,{c,s:1.02})}
 m.spin=[];const K=LIB.awk,V2=LIB[k].v===2;if(!V2&&A&&k!=='valk'&&K){const c=AWC[k],W=m.gw??=allyMat('awk',m.u.side==='foe'?'e':'a',m.mat.u);if(AWP[k]){W.u.uPk.value=.9;W.u.uPt.value.set(AWP[k])}
  const pw=(id,b,x,y,z,o={})=>{const g=new T.Group;for(const q of K.geo)if(q.grp===id){const s=new T.Mesh(q.g,q.gl?gl(c):W.a);s.scale.setScalar(q.s);s.castShadow=s.receiveShadow=true;g.add(s)}const s=o.s||1;g.scale.set(o.f?-s:s,s,s);g.rotation.set(o.rx||0,o.ry||0,o.rz||0);g.position.set(x,y,z);G[b].add(g);m.ext.push(g);return g},p2=(id,x,y,z,o={})=>[pw(id,1,x,y,z,o),pw(id,1,-x,y,z,{...o,f:1})],z=A>1?1:.72,bx=.32*w;
  p2('b_'+k,bx,BY,BZ,{s:(k==='atlas'?1.16:1.02)*z});
  if(k==='helix')p2('r_helix',bx+1.55*z,BY+1.05*z,BZ-.28*z,{s:1.02*z}).forEach((g,i)=>m.spin.push([g,i?-.5:.5]));
  if(k==='igni')for(const g of p2('t_igni',.12,-.1,-.75,{s:.95*z}));
  if(A>1){if(k==='orion')m.spin.push([pw('r_orion',1,0,BY+.95,BZ-.45,{s:1.08}),.22]);if(k==='zeni')m.spin.push([pw('r_zeni',1,0,BY+.35,BZ-.7,{s:1.04}),.1]);if(k==='nox')pw('r_nox',1,0,BY+.55,BZ-.55,{s:1.05})}
  if(A>2){m.bits=[];for(let i=0;i<({atlas:4,orion:3,nox:5}[k]||6);i++)m.bits.push(pw('o_'+k,1,0,0,0,{s:{atlas:1.2,orion:1.25,helix:1.25,zeni:.95,igni:.8,nox:.95}[k]||1}))}}
 if(!V2&&A&&k==='valk'){const c=AWC[k];put('a1',2,0,.5,.16,{c,s:1.08});two('a1s',7,5,.26*w,.5,-.05,{c})}
 if(!V2&&A&&k==='valk'){const c=AWC[k];two('a2',1,1,.34*w,BY,BZ,{c,s:A>1?1:.8});two('a2k',0,0,.5*w,.0,-.35,{c})}
 if(A>(V2?0:1)&&LW[k]){const z2=V2?[.62,.85,1.08][A-1]:1;const c=AWC[k],wm=(k==='igni'?fireMat:wingMat)(m.mat.u,c);m.lw=wm;for(const s of[-1,1]){const g=new T.Group;g.userData.own=[wm];LW[k].forEach(([l,wd,a],i)=>{const x=new T.Mesh(feather(l,wd,a,i,.2,.24-.12*i),wm);x.geometry.userData={};x.renderOrder=6;x.frustumCulled=false;g.add(x);g.userData.own.push(x.geometry)});g.position.set(s*.62*w,k==='saber'?1.7:BY+.15,BZ-.4);g.scale.set(s*z2,z2,z2);g.rotation.y=s*.42;G[1].add(g);m.ext.push(g)}}
 if(!V2&&A>2&&k==='valk'){const c=AWC[k];m.bits=[];for(let i=0;i<6;i++)m.bits.push(put('a3',1,0,0,0,{c,s:.92}))}
 m.gl2=Object.values(glo)}
/** 떠 있는 빛칼과 숨 쉬는 빛 */
export function moveGear(m){if(m.gl2){const v=2.6+.5*Math.sin(m.t*2.3);for(const g of m.gl2)g.emissiveIntensity=v*(1-m.mat.u.uDull.value)*(1-m.mat.u.uBurn.value)}if(m.spin)for(const[g,v]of m.spin)g.rotation.z=m.t*v;if(m.bits){const f=ORB[m.u.k]||ORB.valk;m.bits.forEach((g,i)=>f(g,i,m.t))}}
/* 떠다니는 것들의 자리: 기체마다 다르다 */
const ORB={
 valk(g,i,t){const s=i<3?-1:1,j=i%3,a=.62+j*.5,r=3.15+.08*Math.sin(t*1.7+i);g.position.set(s*Math.sin(a)*r,1.35+Math.cos(a)*r+.1*Math.sin(t*1.4+i*1.1),-1.7-.12*j);g.rotation.set(0,s*.3,Math.PI-s*a)},
 saber(g,i,t){const a=(i-2.5)*.5;g.position.set(Math.sin(a)*3.3,-.1+.12*Math.sin(t*1.6+i*1.2),-Math.cos(a)*2.5);g.rotation.set(Math.PI,-a,.06*Math.sin(t+i))},
 atlas(g,i,t){const a=t*.4+i*Math.PI/2;g.position.set(Math.sin(a)*3.1,.1+.18*Math.sin(t*1.2+i*2),Math.cos(a)*2.9);g.rotation.set(0,a,0)},
 helix(g,i,t){const s=i<3?-1:1,j=i%3;g.position.set(s*(2.6+.35*(j===1)),1.5-1.25*j+.14*Math.sin(t*1.5+i*1.3),.5);g.rotation.set(.08*Math.sin(t+i),s*-.1,s*.12*Math.sin(t*.9+i))},
 orion(g,i,t){const a=(i-1)*1.05;g.position.set(Math.sin(a)*3.0,1.6+Math.cos(a)*2.5+.1*Math.sin(t*1.3+i),-.4);g.rotation.set(0,0,t*(i%2?.7:-.7))},
 igni(g,i,t){const a=t*.55+i*Math.PI/3,h=(t*.16+i/6)%1;g.position.set(Math.sin(a)*2.7,-1.6+4.2*h,Math.cos(a)*2.4-.4);g.rotation.set(.25,a,0);g.scale.setScalar(.8*Math.min(1,h*6,(1-h)*6)+.001)},
 zeni(g,i,t){const a=i*Math.PI/3+Math.PI/6+t*.1,r=4.35+.1*Math.sin(t*1.5+i);g.position.set(Math.sin(a)*r,1.55+Math.cos(a)*r,-1.75);g.rotation.set(0,0,Math.PI-a)},
 nox(g,i,t){const a=t*.7+i*Math.PI*.4;g.position.set(Math.sin(a)*3.1,.5+.35*Math.sin(t*1.1+i*2.1),Math.cos(a)*2.9);g.rotation.set(Math.PI/2,0,t*2.6+i)}};
/* ── 둘째 무기: 칼잡이의 접이식 총, 총잡이의 접이식 칼. 쓸 때만 펼쳐진다 ── */
const taper=(r0,r1,h,n=6)=>{const g=new T.CylinderGeometry(r1,r0,h,n);g.translate(0,h/2,0);g.rotateX(Math.PI/2);return g},BL=taper(.24,.07,2.7,4),HL=taper(.15,.17,.42,8),BX=new T.BoxGeometry(.46,.42,1.1),BR=taper(.11,.11,1.2,10),STL=new T.MeshStandardMaterial({color:'#2b2f34',metalness:.7,roughness:.42}),BM={};BL.scale(1,.42,1);BX.translate(0,0,.35);BR.translate(0,0,.7);
const zTo=ax=>new T.Quaternion().setFromUnitVectors(new T.Vector3(0,0,1),ax);
/** 총구 끝(오른팔)에서 뻗는 칼날. set(k)로 길이를 바꾸고 edge()가 칼의 밑동과 끝이 된다 */
export function blade(m,c){const t=m.tipR,q=m.w2b??=(()=>{const g=new T.Group,mt=BM[c]??=new T.MeshStandardMaterial({color:'#e8eef2',metalness:.35,roughness:.3,emissive:c,emissiveIntensity:.85}),b=new T.Mesh(BL,mt),h=new T.Mesh(HL,STL);b.position.z=.3;b.castShadow=true;g.add(b,h);g.quaternion.copy(zTo(t.ax));g.position.copy(t.at).addScaledVector(t.ax,-.25);g.b=b;m.G[6].add(g);return g})();
 const W=k=>m.G[6].localToWorld(t.at.clone().addScaledVector(t.ax,k)),e0=m.edge;return{set(k){q.visible=k>.02;q.b.scale.set(1,1,Math.max(.02,k))},on(){m.edge=()=>[W(.1),W(2.75)]},off(){q.visible=false;delete m.edge}}}
/** 왼팔(또는 어깨)에서 펼쳐지는 총. 모델은 특별 무기의 포를 작게 줄여 쓴다 */
export function gun(m,big){const L=LIB.gear,id=big?'g5':'g2';if(m.w2g&&L&&!m.w2g.real){m.w2g.parent.remove(m.w2g);m.w2g=null}const t=m.tipL,q=m.w2g??=(()=>{const g=new T.Group,i=new T.Group;let z=1.9;g.real=!!L;if(L){m.gm??=allyMat('gear',m.u.side==='foe'?'e':'a',m.mat.u);z=-9;for(const e of L.geo)if(e.grp===id&&!e.gl){const s=new T.Mesh(e.g,m.gm.a);s.scale.setScalar(e.s);s.castShadow=true;i.add(s);e.g.computeBoundingBox();z=Math.max(z,e.g.boundingBox.max.z*e.s)}}else i.add(new T.Mesh(BX,STL),new T.Mesh(BR,STL));const s=big?.62:.66;i.scale.setScalar(s);i.position.y=.12;g.add(i);g.quaternion.copy(zTo(t.ax));g.position.copy(t.at).addScaledVector(t.ax,-.75);g.z=z*s;m.G[8].add(g);return g})();
 return{set(k){q.visible=k>.02;q.scale.setScalar(Math.max(.02,k))},tip:()=>q.localToWorld(new T.Vector3(0,.12,q.z)),off(){q.visible=false}}}
