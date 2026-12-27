// ── 도트 그림 도구: 한 도트 = 화면 2px, 197×426 도트 · 망점 없음(소원 트리와 같은 결) ──
const W=197,H=426;
const bay=()=>.5;
const cl=(v,a=0,b=1)=>v<a?a:v>b?b:v;
const rng=s=>()=>{s=(Math.imul(s^s>>>15,1|s)+0x6D2B79F5)|0;return((s^s>>>14)>>>0)/4294967296};
const R=(g,x,y,w,h,c)=>{g.fillStyle=c;g.fillRect(x|0,y|0,w|0,h|0)};
const step=(ramp,v,x,y)=>ramp[cl(Math.floor(v*(ramp.length-1)+bay(x,y)),0,ramp.length-1)];
function disc(g,cx,cy,r,c){for(let y=-r;y<=r;y++){const w=Math.floor(Math.sqrt(r*r-y*y+r*.6));R(g,cx-w,cy+y,w*2+1,1,c)}}
function ball(g,cx,cy,r,ramp,tex,edge){
  for(let y=Math.max(0,cy-r-3);y<=Math.min(H-1,cy+r+3);y++)for(let x=Math.max(0,cx-r-3);x<=Math.min((g.W||W)-1,cx+r+3);x++){
    const nx=(x-cx)/r,ny=(y-cy)/r,d=nx*nx+ny*ny,lim=edge?edge(Math.atan2(ny,nx)):1;
    if(d>lim*lim)continue;
    const nz=Math.sqrt(Math.max(0,1-d)),l=cl(-nx*.5-ny*.55+nz*.62,-.2,1)*.82+.16;
    const rp=tex&&tex(nx,ny,nz,x,y)||ramp;R(g,x,y,1,1,step(rp,cl(l),x,y))}}
function sky(g,ramp,h=H,seed=7,n=90){
  for(let y=0;y<h;y++)for(let x=0;x<W;x++)R(g,x,y,1,1,step(ramp,y/h,x,y));
  const r=rng(seed);for(let i=0;i<n;i++){const x=r()*W,y=r()*h*.8,k=r();R(g,x,y,1,1,k>.8?'#fff6d8':k>.4?'#8fa3cf':'#4d6296')}}
const sc=new Map();
function spr(key,rows,pal,line='#14182b'){ // 테두리 1도트를 두른 스프라이트
  if(sc.has(key))return sc.get(key);
  const w=Math.max(...rows.map(r=>r.length)),h=rows.length,c=document.createElement('canvas');c.width=w+2;c.height=h+2;
  const g=c.getContext('2d'),on=(x,y)=>rows[y]&&rows[y][x]&&rows[y][x]!=='.';
  if(line)for(let y=-1;y<=h;y++)for(let x=-1;x<=w;x++)if(!on(x,y)&&(on(x-1,y)||on(x+1,y)||on(x,y-1)||on(x,y+1)))R(g,x+1,y+1,1,1,line);
  rows.forEach((r,y)=>[...r].forEach((k,x)=>{if(k!=='.')R(g,x+1,y+1,1,1,pal[k])}));sc.set(key,c);return c}
function put(g,s,x,y,flip,k=1){x|=0;y|=0;g.imageSmoothingEnabled=false;if(!flip)return g.drawImage(s,x,y,s.width*k,s.height*k);g.save();g.translate(x+s.width*k,y);g.scale(-1,1);g.drawImage(s,0,0,s.width*k,s.height*k);g.restore()}
function glow(g,x,y,r,c,a){r*=1.25;const q=g.createRadialGradient(x,y,0,x,y,r),h=v=>c+Math.round(cl(v)*255).toString(16).padStart(2,'0');q.addColorStop(0,h(a*1.6));q.addColorStop(1,h(0));g.fillStyle=q;g.fillRect(x-r|0,y-r|0,r*2+1|0,r*2+1|0)}
function twinkle(g,t,seed,n,h){const r=rng(seed);for(let i=0;i<n;i++){const x=r()*W|0,y=r()*h|0,p=(t*.7+r()*9)%4;if(p<.5){R(g,x,y-1,1,3,'#fff1bd');R(g,x-1,y,3,1,'#fff1bd')}else if(p<1)R(g,x,y,1,1,'#fff1bd')}}
function snow(g,t,n=40){const r=rng(99);for(let i=0;i<n;i++){const x=(r()*W+Math.sin(t+i)*4+W)%W,v=8+r()*12,y=(r()*H+t*v)%H;R(g,x,y,i%5?1:2,i%5?1:2,i%3?'#c9d6f0':'#8ea2cc')}}
function burst(g,x,y,p,cols=['#ffc857','#ffeaa7','#f58fa8','#8fd3ff']){if(p<=0||p>=1)return;for(let i=0;i<22;i++){const a=i/22*6.283,d=(i%2?26:38)*Math.sqrt(p);const q=Math.cos(a)*d,s=Math.sin(a)*d+p*p*10;if(p<.75||i%3)R(g,x+q,y+s,p<.5?2:1,p<.5?2:1,cols[i%4])}}

// ── 캐릭터·물건 ──
const BUN=['..WW..WW..','..WP..WP..','..WP..WP..','..WP..WP..','.WWWWWWWS.','WWWWWWWWWS','WWEWWWWEWS','WCWWNNWWCS','.WWWWWWWS.','..RRRRRR..','.WWWWWRSS.','.WWLLLRSS.','.WWLLLWSS.','.WW.WW.SS.'];
const BUN2=['..WW..WW..','..WP..WP..','.WP...WP..','.WWW..WP..','.WWWWWWWS.','WWWWWWWWWS','WWEWWWWEWS','WCWWNNWWCS','.WWWWWWWS.','..RRRRRR..','.WWWWWRSS.','.WWLLLRSS.','..WLLLWS..','..WW..SS..'];
const FUR=[{W:'#fff8ee',S:'#cdbfb6',P:'#f3a6b4',L:'#fffdf8'},{W:'#d9a071',S:'#a86f48',P:'#f0b6a0',L:'#f4d9bb'},{W:'#b7bccb',S:'#858ba1',P:'#eeb0be',L:'#e2e5ee'},{W:'#f4dfa8',S:'#caa869',P:'#f0b0a0',L:'#fff3d4'}];
const bun=(i,scarf='#d9473a',f=0)=>spr('b'+i+scarf+f,f?BUN2:BUN,{...FUR[i%4],E:'#2b2130',N:'#d4707e',C:'#f7b3b8',R:scarf});
const ENV=spr('env',['PPPPPPPPPP','PDPPPPPPDP','PPDPPPPDPP','PPPDRRDPPP','PPPPRRPPPP','PPPPPPPPPP','DDDDDDDDDD'],{P:'#f5ecd8',D:'#d3bf96',R:'#d9473a'});
const STAR=spr('star',['....Y....','....Y....','...YYY...','YYYYWYYYY','.YYWYYYO.','..YYYYO..','..YYYYO..','.YYO.YYO.','.YO...YO.'],{Y:'#ffc857',W:'#fff3c4',O:'#e0913a'},'#5b3a26');
