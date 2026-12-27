const mm=new Map(),mix=(a,b,k)=>{const q=a+b+(k*64|0);let v=mm.get(q);if(!v)mm.set(q,v=mix0(a,b,k));return v};
const mix0=(a,b,k)=>{const p=c=>[1,3,5].map(i=>parseInt(c.slice(i,i+2),16)),x=p(a),y=p(b);return'#'+x.map((v,i)=>Math.round(v+(y[i]-v)*k).toString(16).padStart(2,'0')).join('')};
const mixR=(a,b,k)=>a.map((c,i)=>mix(c,b[i],k));
const canvas=(w,h)=>{const c=document.createElement('canvas');c.width=w;c.height=h;return c};
// 바탕은 색 배열에 바로 찍어 한 번에 올린다(휴대폰에서 fillRect 수십만 번은 느리다)
const hx=new Map(),h32=c=>{let v=hx.get(c);if(v===undefined){const q=c.length<6?[...c.slice(1,4)].map(x=>x+x).join(''):c.slice(1,7),n=parseInt(q,16);v=(255<<24|(n&255)<<16|(n>>8&255)<<8|n>>16)>>>0;hx.set(c,v)}return v};
function paint(w,h,f){const c=canvas(w,h),im=new ImageData(w,h),u=new Uint32Array(im.data.buffer);f({W:w,fillStyle:'#000',fillRect(x,y,a,b){const v=h32(this.fillStyle),x1=Math.min(w,x+a),y1=Math.min(h,y+b);for(let j=Math.max(0,y);j<y1;j++)for(let i=Math.max(0,x);i<x1;i++)u[j*w+i]=v}});c.getContext('2d').putImageData(im,0,0);return c}
const P0=2*Math.PI;
// ── 토끼: 타원으로 만들어 크기마다 새 도트로 찍는다 ──
const FC={white:['#fffaf2','#e4d6d0','#c9b5b8'],brown:['#dba678','#c0855a','#995f3f'],gray:['#c3c8d8','#9ea5bd','#777f9c'],cream:['#fae9bd','#e6c98c','#bf9a60'],pink:['#ffdfe0','#f2b6c0','#cf8a9c']};
const rc=new Map();
function rabbit(o){const s=o.s||1,key=JSON.stringify(o);if(rc.has(key))return rc.get(key);
  const w=Math.ceil(34*s),h=Math.ceil(44*s),a=Array.from({length:h},()=>Array(w).fill(0)),F=FC[o.f||'white'],C=o.c||'#d9473a',C2=mix(C,'#1b1630',.3);
  const set=(x,y,c)=>{x=Math.round(x);y=Math.round(y);if(a[y]&&x>=0&&x<w)a[y][x]=c};
  const el=(cx,cy,rx,ry,c,sh)=>{for(let y=Math.floor((cy-ry)*s);y<=(cy+ry)*s;y++)for(let x=Math.floor((cx-rx)*s);x<=(cx+rx)*s;x++){const u=(x+.5-cx*s)/(rx*s),v=(y+.5-cy*s)/(ry*s);if(u*u+v*v<=1)set(x,y,sh&&u*.8+v*.55>.62?sh:c)}};
  const bx=(x,y,W,H,c)=>{for(let j=Math.round(y*s);j<Math.round((y+H)*s);j++)for(let i=Math.round(x*s);i<Math.round((x+W)*s);i++)set(i,j,c)};
  const back=o.back,bend=o.ear==='bend',by=o.squat?1.5:0;
  // 귀
  el(12,9+by,3.3,8.6,F[0],F[1]);if(!back)el(12,9.6+by,1.5,6,'#f4a9b8');
  if(bend){el(22,12+by,3.2,5.4,F[0],F[1]);el(25,8.5+by,4.6,2.9,F[1],F[2])}else{el(22,9+by,3.3,8.6,F[0],F[1]);if(!back)el(22,9.6+by,1.5,6,'#f4a9b8')}
  // 발·꼬리·몸
  el(12.4,41,4.2,2.3,F[0],F[1]);el(21.6,41,4.2,2.3,F[0],F[1]);if(back)el(17,35,3,2.8,'#fff');
  el(17,33.5+by,8,8,o.cloth===0?F[0]:C,o.cloth===0?F[1]:C2);
  if(back)el(17,36,2.8,2.6,'#fffdf6',F[1]);else{if(o.apron){el(17,35+by,5.4,5.6,'#fff6e2','#e7d5b4');bx(15.4,34+by,3.2,2,C)}else{bx(16.4,30+by,1.2,1.2,'#ffc857');bx(16.4,33.4+by,1.2,1.2,'#ffc857')}}
  // 팔
  const arm=(x,y,rx,ry)=>{el(x,y+by,rx,ry,o.cloth===0?F[0]:C,o.cloth===0?F[1]:C2)},hand=(x,y)=>el(x,y+by,2.1,2,F[0],F[1]);
  const pa=o.arm||'down';
  if(pa==='down'){arm(9.2,33,2.5,4.4);hand(8.8,37);arm(24.8,33,2.5,4.4);hand(25.2,37)}
  if(pa==='up'){arm(7.6,27.5,2.4,4.6);hand(6.2,22.6);arm(26.4,27.5,2.4,4.6);hand(27.8,22.6)}
  if(pa==='wave'){arm(9.2,33,2.5,4.4);hand(8.8,37);arm(26.4,27.5,2.4,4.6);hand(28.2,22.4)}
  if(pa==='hold'){arm(10,32.6,2.8,3.4);hand(13,34.4);arm(24,32.6,2.8,3.4);hand(21,34.4)}
  // 머리
  el(17,22+by,10.6,8.4,F[0]);for(let y=(14+by)*s|0;y<(31+by)*s;y++)for(let x=20*s|0;x<28*s;x++){const u=(x+.5-17*s)/(10.6*s),v=(y+.5-(22+by)*s)/(8.4*s);if(u*u+v*v<=1&&(u+.35)**2+(v+.25)**2>1.32)set(x,y,F[1])}
  if(!back){const e=o.eye||'open',ex=o.look||0;
    if(e==='open'){[[12.4],[21.6]].forEach(([x])=>{el(x+ex,21.6+by,1.7,2.3,'#2b2130');bx(x-.9+ex,19.9+by,1.2,1.3,'#fff')})}
    if(e==='happy'){[[12.4],[21.6]].forEach(([x])=>{bx(x-2,21.4+by,1.1,1.1,'#2b2130');bx(x-1,20.4+by,2,1.1,'#2b2130');bx(x+.9,21.4+by,1.1,1.1,'#2b2130')})}
    if(e==='sleep'){[[12.4],[21.6]].forEach(([x])=>{bx(x-2,21.4+by,1.1,1,'#2b2130');bx(x-1,22.3+by,2,1,'#2b2130');bx(x+.9,21.4+by,1.1,1,'#2b2130')})}
    el(9.4,25+by,1.9,1.2,'#f8b3b8');el(24.6,25+by,1.9,1.2,'#f8b3b8');
    bx(16.1,23.4+by,1.9,1.2,'#d8687e');if(e==='happy'){el(17,26.6+by,1.7,1.6,'#8c3344');bx(16.2,27+by,1.6,1,'#f08a98')}else{bx(15,25.3+by,1.1,1,'#8a5a62');bx(16,26.2+by,2.1,1,'#8a5a62');bx(18,25.3+by,1.1,1,'#8a5a62')}}
  // 모자·소품
  if(o.hat==='post'){el(17,14.6+by,8,3.6,'#d9473a','#a9332a');bx(8.4,16+by,17.2,1.8,'#7c2430');bx(15.8,12.6+by,2.6,2.4,'#ffc857')}
  if(o.hat==='band'){bx(7.4,16.4+by,19.2,2,'#d9473a');bx(5.4,17+by,2.6,3.4,'#d9473a');el(17,17.4+by,1.4,1.4,'#fff')}
  if(o.hat==='night'){el(16,13.6+by,7.4,3.4,'#3e7ed6','#2a58a3');bx(8.6,15+by,15,1.8,'#fff');el(25,13+by,2,2,'#fff')}
  if(o.hat==='hard'){el(17,14.4+by,7.6,4.2,'#ffc857','#d9962f');bx(8,16.4+by,18,1.4,'#d9962f')}
  if(o.hat==='party'){for(let j=0;j<9;j++)bx(17-j*.5,6+j+by,j+.6,1.1,j%3?'#8551a8':'#ffc857');el(17,5.6+by,1.5,1.5,'#fff3c4')}
  if(o.hat==='glass'){[[12.4],[21.6]].forEach(([x])=>{for(let q=0;q<24;q++){const t=q/24*P0;set((x+Math.cos(t)*3.4)*s,(21.8+by+Math.sin(t)*3.3)*s,'#8a5a2c')}});bx(15.6,21+by,2.6,.9,'#8a5a2c')}
  if(o.scarf){bx(9.4,28.6+by,15.2,2.4,o.scarf);bx(20,30.4+by,3,5,mix(o.scarf,'#1b1630',.2))}
  if(o.bag){for(let q=0;q<12;q++)bx(10+q,28.5+q*.7+by,1.4,1.2,'#7a4a2c');bx(20,35+by,8,6,'#a8683c');bx(20,35+by,8,2,'#c98a55');bx(23.4,36.6+by,1.6,1.4,'#ffc857')}
  const c=canvas(w+2,h+2),g=c.getContext('2d');for(let y=-1;y<=h;y++)for(let x=-1;x<=w;x++){const v=a[y]&&a[y][x];if(v)R(g,x+1,y+1,1,1,v);else if((a[y]&&(a[y][x-1]||a[y][x+1]))||(a[y-1]&&a[y-1][x])||(a[y+1]&&a[y+1][x]))R(g,x+1,y+1,1,1,'#1b2442')}
  c.foot=Math.round(43.3*s)+1;rc.set(key,c);return c}
// 발 가운데를 (x,y) 에 놓는다
function pr(g,o,x,y,flip){const c=rabbit(o);put(g,c,x-c.width/2,y-c.foot,flip);return c}
function shadow(g,x,y,w,a=.28){g.globalAlpha=a;for(let j=-2;j<=2;j++){const q=w*Math.sqrt(1-(j/2.6)**2);R(g,x-q,y+j,q*2,1,'#0a1026')}g.globalAlpha=1}
function me(g,x,y,big,flip,i=SELF){const[m,o]=face(i,big),w=big?60:30,h=big?82:38;if(!m)return;x=Math.round(x);y=Math.round(y);g.save();g.imageSmoothingEnabled=false;g.translate(x,y-h);if(flip)g.scale(-1,1);g.drawImage(m,o,0,w,h,-w/2,0,w,h);g.restore()}
function bubble(g,x,y,k){R(g,x-8,y-13,17,12,'#1b2442');R(g,x-7,y-14,15,14,'#1b2442');R(g,x-7,y-13,15,12,'#fffaf0');R(g,x-1,y,3,2,'#1b2442');R(g,x,y-1,1,2,'#fffaf0');
  if(k==='heart'){R(g,x-3,y-10,3,3,'#d9473a');R(g,x+1,y-10,3,3,'#d9473a');R(g,x-3,y-8,7,2,'#d9473a');R(g,x-2,y-6,5,1,'#d9473a');R(g,x-1,y-5,3,1,'#d9473a')}
  if(k==='z'){R(g,x-3,y-10,6,1,'#3e7ed6');R(g,x+1,y-9,1,1,'#3e7ed6');R(g,x-1,y-8,2,1,'#3e7ed6');R(g,x-3,y-7,2,1,'#3e7ed6');R(g,x-3,y-6,6,1,'#3e7ed6')}
  if(k==='mail'){R(g,x-5,y-10,11,7,'#d3bf96');R(g,x-4,y-9,9,5,'#f5ecd8');R(g,x-1,y-8,3,2,'#d9473a')}
  if(k==='moon'){disc(g,x,y-7,4,'#ffc857');disc(g,x+2,y-8,3,'#fffaf0')}}
// ── 등불: lv 0~5 로 밝아진다 ──
const LCOL=[['#ff9a62','#ffe0a0'],['#ff7d8a','#ffd2c4'],['#7fc4ff','#e2f5ff'],['#b993f2','#efe0ff'],['#ffc857','#fff3c4'],['#8fd97e','#eaffd6']];
const lc=new Map();
function lan(g,x,y,k,ci,lv,t=0,shape=0,mine){lv=Math.round(lv);const f=lv?(Math.sin(t*3+x)>0?1:0):0,q=[k.toFixed(2),ci%6,lv,shape,f].join();let c=lc.get(q);const m=Math.ceil(20*k)+4;if(!c){c=canvas(m*2,Math.ceil(42*k)+8);lan0(c.getContext('2d'),m,Math.ceil(14*k)+3,k,ci,lv,f?.5:-.5,shape);lc.set(q,c)}g.drawImage(c,Math.round(x)-m,Math.round(y)-Math.ceil(14*k)-3);if(mine)put(g,STAR,x-5,y-2*k-10+Math.round(Math.sin(t*4)))}
function lan0(g,x,y,k,ci,lv,t=0,shape=0,mine){x=Math.round(x);y=Math.round(y);if(shape!==1){if(lv)glow(g,x,y+5*k|0,Math.round(4*k*(1.8+lv/5*1.7)),LCOL[ci%6][0],.10+lv/5*.16+t*.08);ball0(g,x,y,k,ci%6,lv,.3);return}const[c,hot]=LCOL[ci%6],rx=4*k,ry=(shape===1?4:5)*k,v=lv/5,fl=t*.08;
  if(lv)glow(g,x,y+ry|0,Math.round(rx*(1.8+v*1.7)),c,.10+v*.16+fl);
  R(g,x,y-2*k,1,2*k,'#7a5a3e');R(g,x-1.6*k,y-1,3.4*k,Math.max(1,k),'#8a5a34');
  const off=lv?0:1;for(let j=0;j<=ry*2;j++){const u=(j-ry)/ry,w=Math.sqrt(Math.max(0,1-u*u*(shape===2?.35:.86)))*rx;for(let i=-Math.round(w);i<=Math.round(w);i++){const d=Math.hypot(i/rx,u),e=cl(v*.85+.25-d*.55+fl),rib=Math.round(i/(rx/2.2))!==i/(rx/2.2)?0:1;let q=off?mix('#4a5078','#2f3558',cl(d)):mix(mix(c,'#3a2440',.35-v*.25),hot,cl(e));if(j%Math.max(3,Math.round(2.6*k))===0)q=mix(q,'#5a2f2a',.22);R(g,x+i,y+j,1,1,q)}}
  if(shape===1&&lv){R(g,x-2*k,y-k-1,k,2*k,c);R(g,x+k,y-k-1,k,2*k,c)}
  R(g,x-1.6*k,y+ry*2+1,3.4*k,Math.max(1,k),'#8a5a34');R(g,x,y+ry*2+1+k,1,3*k,off?'#565c82':c);
  if(mine){put(g,STAR,x-5,y-2*k-10+Math.round(Math.sin(t*4)))}}
const cat=(x0,y0,x1,y1,s,q)=>[x0+(x1-x0)*q,y0+(y1-y0)*q+s*4*q*(1-q)];
function wire(g,x0,y0,x1,y1,s){const n=Math.abs(x1-x0);for(let i=0;i<=n;i++){const[x,y]=cat(x0,y0,x1,y1,s,i/n);R(g,x,y,1,1,'#6d5a52')}}

function mortar(g,x,y,k){const w=11*k,h=15*k;for(let j=0;j<h;j++){const v=j/h,q=w*(1-.32*Math.sin(v*3.1)*(v>.25?1:.4)+(v>.85?.1:0));for(let i=-q;i<=q;i++)R(g,x+i,y-h+j,1,1,step(['#5a3426','#8a5638','#b57848','#dca46c'],cl(.85-(i/q+1)*.38+(Math.sin(i*1.1+j*.12)>.7?-.18:0)),x+i|0,j))}
  for(let j=-2*k;j<=2*k;j++){const q=Math.sqrt(1-(j/(2.2*k))**2)*w;R(g,x-q,y-h+j,q*2,1,'#e8b880')}for(let j=-1.2*k;j<=1.4*k;j++){const q=Math.sqrt(1-(j/(1.6*k))**2)*w*.8;if(q>0)R(g,x-q,y-h+j,q*2,1,'#6b4130')}}
function dough(g,x,y,k,hot){for(let j=-3*k;j<=k;j++){const q=Math.sqrt(Math.max(0,1-((j+k)/(2.3*k))**2))*7*k;R(g,x-q,y+j,q*2,1,j<-k*1.4?'#fffef4':hot?'#ffe9a8':'#fdf0d2')}}
function mallet(g,x,y,k,d){R(g,x-k,y-22*k,2*k,20*k,'#c98d58');R(g,x,y-22*k,k,20*k,'#9a6240');for(let j=0;j<7*k;j++)for(let i=-5*k;i<5*k;i++)R(g,x+i,y-7*k+j,1,1,i<-3*k||i>=3*k?'#ffc857':step(['#8a5638','#b57848','#e2ac74'],cl(.9-j/(7*k)*.8),x+i,j))}

function stampArt(g){R(g,0,0,64,80,'#f5ecd8');for(let i=0;i<8;i++){[[i*8+3,0],[i*8+3,78]].forEach(([x,y])=>g.clearRect(x,y,3,2))}for(let i=0;i<10;i++){[[0,i*8+3],[62,i*8+3]].forEach(([x,y])=>g.clearRect(x,y,2,3))}
  g.save();g.beginPath();g.rect(5,5,54,70);g.clip();for(let y=5;y<75;y++)for(let x=5;x<59;x++)R(g,x,y,1,1,step(['#0f1d40','#1f3568','#46589c'],(y-5)/70,x,y));disc(g,32,34,23,'#46589c');disc(g,32,34,21,'#fff0bd');[[24,28,4],[42,38,5],[34,20,3],[26,44,3]].forEach(([x,y,r])=>disc(g,x,y,r,'#eed69a'));for(let y=62;y<75;y++)R(g,5,y,54,1,y<64?'#fffbe6':'#e6d5c2');mortar(g,32,70,.8);pr(g,{f:'white',c:'#d9473a',arm:'up',eye:'happy',s:.62},17,71);pr(g,{f:'gray',c:'#3e7ed6',arm:'hold',eye:'happy',s:.62},47,71,1);g.restore()}
