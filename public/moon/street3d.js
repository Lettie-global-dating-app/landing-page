// ── 등불 거리: 도트 한 칸마다 광선을 쏘아 집·지붕·돌길을 그리는 입체 거리 ──
const S3={F:190,HOR:196,CH:1.5,R:2.4,B:2.35,HW:1.95,P:4.2,LEN:3.5,E:2.1,M:.85};
let s3z=0,s3to=0,s3x=0,s3tx=0;
const TEX=24,rgbOf=(c,w,h)=>{const d=c.getContext('2d').getImageData(0,0,w,h).data,o=new Float32Array(w*h*4);for(let i=0;i<w*h;i++){const r=d[i*4],g=d[i*4+1],b=d[i*4+2];o[i*4]=r;o[i*4+1]=g;o[i*4+2]=b;o[i*4+3]=r>225&&g>140&&b<215&&r-b>38?1:0}return {d:o,w,h}};
let T3;function tex3(){if(T3)return T3;const w=84,h=47,mk=(c,k,f)=>rgbOf(bake(w,.9,g=>{wall(g,0,0,w,h,c,k);f(g)},.05),w,h);
  const walls=[mk('#e6cfa6','plaster',g=>{beam(g,0,0,3,h);beam(g,40,0,3,h);beam(g,w-3,0,3,h);beam(g,0,22,w,2);win(g,10,9,14,11,{sh:'#3f6fb0',cat:1});door(g,60,h,'#8a5030',28,16);wreath(g,60,30)}),
   mk('#8296be','brick',g=>{win(g,8,10,12,14,{sh:'#a9332a'});win(g,64,10,12,14,{sh:'#a9332a'});door(g,42,h,'#2a58a3',30,16)}),
   mk('#7a4f38','plank',g=>{R(g,6,14,72,24,'#33201c');for(let i=0;i<8;i++){R(g,9+i*9,27,7,9,LCOL[i%6][0]);R(g,10+i*9,28,4,5,LCOL[i%6][1]);R(g,10+i*9,17,5,5,LCOL[(i+3)%6][0])}R(g,5,24,74,2,'#b57e52');R(g,5,37,74,3,'#d6a273');lamp(42,24,34,'#ffb54d',.5)}),
   mk('#ead7b0','plaster',g=>{beam(g,0,0,3,h);beam(g,w-3,0,3,h);win(g,28,8,28,16);R(g,24,26,36,3,'#b57e52');door(g,72,h,'#5f3a28',26,12);R(g,7,28,12,15,'#d9473a');R(g,7,28,12,3,'#f4f8ff');R(g,10,34,6,1,'#5a1a1a')}),
   mk('#6b4a3c','plank',g=>{R(g,6,14,72,24,'#2a1c1c');for(let i=0;i<7;i++){disc(g,13+i*10,32,4,['#fff3dc','#ffc9d3','#cfe8b5','#ffe7a3'][i%4]);R(g,9+i*10,16,7,8,['#3e7ed6','#d9473a','#5fbe63','#ffc857'][i%4])}R(g,5,37,74,3,'#d6a273');lamp(42,26,34,'#ffb54d',.5)})];
  const roofs=['#b3382f','#35528c','#5f4a8a','#a9443a','#2f6b58'].map(c=>rgbOf(paint(w,40,g=>{const D=mix(c,'#0b1230',.45),A=mix(c,'#ffd9a0',.2);for(let j=0;j<40;j++)for(let i=0;i<w;i++){const r=j>>2,z=HS((i+r%2*3)/6|0,r+7),sn=j>33-9*N1(i/7,5)||j<3+3*N1(i/4,9)||N2(i/9,j/5,c.length+3)>.66;R(g,i,j,1,1,sn?(HS(i,j)<.25?'#c9d6ec':'#eef4ff'):j%4===3||(i+r%2*3)%6===0?D:z<.25?A:c)}}),w,40));
  return T3={walls,roofs,gable:mk('#7f91b8','brick',g=>win(g,34,12,14,13))}}
const hash3=(a,b)=>HS(a*1.7+3,b*5.3+1),LR=LCOL.map(([c])=>[1,3,5].map(i=>parseInt(c.slice(i,i+2),16)));
const lcol=(n,i)=>Math.floor(hash3(n*7+i,17)*6)%6,BAY=[0,8,2,10,12,4,14,6,3,11,1,9,15,7,13,5].map(v=>(v+.5)/16-.5);
let c3,i3;function world3(){const{F,HOR,CH,R:RW,B,HW,P,LEN,E,M}=S3,T=tex3();if(!c3){c3=canvas(W,H);i3=c3.getContext('2d').createImageData(W,H)}const o=i3.data,cz=s3z,cx=s3x,rows={};
  const row=n=>rows[n]||(rows[n]=[-2,-1,0,1,2].map(i=>LR[lcol(n,i)]));
  for(let py=0;py<H;py++){const dy=(HOR+LOW3-py)/F;for(let px=0;px<W;px++){const k=(py*W+px)*4,dx=(px-98+.01)/F,s=dx<0?-1:1;let z=1e9,r=0,g=0,b=0,em=0,wx=0,wy=0,kind=0;
    if(dy<0){z=CH/-dy;kind=1}
    const zb=(s*B-cx)/dx;if(zb>0&&zb<z+.001&&zb<30){const y=CH+dy*zb,off=s>0?P/2:0,q=(cz+zb-off)/P,sg=Math.floor(q),u=(q-sg)*P;if(u<LEN){if(y>=0&&y<HW){const t=T.walls[Math.floor(hash3(sg,s)*5)%5],i=(Math.floor((1-y/HW)*t.h)*t.w+Math.floor(u/LEN*t.w))*4;z=zb;kind=2;r=t.d[i];g=t.d[i+1];b=t.d[i+2];em=t.d[i+3];wy=y}}
      else{const z0=(sg+1)*P+off-cz,x=s*(cx+dx*z0),yy=CH+dy*z0;if(z0<z&&x<B+2.4&&yy>=0&&yy<HW+Math.min(x-E,2*1.45-(x-E))*M){const t=T.gable,i=(Math.floor(cl(1-yy/HW,0,.999)*t.h)*t.w+Math.floor(cl((x-B)/2.4,0,.999)*t.w))*4;z=z0;kind=3;const e=yy<HW;r=t.d[i]*.8;g=t.d[i+1]*.8;b=t.d[i+2]*.86;em=e?t.d[i+3]:0;wy=yy;if(!e){r=112;g=128;b=172}}}}
    const zr=(HW+(s*cx-E)*M-CH)/(dy-s*dx*M);if(zr>0&&zr<z&&zr<30){const x=s*(cx+dx*zr);if(x>E&&x<E+1.45){const off=s>0?P/2:0,q=(cz+zr-off)/P,sg=Math.floor(q),u=(q-sg)*P;if(u<LEN+.12){const t=T.roofs[Math.floor(hash3(sg,s+9)*5)%5],i=(Math.floor((1-(x-E)/1.45)*39.9)*t.w+Math.floor(cl(u/LEN,0,.999)*t.w))*4;z=zr;kind=4;r=t.d[i];g=t.d[i+1];b=t.d[i+2];em=0;wy=HW}}}
    if(!kind||z>30){o[k+3]=0;continue}
    const wz=cz+z;wx=cx+dx*z;const bay=BAY[(py&3)*4+(px&3)];
    if(kind===1){const m=Math.abs(wx)+.12*Math.sin(wz*1.3);if(m<1.3){const rr=Math.floor(wz*3.2),x2=wx*2.6+(rr&1)*.5,f=x2-Math.floor(x2),fz=wz*3.2-rr,h=hash3(Math.floor(x2),rr),ed=f<.1||fz<.16;r=ed?86:128+h*48;g=ed?102:142+h*46;b=ed?146:180+h*36;if(!ed&&fz>.8){r+=26;g+=26;b+=22}if(h>.9){r=226;g=234;b=248}}else{const n=N2(wx*3,wz*3,4);r=214+n*36;g=224+n*28;b=244;const ao=cl((B-Math.abs(wx))/.5,.55,1);r*=ao;g*=ao;b*=ao}}
    // 등불 줄이 바닥과 벽에 떨구는 색빛
    const rn=wz/RW,n0=Math.floor(rn),fr=rn-n0;let lr=0,lg=0,lb=0;for(let a=0;a<2;a++){const n=n0+a,dz=(fr-a)*RW;const wv=Math.exp(-dz*dz/(kind===1?.5:.9)),rw=row(n);if(kind===1){for(let i=-2;i<3;i++){const d=wx-i*.66,e=wv*Math.exp(-d*d/.13)*.75;if(e>.02){const c=rw[i+2];lr+=c[0]*e;lg+=c[1]*e;lb+=c[2]*e}}lr+=120*wv*.35;lg+=88*wv*.35;lb+=50*wv*.35}else{const c=rw[wx<0?0:4],e=wv*(kind===4?.42:.62)*(1-.25*Math.abs(wy-1.5));lr+=(c[0]*.5+128)*e;lg+=(c[1]*.5+92)*e;lb+=(c[2]*.5+52)*e}}
    const f=1-Math.exp(-((z/15)**2)),q=(v)=>{const w=v/255*9+bay*.9;return Math.max(0,Math.round(w))/9};
    let R0,G0,B0;if(em){R0=r;G0=g;B0=b}else{R0=r*(.30+q(lr)*.95);G0=g*(.37+q(lg)*.95);B0=b*(.62+q(lb)*.8)}
    o[k]=R0+(74-R0)*f;o[k+1]=G0+(98-G0)*f;o[k+2]=B0+(158-B0)*f;o[k+3]=z>24?Math.max(0,255*(30-z)/6):255}}
  c3.getContext('2d').putImageData(i3,0,0);return c3}
const LOW3=24,pj=(x,y,z)=>[98+(x-s3x)*S3.F/z,S3.HOR+(S3.CH-y)*S3.F/z];
// 한 줄에 다섯, 기둥마다 하나씩 더. 가까운 것부터 돌려준다
function lanterns3(){const l=[],n0=Math.ceil((s3z+1.9)/S3.R);for(let n=n0;n<n0+11;n++){const z=n*S3.R-s3z;for(let i=-3;i<4;i++){const side=Math.abs(i)===3,x=side?Math.sign(i)*1.5:i*.66,y=side?2.02:3.02+.42*(i/2)**2*.8+(hash3(n,i)-.5)*.12,[sx,sy]=pj(x,y,z);l.push({n,i,z,sx,sy,k:8/z,mine:n===1&&mineAt({i})>=0,id:Math.abs(n*7+i+3)})}}return l}
// 내 등불은 첫 줄 가운데부터. 「내 집에만 두기」는 거리에 걸리지 않는다
const mineAt=q=>{const k=[0,-1,1,-2,2].indexOf(q.i);if(k<0)return -1;const l=st.made?st.L.map((o,j)=>o.pub&&!(st.draft&&j===st.c)?j:-1).filter(j=>j>=0):[0];return l[k]??-1};
const who3=q=>q.mine||!NOTE.length?-1:q.id%NOTE.length;
const lz=new Map();
// 둥근 입체 등불: 위로 올려다본 각도(tl)만큼 대나무 살이 휘고, 안쪽 불빛이 아래로 갈수록 밝다
function ball(g,x,y,k,ci,lv,tl){const rx=4*k,ry=5*k,key=[Math.round(k*12),ci,Math.round(lv),Math.round(tl*4)].join();let c=lz.get(key);const m=Math.ceil(rx)+3,tp=Math.ceil(3*k)+2,hh=Math.ceil(ry*2+tp+6*k)+4;if(!c){c=canvas(m*2+1,hh);const q=c.getContext('2d');ball0(q,m,tp,k,ci,Math.round(lv),tl);if(lz.size>900)lz.clear();lz.set(key,c)}g.drawImage(c,Math.round(x)-m,Math.round(y)-tp)}
function ball0(g,x,y,k,ci,lv,tl){const[c,hot]=LCOL[ci],rx=4*k,ry=5*k,v=lv/5,off=!lv,cs=Math.cos(tl),sn=Math.sin(tl),nr=k>1.6?7:k>.9?5:3,ca=Math.max(1,1.5*k),cw=1.75*k;
  R(g,x,y-2.6*k,Math.max(1,k*.35),2.6*k,'#7a5a3e');
  for(let j=0;j<=ry*2;j++){const Y=(j-ry)/ry;for(let i=-Math.ceil(rx);i<=rx;i++){const X=i/rx,d=X*X+Y*Y*.9;if(d>1.02)continue;const Z=Math.sqrt(Math.max(0,1-d)),Yr=Y*cs+Z*sn,lat=(Yr+1)/2*nr,fl=lat-Math.floor(lat),rib=k>.55&&fl<(k>1.6?.13:.2),lon=0;
    let e=off?.2+.5*Z-.25*Y:.12+v*.3+Z*.62+(Y>0?.1:-.06)-Math.max(0,X)*.22;e=cl(e);let q=off?mix('#262c50','#596191',e):e<.45?mix(mix(c,'#4a1f3c',.55),c,e/.45):mix(c,hot,(e-.45)/.55);
    if(!off&&X*X+(Y-.18)**2<.09*v)q=mix(hot,'#ffffff',.6);if(rib)q=mix(q,'#5a2430',off?.35:.3);else if(k>1.6&&fl<.27)q=mix(q,'#ffffff',off?.08:.22);if(lon)q=mix(q,'#5a2430',.16);
    if(k>1.2&&(X+.5)**2/.022+(Y+.36)**2/.1<1)q=mix(q,'#ffffff',off?.18:.6);if(d>.86&&X>0)q=mix(q,'#2a1a3a',.28);R(g,x+i,y+j,1,1,q)}}
  // 위아래 뚜껑: 납작한 원통
  [[y-ca*.4,0],[y+ry*2-ca*.6,1]].forEach(([yy,b])=>{for(let i=-Math.round(cw);i<=cw;i++){const cur=Math.round(Math.sqrt(1-(i/(cw+.6))**2)*k*.55);R(g,x+i,yy+(b?cur:-cur*.4),1,ca,i<-cw*.4?'#e8b96c':i>cw*.5?'#6d4428':'#a87040');if(b&&!off&&k>1)R(g,x+i,yy+cur+ca-1,1,1,'#ffe9a8')}});
  const by=y+ry*2+ca+k*.4;R(g,x,by,Math.max(1,k*.5),3.4*k,off?'#565c82':c);if(k>1){R(g,x-k*.5,by+k*.6,k*1.5,k*.8,'#ffc857');R(g,x-k*.5,by+k*2.4,k*1.5,k*1.6,off?'#565c82':c);R(g,x-k*.5,by+k*2.4,Math.max(1,k*.4),k*1.6,off?'#6b72a0':hot)}}
// 거리의 이웃: 그리는 자리와 말하는 자리가 같다
function folk3(){const l=[];for(let n=Math.floor(s3z/3.6);n<Math.floor(s3z/3.6)+5;n++){const z=n*3.6+5.4-s3z;if(z<3||z>13||n<0)continue;l.push({z,p:1,n,x:(n%2?1:-1)*(.72+hash3(n,3)*.3)})}return l}
let said3=0,nextT=0,seen3=new Set(),B3={};function chat3(t,say){if(s3z===0&&s3to===0&&seen3.size>2)seen3=new Set();if(nextT>t+9)nextT=t;const l=folk3().filter(q=>q.z<9);const go=(q,r)=>{const id=(r?6:0)+((q.n*5+said3*3)%6);B3={n:q.n,r,t,e:['note','heart','dots'][(q.n+said3)%3]};said3++;nextT=t+1.8+Math.random()*1.9;say(id,q.z,q.x-s3x)};
  const c=l.find(q=>q.z<4.9&&!seen3.has(q.n));if(c&&t>nextT-1.4){seen3.add(c.n);go(c,said3%2);return}if(l.length&&t>nextT)go(l[Math.random()*l.length|0],Math.random()<.5)}
function talk3(g,x,y,k,e){const w=Math.round(11*k),h=Math.round(9*k),u=Math.max(1,Math.round(k));x=Math.round(x);y=Math.round(y);R(g,x-w/2-1,y-h,w+2,h,'#0a142c');R(g,x-w/2,y-h-1,w,h+2,'#0a142c');R(g,x-w/2,y-h,w,h,'#fffaf0');R(g,x-u,y,u*2,u,'#fffaf0');const m=y-h/2|0,P={heart:['X.X','XXX','.X.'],note:['.XX','.X.','XX.','XX.'],dots:['X.X.X']}[e],C={heart:'#d9473a',note:'#2a58a3',dots:'#4a4038'}[e];P.forEach((r,j)=>[...r].forEach((c,i)=>c==='X'&&R(g,x-(r.length*u>>1)+i*u,m-(P.length*u>>1)+j*u,u,u,C)))}
function streetS(g,t,st,d,fest){g.save();g.translate(-s3x*10,0);g.drawImage(farL(.3),-72,S3.HOR-238);g.restore();pool(g,98-s3x*6,S3.HOR-8,95,'#ffb56a',.3,.55);g.drawImage(world3(),0,-LOW3);
  const L=lanterns3(),step=Math.abs(s3to-s3z)>.03,al=z=>cl((z-2)/.45);
  // 언 돌길에 비친 불빛
  L.forEach(q=>{if(q.z>15||Math.abs(q.i)>2)return;const[x,y]=pj((q.sx-98)*q.z/S3.F+s3x,-(S3.CH-(q.sy-S3.HOR)*q.z/S3.F)*.42,q.z);if(y>S3.HOR+4){g.globalAlpha=al(q.z);pool(g,x,y,Math.max(3,q.k*4),LCOL[lcol(q.n,q.i)][0],.26,3)}g.globalAlpha=1});
  const ppl=fest?[]:folk3(),gap=1.35;if(fest)for(let n=Math.floor(s3z/gap);n<Math.floor(s3z/gap)+(fest?9:5);n++){const z=n*gap+(fest?3.4:5.4)-s3z;if(z<3||z>13||n<0)continue;const sd=n%2?1:-1;ppl.push({z,p:1,n,x:sd*(.72+hash3(n,3)*.3)})}
  [...L.map(q=>({z:q.z,q})),...ppl].sort((a,b)=>b.z-a.z).forEach(({z,q,p,n,x})=>{if(p){const[sx,sy]=pj(x,0,z),h=Math.round(192/z),w=Math.round(h*60/82),b=Math.abs(Math.sin(t*(fest?5:3)+n))*(fest?20/z:1.6);g.globalAlpha=cl((z-3)/.6);shadow(g,sx,sy,Math.round(26/z)+2);{const[m,o]=face((n*3+1)%8,1);if(m){g.imageSmoothingEnabled=false;g.drawImage(m,o,0,60,82,Math.round(sx-w/2),Math.round(sy-h-b),w,h)}}pr(g,{f:['brown','cream','gray','pink'][n%4],c:['#3b8f44','#3e7ed6','#cfa86c','#8a5f9e'][n%4],scarf:'#ffc857',s:Math.round(33/z)/10,arm:Math.sin(t*2+n)>0?'wave':'down'},sx+w*.62*(x>0?-1:1),sy-1-(fest?b*.8:0));if(!fest&&B3.n===n&&t-B3.t<1.5&&t>=B3.t){const rx=B3.r?sx+w*.62*(x>0?-1:1):sx;talk3(g,rx,sy-(B3.r?h*.72:h)-5-Math.abs(Math.sin(t*8)),Math.max(.8,Math.min(1.7,5.5/z)),B3.e)}g.globalAlpha=1;return}
    const c=lcol(q.n,q.i),a=al(z);g.globalAlpha=a;
    if(q.i===-3){[-1,1].forEach(s=>{const[x0,y0]=pj(s*1.72,0,z),[,y1]=pj(0,3.5,z),w=Math.max(1,Math.round(15/z));R(g,x0-w/2,y1,w,y0-y1,'#4a2f28');R(g,x0-w/2+(s<0?w-Math.ceil(w/3):0),y1,Math.ceil(w/3),y0-y1,'#b07a4c');R(g,x0-w,y1-w*.6,w*2,Math.max(1,w*.7),'#f4f8ff');const[x2,y2]=pj(s*1.46,2.32,z);R(g,Math.min(x0,x2),y2,Math.abs(x2-x0),Math.max(1,w*.5),'#8a5a3a');R(g,x0-w,y0-w*.5,w*2,w*.8,'#eef4ff')});
      const[xa,ya]=pj(-1.72,3.5,z),[xb]=pj(1.72,3.5,z),sg=.5*S3.F/z;for(let X=xa;X<=xb;X++){const u=(X-xa)/(xb-xa);R(g,X,ya+sg*4*u*(1-u),1,Math.max(1,Math.round(2.4/z)),'#6d5148')}}
    const sw=Math.sin(t*1.1+q.id)*q.k*.5,lv=q.mine?(st.made?cl(1+st.L[mineAt(q)].kept*.45,1,5):0):3+q.id%3;
    if(Math.abs(q.i)<3){const u=(q.sx-pj(-1.72,0,z)[0])/(3.44*S3.F/z),wy=pj(0,3.5,z)[1]+.5*S3.F/z*4*u*(1-u);R(g,q.sx,wy,Math.max(1,q.k*.3),q.sy-wy,'#6d5148')}
    if(lv)pool(g,q.sx+sw,q.sy+5*q.k,q.k*(q.mine?15:12),LCOL[q.mine?4:c][0],(.34+.05*Math.sin(t*2+q.id))*a,1);ball(g,q.sx+sw,q.sy,q.k,q.mine?4:c,lv,cl(Math.atan2(q.sy<S3.HOR?S3.HOR-q.sy:0,S3.F)*.7,.1,.36));
    if(q.mine&&st.made)put2(g,q.sx+sw-4,q.sy-q.k*5-6+Math.round(Math.sin(t*4)));g.globalAlpha=1});
  // 앞뒤로 흩날리는 눈
  for(let i=0;i<46;i++){const z=1.4+((HS(i,51)*12-s3z*1.0)%12+12)%12,x=(HS(i,52)-.5)*5,y=((HS(i,53)*4-t*.35*(.6+HS(i,54)))%4+4)%4,[sx,sy]=pj(x+Math.sin(t*.6+i)*.12,y,z),r=z<2.4?3:z<4.5?2:1;g.globalAlpha=cl(1.1-z/13)*(z<2.4?.55:.85);R(g,sx,sy,r,r,'#f0f5ff')}g.globalAlpha=1;
  if(fest)return;const b=step?Math.abs(Math.sin(t*9))*5|0:0,b2=step?Math.abs(Math.sin(t*9+1.2))*6|0:0,h=Math.sin(t*2.4)>0;shadow(g,70,322,16);me(g,70,323-b,1,1);shadow(g,124,324,15);pr(g,{f:st.f,c:'#d9473a',scarf:'#ffc857',s:1.5,arm:h?'wave':'down',eye:h?'happy':'open'},124,325-b2)}
