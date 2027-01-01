// 아틀라스의 광선 대검: 두 손으로 쥐는 무거운 자루와 갈라진 방출구, 넓적한 호박색 빛의 날
import * as T from 'three';import {V as HV,I as HI,M as HM} from './hilt.js';
const V=(x=0,y=0,z=0)=>new T.Vector3(x,y,z),X1=V(1,0,0);
/* 옆모습(y 폭, z 길이)을 x 두께로 뽑아 모서리를 깎는다 */
const plate=(P,t,b=.03)=>{const s=new T.Shape(P.map(p=>new T.Vector2(p[0],p[1]))),g=new T.ExtrudeGeometry(s,{depth:t-2*b,bevelEnabled:true,bevelThickness:b,bevelSize:b,bevelSegments:2,steps:1});g.translate(0,0,-(t-2*b)/2);/* (x,y,z) → (z,x,y) */const p=g.attributes.position;for(let i=0;i<p.count;i++){const x=p.getX(i),y=p.getY(i),z=p.getZ(i);p.setXYZ(i,z,x,y)}g.computeVertexNormals();return g};
const C={};
/** 단계마다 [날 길이, 날 폭의 반] */
const LV=[[3.9,.26],[4,.27],[4.1,.28],[4.2,.29],[4.3,.3],[4.4,.31]],SZ=.7;   // SZ: 대검 전체 크기 (기체 키의 3분의 2를 넘지 않게)
const geo=l=>C[l]??=(()=>{const[L,w]=LV[l],z0=1.72,sh=(k,e=0)=>{const s=w*k,t=w*1.05*k;return[[-s,z0],[s,z0],[s,z0+L-t-e],[0,z0+L-e],[-s,z0+L-t-e]]};
 const pl=(W,H)=>{const g=new T.PlaneGeometry(W,H);g.rotateX(Math.PI/2);g.rotateZ(Math.PI/2);g.translate(0,0,z0-.1+H/2);return g};
 return{L,w,z0,body:plate(sh(1),.16,.07),gl:pl(w*4.4,L+.75)}})();
const hilt=(()=>{let m;return()=>m??=(()=>{const d=(t,A)=>new A(Uint8Array.from(atob(t),c=>c.charCodeAt(0)).buffer),v=d(HV,Int16Array),n=v.length/8,p=new Float32Array(n*3),o=new Float32Array(n*3),u=new Float32Array(n*2);
 for(let i=0;i<n;i++){for(let k=0;k<3;k++){p[i*3+k]=v[i*8+k]/8000;o[i*3+k]=v[i*8+3+k]/32000}u[i*2]=v[i*8+6]/32000;u[i*2+1]=v[i*8+7]/32000}
 const g=new T.BufferGeometry;g.setAttribute('position',new T.BufferAttribute(p,3));g.setAttribute('normal',new T.BufferAttribute(o,3));g.setAttribute('uv',new T.BufferAttribute(u,2));g.setIndex(new T.BufferAttribute(d(HI,Uint16Array),1));
 const t=new T.TextureLoader().load(HM);t.flipY=false;t.colorSpace=T.SRGBColorSpace;t.anisotropy=4;
 return{g,m:new T.MeshStandardMaterial({map:t,color:'#f2f2ee',metalness:.42,roughness:.46,envMapIntensity:1.25})}})()})();
const VS='varying vec3 q;varying vec2 w;void main(){q=position;w=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}';
/* 날: 가운데는 하얗게 달아오르고 가장자리로 갈수록 호박색, 테두리만 다시 밝다 */
const beam=q=>new T.ShaderMaterial({transparent:true,depthWrite:false,uniforms:{w:{value:q.w+.03},z:{value:q.z0+q.L+.03}},vertexShader:VS.replace('varying vec2 w;','').replace('w=uv;',''),fragmentShader:'varying vec3 q;uniform float w,z;void main(){float e=abs(q.y)/w,t=w*1.05,k=min(1.-e,(z-t*e-q.z)/t);vec3 c=mix(vec3(1.25,.55,.06),vec3(2.1,1.75,1.05),smoothstep(.3,.78,k));c=mix(c,vec3(1.9,1.25,.45),smoothstep(.1,.02,k)*.8);gl_FragColor=vec4(c,mix(.86,1.,smoothstep(.3,.7,k)));}'}),
 fire=new T.ShaderMaterial({transparent:true,depthWrite:false,side:T.DoubleSide,blending:T.AdditiveBlending,vertexShader:VS,fragmentShader:'varying vec3 q;varying vec2 w;void main(){float h=1.-w.y,x=abs(w.x-.5)*2.,b=h*.75+.04,a=smoothstep(b,0.,x)*h;gl_FragColor=vec4(mix(vec3(1.6,.6,.08),vec3(2.,1.7,1.),smoothstep(.45,.95,a))*a*1.5,1.);}'}),
 gm=new T.ShaderMaterial({transparent:true,depthWrite:false,side:T.DoubleSide,blending:T.AdditiveBlending,uniforms:{c:{value:new T.Color('#ff9a1e')},k:{value:1}},vertexShader:'varying vec2 q;void main(){q=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',fragmentShader:'varying vec2 q;uniform vec3 c;uniform float k;void main(){float x=abs(q.x-.5)*2.,y=smoothstep(0.,.1,q.y)*smoothstep(1.,.84,q.y),a=pow(1.-x,2.8)*y;gl_FragColor=vec4(c*a*.6*k,1.);}'});
const jet=(()=>{const g=new T.PlaneGeometry(.42,1);g.translate(0,.5,0);return g})();
/** 자루를 쥔 손이 원점. ax는 날이 뻗는 쪽 */
export function greatSword(l=0){const q=geo(Math.min(5,l)),b=hilt(),g=new T.Group,i=new T.Group,ax=V(-.1,.83,.55).normalize(),x=X1.clone().addScaledVector(ax,-X1.dot(ax)).normalize();
 i.quaternion.setFromRotationMatrix(new T.Matrix4().makeBasis(x,V().crossVectors(ax,x),ax));
 const add=(e,m,f)=>{const o=new T.Mesh(e,m);o.castShadow=true;f?.(o);i.add(o);return o};
 add(b.g,b.m);
 if(l>2)for(const k of[1,-1])for(const r of[0,Math.PI/2]){const f=new T.Mesh(jet,fire);f.position.set(0,k*.84,1.18);f.rotation.set(k<0?Math.PI:0,r,0,'XYZ');f.scale.setScalar(.7+.1*l);f.renderOrder=6;i.add(f)}   // 세 단계부터 머리 옆으로 뿜는 불
 i.scale.setScalar(SZ);const B=new T.Group,y=new T.Mesh(q.body,q.m??=beam(q)),g1=new T.Mesh(q.gl,gm),g2=new T.Mesh(q.gl,gm);g2.rotation.z=Math.PI/2;g2.scale.y=.5;y.renderOrder=6;g1.renderOrder=g2.renderOrder=7;B.add(y,g1,g2);i.add(B);g.add(i);
 return{g,ax,B,at:ax.clone().multiplyScalar((q.z0+q.L)*SZ),lo:ax.clone().multiplyScalar(q.z0*SZ)}}
