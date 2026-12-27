// 회원 캐릭터 512 그림 → 마을 도트(작은 30×38 · 큰 60×82)
let NOTE=[],CROWD=[],MYKEY='lettie_f1';const PPL=new Map();
const charUrl=k=>(/^gen_[\w-]+$/.test(k)?'ch/':'c/')+encodeURIComponent(/^[\w-]+$/.test(k||'')?k:'lettie_f1')+'.png';
function shrink(im,w,h){const mid=canvas(w*2,h*2),a=mid.getContext('2d',{willReadFrequently:true}),c=canvas(w,h),g=c.getContext('2d',{willReadFrequently:true}),k=im.width/512;
  a.imageSmoothingEnabled=g.imageSmoothingEnabled=true;a.imageSmoothingQuality=g.imageSmoothingQuality='high';const sw=456*w/h;a.drawImage(im,(256-sw/2)*k,30*k,sw*k,456*k,0,0,w*2,h*2);g.drawImage(mid,0,0,w,h);
  const d=g.getImageData(0,0,w,h);for(let i=3;i<d.data.length;i+=4){const v=d.data[i];if(v>110){if(v<255){const f=255/v;for(let q=1;q<4;q++)d.data[i-q]=d.data[i-q]}d.data[i]=255}else d.data[i]=0}g.putImageData(d,0,0);return c}
function sprite(k){let p=PPL.get(k);if(p)return p;p={};PPL.set(k,p);const im=new Image();im.onload=()=>{try{p.s=shrink(im,30,38);p.b=shrink(im,60,82)}catch{p.bad=1}};im.onerror=()=>{p.bad=1};im.src=charUrl(k);return p}
function face(i,big){const k=i===-1?MYKEY:typeof i==='string'?i:CROWD[i];if(k){const p=sprite(k),c=big?p.b:p.s;if(c)return[c,0];if(i===-1&&!p.bad)return[null,0]}
  const n=typeof i==='number'&&i>=0?i%8:[...String(k||'')].reduce((a,c)=>a+c.charCodeAt(0),0)%8,m=big?meB:meS;return m.complete&&m.width?[m,n*(big?60:30)]:[null,0]}
