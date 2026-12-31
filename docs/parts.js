// 붙이면 눈에 보이는 파츠와 정비소 모형
import * as T from 'three';
import {Kit,man} from './diorama.js';
const Z={ao:0};
/** 로봇의 뼈대에 단계에 맞는 파츠를 붙인다 */
export function fitParts(g,k,p={}){g.fit?.(p)}
/** 추가 무기의 발사 위치 */
export const extraTips=(g,k)=>{const l=g.lv?.wp||0;if(!l)return[];const L=k==='helix'?[-1,1].map(s=>[s*1.26,2.25,.75]):k==='atlas'?[-1,1].map(s=>[s*1.29,2.05,2]):[];return L.map(a=>g.G[1].localToWorld(new T.Vector3(...a)))};
/* 정비소: 로봇보다 훨씬 작은 사람들이 오가는 정비대 */
export function dock(){const k=new Kit,Y='#a07a26';k.c(4.9,5.2,.34,0,-.34,0,'#3b4144',{n:40,ao:0});k.c(4.5,4.5,.05,0,0,0,'#4a5053',{n:40,ao:0});for(let i=0;i<48;i++){const a=i/48*6.283;k.b(.42,.03,.09,Math.sin(a)*4.66,.02,Math.cos(a)*4.66,i%4?'#23282b':Y,{ry:a,ao:0})}for(let i=0;i<32;i++){const a=i/32*6.283;k.b(.2,.03,.06,Math.sin(a)*4.25,.05,Math.cos(a)*4.25,'#ffd9a0',{ry:a,m:'e',ao:0})}return k.mesh()}
