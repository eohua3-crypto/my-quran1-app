/* مشاهد المعاني الحيّة: كل مشهد يُرسم لحظةً بلحظة على اللوحة (لا صور ثابتة).
   التوقيع: f(g,R,t,L) — R منطقة الرسم، t الثواني منذ البدء، L تسميات الكلمة إن وُجدت */
'use strict';
const SCN=(()=>{
const TAU=Math.PI*2,cl=(x,a=0,b=1)=>x<a?a:x>b?b:x;
const eo=x=>1-Math.pow(1-cl(x),3), eio=x=>{x=cl(x);return x<.5?4*x*x*x:1-Math.pow(-2*x+2,3)/2};
const P=(t,a,d)=>eo((t-a)/d), Q=(t,a,d)=>eio((t-a)/d);
const rg=(c,a)=>`rgba(${c[0]},${c[1]},${c[2]},${a<0?0:a})`;
const mix=(a,b,k)=>[0,1,2].map(i=>Math.round(a[i]+(b[i]-a[i])*k));
const WH=[240,236,250],GO=[255,196,110],PK=[255,84,130],BL=[92,150,255],EM=[255,112,48],TE=[150,214,232],RD=[255,72,52],GR=[140,232,170];
const hs=n=>{const s=Math.sin(n*127.1+311.7)*43758.5453;return s-Math.floor(s)};
const n1=x=>{const i=Math.floor(x),f=x-i,u=f*f*(3-2*f);return hs(i)*(1-u)+hs(i+1)*u};
const fb=x=>n1(x)*.55+n1(x*2.1+9)*.3+n1(x*4.3+31)*.15;
const sprites={};
function spr(c){const k=c.join();if(sprites[k])return sprites[k];const s=document.createElement('canvas');s.width=s.height=128;const x=s.getContext('2d');
  const r=x.createRadialGradient(64,64,0,64,64,64);r.addColorStop(0,'rgba(255,255,255,1)');r.addColorStop(.1,rg(mix(c,[255,255,255],.75),.95));r.addColorStop(.24,rg(c,.62));r.addColorStop(.5,rg(c,.17));r.addColorStop(1,rg(c,0));x.fillStyle=r;x.fillRect(0,0,128,128);return sprites[k]=s;}
function orb(g,x,y,r,c,a=1){if(a<=0||r<=0)return;const o=g.globalAlpha,m=g.globalCompositeOperation;g.globalAlpha=o*cl(a);g.globalCompositeOperation='lighter';g.drawImage(spr(c),x-r,y-r,2*r,2*r);g.globalAlpha=o;g.globalCompositeOperation=m;}
function haze(g,x,y,r,c,a=1){if(a<=0||r<=0)return;const k='h'+c.join();let s=sprites[k];if(!s){s=sprites[k]=document.createElement('canvas');s.width=s.height=128;const q=s.getContext('2d'),l=q.createRadialGradient(64,64,0,64,64,64);l.addColorStop(0,rg(c,.6));l.addColorStop(.4,rg(c,.3));l.addColorStop(1,rg(c,0));q.fillStyle=l;q.fillRect(0,0,128,128);}const o=g.globalAlpha,m=g.globalCompositeOperation;g.globalAlpha=o*cl(a);g.globalCompositeOperation='lighter';g.drawImage(s,x-r,y-r,2*r,2*r);g.globalAlpha=o;g.globalCompositeOperation=m;}
function dot(g,x,y,r,c,a=1){g.fillStyle=rg(c,a);g.beginPath();g.arc(x,y,r,0,TAU);g.fill();}
function ln(g,x1,y1,x2,y2,c,a=1,w=1.2){if(a<=0)return;g.strokeStyle=rg(c,a);g.lineWidth=w;g.beginPath();g.moveTo(x1,y1);g.lineTo(x2,y2);g.stroke();}
function gl(g,path,c,a,w=1.6){if(a<=0)return;g.strokeStyle=rg(c,a*.16);g.lineWidth=w*6;g.beginPath();path();g.stroke();g.strokeStyle=rg(c,a);g.lineWidth=w;g.beginPath();path();g.stroke();}
function tx(g,s,x,y,sz,c,a=1,al='center',f='"Amiri Quran","Amiri",serif'){if(!s||a<=0)return;g.font=`${sz}px ${f}`;g.textAlign=al;g.textBaseline='middle';g.direction='rtl';g.fillStyle=rg(c,a);g.fillText(s,x,y);}
function lb(g,R,s,x,y,a=1,al='center',c=WH){if(!s||a<=0)return;tx(g,s,x,y,R.fs,c,a,al,'"Readex Pro","Amiri",sans-serif');}
function gtx(g,s,x,y,sz,c,a,al){if(a<=0||!s)return;g.save();g.shadowColor=rg(c,a*.9);g.shadowBlur=sz*.35;tx(g,s,x,y,sz,mix(c,[255,255,255],.75),a,al);g.restore();}
/* تلال خطّية متراكبة */
function ridges(g,R,o){const N=o.n,st=R.w/90;for(let j=0;j<N;j++){const v=j/(N-1),a=o.a(v,j);if(a<=0)continue;const y0=R.y+R.h*(o.y0+(o.y1-o.y0)*v);
  g.beginPath();for(let x=0;x<=R.w+st;x+=st){const u=x/R.w,y=y0-R.h*o.f(u,v,j);x?g.lineTo(R.x+x,y):g.moveTo(R.x+x,y);}
  g.lineWidth=1.35;g.strokeStyle=o.s(v);g.save();if(o.fill){g.lineTo(R.x+R.w+4,y0+R.h*.1);g.lineTo(R.x-4,y0+R.h*.1);g.closePath();g.fillStyle=o.fill;g.globalAlpha*=a;g.fill();
    g.beginPath();for(let x=0;x<=R.w+st;x+=st){const u=x/R.w,y=y0-R.h*o.f(u,v,j);x?g.lineTo(R.x+x,y):g.moveTo(R.x+x,y);}}
  else g.globalAlpha*=a;g.stroke();g.restore();}}
const gs=(u,m,s)=>Math.exp(-((u-m)*(u-m))/(2*s*s));
const hg=(g,R,st)=>{const l=g.createLinearGradient(R.x,0,R.x+R.w,0);st.forEach(([p,c,a])=>l.addColorStop(p,rg(c,a)));return l;};
const S={};
const D=(k,c,f,fx=.5)=>{S[k]={c,f,fx}};

/* ٱلْحَمْدُ — نوران يلتقيان فيرتفع بينهما الحمد */
D('hamd',[[8,6,26],[34,22,62]],(g,R,t,L)=>{const X=v=>R.x+v*R.w,Y=v=>R.y+v*R.h,a=P(t,.2,1.4),b=P(t,1.1,1.4),c=Q(t,2.4,2);
  const s=hg(g,R,[[0,PK,.05],[.2,BL,.95],[.38,BL,.7],[.5,WH,.95],[.62,PK,.7],[.8,PK,.95],[1,PK,.05]]);
  ridges(g,R,{n:30,y0:.44,y1:.98,fill:'rgba(20,13,42,.93)',a:(v)=>cl((t*1.1-.3-v*1.5)*1.6)*(1-v*.72),s:()=>s,
    f:(u,v)=>{const k=1-v*.75;return k*(.15*b*gs(u,.22,.085)+.15*a*gs(u,.78,.085)+c*(.33*gs(u,.5,.085)*(1+.17*(fb(u*46+v*7)-.5))+.012*Math.sin(u*40+t*1.6+v*9))+.006*Math.sin(u*18+t*1.2+v*5))}});
  const r=R.u*9*(1+.05*Math.sin(t*2.2));orb(g,X(.78),Y(.17)-2*Math.sin(t),r*a,PK,a);orb(g,X(.22),Y(.17)+2*Math.sin(t*1.1),r*.92*b,BL,b);
  if(L){lb(g,R,L[0],X(.78),Y(.17)-R.u*7,P(t,1,.8));lb(g,R,L[1],X(.22),Y(.17)-R.u*7,P(t,1.9,.8));const q=P(t,4,.8);ln(g,X(.47),Y(.075),X(.53),Y(.075),WH,q);lb(g,R,L[2],X(.5),Y(.03),q,'center',GO);}});

/* لِلَّهِ — كل حمد يعود إليه */
D('lillah',[[10,4,6],[58,17,16]],(g,R,t)=>{const X=v=>R.x+v*R.w,Y=v=>R.y+v*R.h,cx=X(.2),cy=Y(.42),r0=Math.min(R.w*.25,R.h*.42);
  const p=P(t,1.5,2.2);
  g.lineCap='round';for(let i=0;i<760;i++){const h=hs(i+.5),h2=hs(i*3.7+2),A=(i/760)*TAU*21.3,far=1.9+h2*.5;let k=(h+t*(.05+.03*h2))%1;const rr=r0*(1.06+(1-k)*far*.95),fd=Math.min(1,k*5)*(k)*(1-Math.max(0,(k-.97)/.03));
    const x=cx+Math.cos(A)*rr,y=cy+Math.sin(A)*rr;if(x<R.x-9||x>R.x+R.w||y>R.y+R.h+9||y<R.y-R.h*.06)continue;const al=cl(p*2.4-(1-k)*1.2)*fd*.95,l=R.u*(.5+k*1.7);
    ln(g,x,y,x+Math.cos(A)*l,y+Math.sin(A)*l,mix(RD,GO,k*.75),al,1+k*1.5);}
  g.lineCap='butt';gl(g,()=>g.arc(cx,cy,r0,-Math.PI*.5*p-.2,Math.PI*1.5*p-.2),EM,p*.9,1.5);
  for(let i=0;i<90;i++){const A=i/90*TAU+t*.03;ln(g,cx+Math.cos(A)*r0*.955,cy+Math.sin(A)*r0*.955,cx+Math.cos(A)*r0*(i%5?.98:.995),cy+Math.sin(A)*r0*(i%5?.98:.995),EM,p*.6,1);}
  const q=Q(t,.6,1.3),x1=X(.83),x2=cx+r0*.62;gl(g,()=>{g.moveTo(x1,cy);g.lineTo(x1+(x2-x1)*q,cy)},GO,q,1.7);const hx=x1+(x2-x1)*q;gl(g,()=>{g.moveTo(hx+R.u*1.6,cy-R.u);g.lineTo(hx,cy);g.lineTo(hx+R.u*1.6,cy+R.u)},GO,q,1.7);
  gtx(g,'لِـ',X(.91),cy-R.u,R.u*13,WH,P(t,0,.8));gtx(g,'ٱللَّه',cx-r0*.02,cy-R.u*.6,r0*.5,GO,P(t,1.5,1.2));},.42);

/* رَبِّ — حلقات نموّ يرعاها مالكها */
D('rabb',[[4,14,24],[16,46,62]],(g,R,t,L)=>{const cx=R.x+R.w*.5,cy=R.y+R.h*1.0,Rm=Math.min(R.h*.84,R.w*.66),N=30;
  for(let j=0;j<N;j++){const f=(j+1)/N,p=Q(t,.15+j*.085,1.5);if(p<=0)continue;const r=Rm*f*p*(f>.86?1.02:1);g.beginPath();const M=120;let pen=false;
    for(let i=0;i<=M;i++){const A=Math.PI+Math.PI*i/M,w=1+.055*(fb(i*.09+20)-.5)*(.4+f)+.018*(fb(i*.45+j*3.3)-.5)+.004*Math.sin(t*1.3+j*.6),crack=j>N-4&&hs(Math.floor(i/3)+j*17)<.13;
      const x=cx+Math.cos(A)*r*w*1.12,y=cy+Math.sin(A)*r*w;if(crack){pen=false;continue}pen?g.lineTo(x,y):g.moveTo(x,y);pen=true;}
    const lt=.32+.5*((j*7)%5)/5;const s=g.createLinearGradient(cx-Rm,0,cx+Rm,0),sh=.5+.42*Math.sin(t*.35);s.addColorStop(0,rg(TE,lt*.55));s.addColorStop(cl(sh-.18),rg(TE,lt*.7));s.addColorStop(cl(sh),rg(WH,.98));s.addColorStop(cl(sh+.18),rg(TE,lt*.75));s.addColorStop(1,rg(TE,lt*.55));
    g.strokeStyle=s;g.lineWidth=j%6===5?2.4:1.3;g.globalAlpha*=1;g.stroke();}
  orb(g,cx,cy,R.u*10,TE,P(t,0,1)*.7);
  if(L){const a=Q(t,2.6,1.2),y=R.y+R.h*.045,x1=R.x+R.w*.9,x2=R.x+R.w*.1;lb(g,R,L[0],x1+R.u*1,y,a,'left',GO);const e=x1+(x2-x1)*a;ln(g,x1,y,e,y,WH,a,1.3);for(let i=0;i<=24;i++){const x=x1+(x2-x1)*i/24;if(x>=e)ln(g,x,y,x,y+(i%6?4:9),WH,a*.7,1);}
    const b=P(t,3.5,1),xx=cx-Rm*.52,yy=cy-Rm*.8,lx=R.x+R.w*.13,ly=Math.max(R.y+R.h*.13,yy-R.u*13);ln(g,xx,yy,xx+(lx-xx)*b,yy+(ly+R.u*3-yy)*b,WH,b,1.3);dot(g,xx,yy,3,GO,b);lb(g,R,L[1],lx,ly,b,'center',GO);}});

/* ٱلْعَالَمِينَ — مدارات العوالم */
D('alamin',[[9,8,52],[26,26,130]],(g,R,t,L)=>{const cx=R.x+R.w*.5,cy=R.y+R.h*.54,B=Math.min(R.w*.47,R.h*.95),sq=.36;
  for(let i=0;i<90;i++){const x=R.x+hs(i)*R.w,y=R.y+hs(i+50)*R.h;dot(g,x,y,.6+hs(i+9)*1.1,WH,(.25+.6*Math.abs(Math.sin(t*(.4+hs(i))+i)))*P(t,0,1.5));}
  const pl=[[.24,1.25,1],[.42,.8,2.4],[.62,.5,4.1],[.82,.34,.4],[1,.24,5.3]];
  const pos=(r,A)=>[cx+Math.cos(A)*r*B,cy+Math.sin(A)*r*B*sq+Math.cos(A)*r*B*.06];
  pl.forEach(([r,v,o],i)=>{const p=Q(t,.4+i*.28,1.5);if(p<=0)return;g.strokeStyle=rg([170,176,255],.55*p);g.lineWidth=1.2;g.beginPath();for(let k=0;k<=90*p;k++){const q=pos(r,o+k/90*TAU);k?g.lineTo(q[0],q[1]):g.moveTo(q[0],q[1]);}g.stroke();
    for(let k=0;k<16;k++){const q=pos(r,o+t*v*.5-k*.022/r);dot(g,q[0],q[1],1.5*(1-k/16),WH,p*.5*(1-k/16));}
    const q=pos(r,o+t*v*.5);orb(g,q[0],q[1],R.u*(2+i*.55),[[190,200,255],GO,TE,PK,GR][i],p);dot(g,q[0],q[1],R.u*(.3+i*.09),WH,p);
    if(L&&(i===2||i===4)){const a=P(t,3+i*.25,1),d=q[0]>cx?-1:1;const lx=q[0]+d*R.u*7,ly=q[1]-R.u*9;ln(g,q[0]+d*R.u*.8,q[1]-R.u*1.2,lx,ly,WH,a*.8);ln(g,lx,ly,lx+d*R.u*3,ly,WH,a*.8);lb(g,R,L[0],lx+d*R.u*4,ly,a,d>0?'left':'right');}});
  [[.09,.18],[.92,.12],[.95,.86]].forEach(([u,v],i)=>{const a=P(t,1.8+i*.3,1.4),x=R.x+u*R.w,y=R.y+v*R.h;for(let k=0;k<44;k++){const A=k*.32+t*.25+i,r=k*.09*R.u;dot(g,x+Math.cos(A)*r,y+Math.sin(A)*r*.42,.9,[200,205,255],a*(1-k/50)*.8);}});
  orb(g,cx,cy,R.u*(17+Math.sin(t*1.6))*P(t,0,1.2),[140,130,255],1);orb(g,cx,cy,R.u*7*P(t,0,1.2),WH,1);});

/* بِسْمِ — النقطة التي يبدأ منها كل شيء */
D('bism',[[10,8,20],[50,34,18]],(g,R,t,L)=>{const cx=R.x+R.w*.5,cy=R.y+R.h*.66,M=Math.max(R.w,R.h)*.62;
  for(let i=0;i<15;i++){const k=((t*.075+i/15)%1),a=Math.pow(1-k,1.5)*P(t,.7,1.4);g.strokeStyle=rg(mix(WH,GO,k),a*.8);g.lineWidth=1.3;g.beginPath();for(let j=0;j<=100;j++){const A=j/100*TAU,r=M*k*(1+.02*Math.sin(A*7+i+t*.4));const x=cx+Math.cos(A)*r,y=cy+Math.sin(A)*r*.46;j?g.lineTo(x,y):g.moveTo(x,y);}g.stroke();}
  for(let i=0;i<64;i++){const A=i/64*TAU+.02*t,p=Q(t,1+hs(i)*.9,1.6),r1=R.u*6,r2=R.u*(12+hs(i*3)*30)*p;ln(g,cx+Math.cos(A)*r1,cy+Math.sin(A)*r1*.46,cx+Math.cos(A)*r2,cy+Math.sin(A)*r2*.46,GO,.35*p,1);}
  gtx(g,'ٮ',cx,cy-R.u*13,R.u*46,GO,P(t,.9,1.4)*.95);
  orb(g,cx,cy,R.u*(10+1.2*Math.sin(t*2.4))*P(t,0,.8),GO,1);orb(g,cx,cy,R.u*4*P(t,0,.8),WH,1);
  if(L){const a=P(t,2.5,1);ln(g,cx+R.u*4,cy+R.u*3,cx+R.u*13,cy+R.u*10,WH,a*.8);ln(g,cx+R.u*13,cy+R.u*10,cx+R.u*17,cy+R.u*10,WH,a*.8);lb(g,R,L[0],cx+R.u*18,cy+R.u*10,a,'left',GO);}});

/* ٱللَّهِ — تطوف حوله العقول ولا تحيط به */
D('allah',[[5,8,18],[14,40,48]],(g,R,t)=>{const cx=R.x+R.w*.5,cy=R.y+R.h*.5,r0=Math.min(R.w*.24,R.h*.33);
  g.lineCap='round';for(let i=0;i<460;i++){const h=hs(i),h2=hs(i+77),k=(h+t*.045*(.6+h2))%1,rr=r0*(1.18+(1-k)*2.6),A=h2*TAU+t*.12/(.4+rr/r0)+k*2.4,l=.05+.05*h;const a=Math.sin(k*Math.PI)*P(t,.8,2)*.8;
    g.strokeStyle=rg(mix(TE,GO,k),a);g.lineWidth=.8+k*1.2;g.beginPath();g.ellipse(cx,cy,rr,rr*.78,0,A,A+l);g.stroke();}
  g.lineCap='butt';for(let i=0;i<72;i++){const A=i/72*TAU-t*.02,p=P(t,.4+i*.012,1.1),e=i%6?1.05:1.1;ln(g,cx+Math.cos(A)*r0*1.02,cy+Math.sin(A)*r0*.8,cx+Math.cos(A)*r0*e*1.02,cy+Math.sin(A)*r0*.8*e,GO,p*.7,1.1);}
  haze(g,cx,cy,r0*2.1*P(t,0,1.4),[70,150,150],.55+.08*Math.sin(t*1.5));gtx(g,'ٱللَّه',cx,cy-r0*.04,r0*.72,GO,P(t,.2,1.6));});

/* ٱلرَّحْمَٰنِ — رحمة تعمّ كل شيء */
D('rahman',[[4,16,24],[10,60,70]],(g,R,t,L)=>{const cx=R.x+R.w*.5;
  const s=hg(g,R,[[0,TE,.35],[.5,WH,.95],[1,TE,.35]]);
  ridges(g,R,{n:30,y0:.24,y1:1,fill:'rgba(7,36,46,.8)',a:v=>cl(t*1.2-.2-v*1.6)*(.25+.75*(1-v*.55)),s:()=>s,f:(u,v)=>{const d=Math.hypot(u-.5,(v-.12)*.55);return .055*Math.sin(d*34-t*2.3)*Math.exp(-d*1.5)*P(t,.4,2)*(1-v*.25)}});
  const p=P(t,0,1.3);orb(g,cx,R.y+R.h*.1,R.u*12*p,GO,1);
  for(let i=0;i<150;i++){const k=(hs(i)+t*.16*(.6+hs(i+9)))%1,u=.5+(hs(i+31)-.5)*(.1+k*1.15),x=R.x+u*R.w,y=R.y+R.h*(.1+k*.85);dot(g,x,y,.8+k*1.3,mix(GO,WH,k),Math.sin(k*Math.PI)*p*.9);}
  if(L){const a=P(t,2.6,1);[[.86,L[0]],[.14,L[1]]].forEach(([u,s])=>{const x=R.x+u*R.w,y=R.y+R.h*.13;lb(g,R,s,x,y,a);ln(g,x,y+R.u*3.4,x,y+R.u*11,WH,a*.6);orb(g,x,y+R.u*12.5,R.u*3.4,TE,a);});}});

/* ٱلرَّحِيمِ — رحمة دائمة لا تنقطع */
D('raheem',[[16,8,24],[66,26,52]],(g,R,t,L)=>{const cx=R.x+R.w*.5,cy=R.y+R.h*.5,a=Math.min(R.w*.42,R.h*.95);
  const pt=(s,o)=>{const d=1+Math.sin(s)*Math.sin(s),k=1+o;return[cx+a*k*Math.cos(s)/d,cy+a*k*1.15*Math.sin(s)*Math.cos(s)/d]};
  for(let j=0;j<22;j++){const o=(j-10.5)*.022,p=Q(t,.1+j*.05,2.2);if(p<=0)continue;g.strokeStyle=rg(mix(PK,GO,j/21),.2+.45*(1-Math.abs(j-10.5)/11));g.lineWidth=1.2;g.beginPath();for(let i=0;i<=150*p;i++){const q=pt(i/150*TAU+.8,o+.012*Math.sin(i*.12+t*1.4+j));i?g.lineTo(q[0],q[1]):g.moveTo(q[0],q[1]);}g.stroke();}
  for(let i=0;i<60;i++){const q=pt(i/60*TAU+t*.42,(hs(i)-.5)*.4);orb(g,q[0],q[1],R.u*(1.3+hs(i+4)*1.8),i%3?GO:WH,P(t,1.4,1.4)*.8);}
  if(L)lb(g,R,L[0],cx,cy+a*.52,P(t,2.6,1),'center',GO);});

/* مَالِكِ — أقواس السلطان */
D('malik',[[12,8,20],[52,30,14]],(g,R,t,L)=>{const cx=R.x+R.w*.5,by=R.y+R.h*.98,N=15;
  for(let j=N;j>=1;j--){const f=j/N,p=Q(t,.1+(N-j)*.09,1.5);if(p<=0)continue;const w=R.w*.46*Math.pow(f,1.05),h=R.h*(.2+.7*f);const arch=()=>{g.moveTo(cx-w,by);g.lineTo(cx-w,by-h*.45*p);g.bezierCurveTo(cx-w,by-h*.82*p,cx-w*.4,by-h*.88*p,cx,by-h*p);g.bezierCurveTo(cx+w*.4,by-h*.88*p,cx+w,by-h*.82*p,cx+w,by-h*.45*p);g.lineTo(cx+w,by)};
    const pu=.5+.5*Math.sin(t*1.4-j*.5);gl(g,arch,mix(EM,GO,1-f),(.25+.6*pu*(1-f*.5))*p,j%5===0?2.2:1.2);}
  orb(g,cx,by-R.h*.12,R.u*22*P(t,1,1.6),GO,.85);for(let i=0;i<34;i++){const A=Math.PI+Math.PI*(i+.5)/34,p=P(t,1.6+hs(i)*.8,1.4),l=R.h*(.18+.16*hs(i+2))*p;ln(g,cx+Math.cos(A)*R.u*6,by-R.h*.12+Math.sin(A)*R.u*6,cx+Math.cos(A)*l,by-R.h*.12+Math.sin(A)*l,GO,.5*p,1);}
  if(L)lb(g,R,L[0],cx,R.y+R.h*.03,P(t,2.4,1),'center',GO);});

/* يَوْمِ — شمس تبلغ موعدها */
D('yawm',[[12,9,36],[104,42,26]],(g,R,t,L)=>{const cx=R.x+R.w*.5,hy=R.y+R.h*.74,r=Math.min(R.w*.43,R.h*.64),p=Q(t,.2,1.6),k=Q(t,1,4.6),A=Math.PI*(1-.5*k)*-1;
  for(let i=0;i<=60;i++){const B=Math.PI+Math.PI*i/60,q=cl(p*70-i),on=i/60<=k*.5;ln(g,cx+Math.cos(B)*r,hy+Math.sin(B)*r,cx+Math.cos(B)*r*(i%5?1.03:1.075),hy+Math.sin(B)*r*(i%5?1.03:1.075),on?GO:WH,q*(on?1:.45),i%5?1.1:1.8);}
  g.strokeStyle=rg(WH,.25*p);g.lineWidth=1;g.beginPath();g.arc(cx,hy,r*.965,Math.PI,Math.PI+Math.PI*p);g.stroke();
  const sx=cx+Math.cos(A)*r*.82,sy=hy+Math.sin(A)*r*.82;for(let i=0;i<48;i++){const B=i/48*TAU+t*.08;ln(g,sx+Math.cos(B)*R.u*6,sy+Math.sin(B)*R.u*6,sx+Math.cos(B)*R.u*(8.5+2.5*hs(i)+Math.sin(t*2+i)),sy+Math.sin(B)*R.u*(8.5+2.5*hs(i)+Math.sin(t*2+i)),GO,.75*p,1.2);}
  orb(g,sx,sy,R.u*17*p,EM,1);orb(g,sx,sy,R.u*7.5*p,GO,1);
  for(let j=0;j<15;j++){const y=hy+R.h*.26*Math.pow(j/14,1.5),w=1-j*.028;const s=g.createLinearGradient(R.x,0,R.x+R.w,0),c=cl((sx-R.x)/R.w,.05,.95);s.addColorStop(0,rg(PK,.1));s.addColorStop(cl(c-.2),rg(EM,.35));s.addColorStop(c,rg(GO,.95));s.addColorStop(cl(c+.2),rg(EM,.35));s.addColorStop(1,rg(PK,.1));g.strokeStyle=s;g.lineWidth=1.3;g.beginPath();for(let x=0;x<=60;x++){const q=x/60;g.lineTo(R.x+R.w*(.5+(q-.5)*w*p),y+Math.sin(q*26+t*1.5+j*2)*j*.22);}g.stroke();}
  if(L){const a=P(t,4.6,1);ln(g,cx,hy-r*1.09,cx,hy-r*1.15,GO,a,2);lb(g,R,L[0],cx,hy-r*1.15-R.u*3,a,'center',GO);}});

/* ٱلدِّينِ — ميزان الجزاء */
D('deen',[[8,12,24],[22,44,58]],(g,R,t,L)=>{const cx=R.x+R.w*.5,ty=R.y+R.h*.16,by=R.y+R.h*.93,w=Math.min(R.w*.34,R.h*.62),p=Q(t,.1,1.4);
  const A=.26*Math.exp(-Math.max(0,t-1.6)*.42)*Math.sin(Math.max(0,t-.8)*1.9);
  gl(g,()=>{g.moveTo(cx,by);g.lineTo(cx,by+(ty-by)*p)},WH,p,2);gl(g,()=>{g.moveTo(cx-w*.35*p,by);g.lineTo(cx+w*.35*p,by)},WH,p,2);
  const e=[-1,1].map(d=>[cx+d*w*Math.cos(A)*p,ty+d*w*Math.sin(A)*p]);gl(g,()=>{g.moveTo(...e[0]);g.lineTo(...e[1])},GO,p,2.2);orb(g,cx,ty,R.u*5*p,GO,1);
  e.forEach((q,i)=>{const d=R.h*.42*P(t,1,1.2),pw=w*.46,y=q[1]+d;[-1,1,0].forEach(s=>ln(g,q[0],q[1],q[0]+s*pw,y,WH,.6*p,1));
    for(let j=0;j<9;j++){const v=j/8;g.strokeStyle=rg(i?GO:TE,(.9-v*.7)*p);g.lineWidth=1.3;g.beginPath();g.ellipse(q[0],y,pw*Math.sqrt(1-v*v*.93),Math.max(.5,R.u*8*v),0,0,Math.PI);g.stroke();}
    g.strokeStyle=rg(WH,.9*p);g.beginPath();g.ellipse(q[0],y,pw,R.u*1.2,0,0,TAU);g.stroke();
    for(let k=0;k<30;k++){const f=(hs(k+i*40)+t*.33)%1,a=P(t,1.8,1);dot(g,q[0]+(hs(k+i*90+300)-.5)*pw*1.3,R.y+(y-R.y)*f,1.1+hs(k)*1.2,i?GO:TE,a*Math.sin(f*Math.PI)*.9);}
    if(L)lb(g,R,L[i?0:1],q[0],y+R.u*13,P(t,2.4,1),'center',i?GO:TE);});});

/* إِيَّاكَ — من بين الكل: أنت وحدك */
D('iyyaka',[[6,8,24],[26,24,70]],(g,R,t,L)=>{const N=61,m=30,k=Q(t,1.6,1.8);
  for(let i=0;i<N;i++){const p=Q(t,Math.abs(i-m)*.018,1),x=R.x+R.w*(i+.5)/N,me=i===m,h=me?1:(.3+.45*fb(i*.6+3))*(1-.5*k),y2=R.y+R.h;if(me)continue;ln(g,x,y2,x,y2-R.h*h*p*(.96+.04*Math.sin(t*1.5+i)),[150,160,235],p*(.75-.55*k),1.3);dot(g,x,y2-R.h*h*p*(.96+.04*Math.sin(t*1.5+i)),1.8,WH,p*(.8-.55*k));}
  const x=R.x+R.w*.5,p=Q(t,1.2,1.8),y2=R.y+R.h;g.save();g.translate(x,R.y+R.h*.55);g.scale(1,R.h*.62/(R.u*26));haze(g,0,0,R.u*26,GO,.75*p);g.restore();
  gl(g,()=>{g.moveTo(x,y2);g.lineTo(x,y2-R.h*.9*p)},GO,1,2.6);orb(g,x,y2-R.h*.9*p,R.u*(10+Math.sin(t*2)),GO,p);
  for(let i=0;i<40;i++){const f=(hs(i)+t*.14)%1;dot(g,x+(hs(i+7)-.5)*R.u*18*(1-f),y2-R.h*.9*f,1.3,GO,p*Math.sin(f*Math.PI)*.9);}
  if(L)lb(g,R,L[0],x+R.u*9,y2-R.h*.9,P(t,3,1),'left',GO);});

/* نَعْبُدُ — خضوع وانحناء أمام النور */
D('nabud',[[8,10,22],[28,48,40]],(g,R,t,L)=>{const lx=R.x+R.w*.5,ly=R.y+R.h*.08;orb(g,lx,ly,R.u*18*P(t,0,1.2),GO,1);
  const b=Q(t,1.6,2.4);for(let r=0;r<4;r++)for(let i=0;i<34;i++){const u=(i+.5+(r%2)*.5)/34.5,p=P(t,.15*r+Math.abs(u-.5)*1.1,1.3);if(p<=0)continue;const x=R.x+u*R.w,y=R.y+R.h*(.74+r*.085),h=R.h*(.42-.03*r)*p*(.9+.2*hs(i+r*50)),d=u<.5?1:-1,k=b*(.95+.1*Math.sin(t*1.1+i*.4))*(Math.abs(u-.5)<.02?.2:1),ex=x+d*h*.62*k,ey=y-h*(1-.52*k);
    g.strokeStyle=rg(mix(GR,GO,1-Math.abs(u-.5)*1.7),.35+.16*r);g.lineWidth=1.2+r*.22;g.beginPath();g.moveTo(x,y);g.bezierCurveTo(x,y-h*.62,x+d*h*.1*k,y-h*1.02,ex,ey);g.stroke();orb(g,ex,ey,R.u*(1.4+r*.2),GO,p*.75);}
  if(L)lb(g,R,L[0],lx,ly+R.u*12,P(t,3,1),'center',GO);});

/* نَسْتَعِينُ — خيوط عون ترفع الشرارة */
D('nastaeen',[[7,9,28],[20,36,84]],(g,R,t,L)=>{const cx=R.x+R.w*.5,ty=R.y-R.h*.02,k=Q(t,1.7,3),sy=R.y+R.h*(.93-.42*k)+Math.sin(t*1.3)*2;
  for(let i=0;i<46;i++){const u=(i+.5)/46,p=Q(t,.2+hs(i)*.9,1.7),x0=R.x+u*R.w;g.strokeStyle=rg(mix(BL,GO,1-Math.abs(u-.5)*2),.6*p*(.5+.5*hs(i+3)));g.lineWidth=1.2;const yy=ty+(sy-ty)*p;g.beginPath();g.moveTo(x0,ty);const x1=x0+(cx-x0)*p;g.bezierCurveTo(x0,ty+(yy-ty)*.55,x1+(x0-cx)*.12,yy-(yy-ty)*.25,x1,yy);g.stroke();
    const f=(hs(i+20)+t*.22)%1,q=1-f,a=q*q*q,bb=3*q*q*f,c=3*q*f*f,d=f*f*f;if(p>.98)dot(g,a*x0+bb*x0+c*(cx+(x0-cx)*.12)+d*cx,a*ty+bb*(ty+(sy-ty)*.55)+c*(sy-(sy-ty)*.25)+d*sy,1.7,WH,.9);}
  for(let j=0;j<9;j++){const r=R.u*(6+j*6.5),a=P(t,1+j*.1,1)*(.5-j*.05);g.strokeStyle=rg(BL,a);g.lineWidth=1.1;g.beginPath();g.ellipse(cx,R.y+R.h*.95,r*1.5,r*.24,0,0,TAU);g.stroke();}
  orb(g,cx,sy,R.u*(7+5*k),GO,1);orb(g,cx,sy,R.u*(3+2*k),WH,1);if(L)lb(g,R,L[0],cx+R.u*10,sy,P(t,3.4,1),'left',GO);});

/* ٱهْدِنَا — نور يكشف الطريق خطوةً خطوة */
const wp=(R,s)=>[R.x+R.w*(.5+.36*Math.sin(s*5.2+.9)*(1-s*.72)),R.y+R.h*(.98-.86*Math.pow(s,.82))];
D('ihdina',[[5,8,20],[14,34,60]],(g,R,t,L)=>{const k=Q(t,.8,5.4)*.98;
  for(let j=0;j<16;j++){const p=P(t,j*.05,1);g.strokeStyle=rg(BL,.17*p);g.lineWidth=1;g.beginPath();for(let i=0;i<=70;i++){const u=i/70,y=R.y+R.h*(.12+j*.058)+R.h*.09*(fb(u*5+j*.35)-.5);i?g.lineTo(R.x+u*R.w,y):g.moveTo(R.x,y);}g.stroke();}
  const N=54;for(let i=0;i<N;i++){const s=i/N,q=wp(R,s),q2=wp(R,s+.012),on=s<=k,z=1.5-s*1.05;g.lineCap='round';ln(g,q[0],q[1],q2[0],q2[1],on?GO:WH,on?1:.16*P(t,.2,1),R.u*.85*z);if(on&&i%2===0)orb(g,q[0],q[1],R.u*2.6*z,GO,.55);}g.lineCap='butt';
  const h=wp(R,k);orb(g,h[0],h[1],R.u*19*(1.4-k*.7),[255,220,160],.8);orb(g,h[0],h[1],R.u*5*(1.4-k*.7),WH,1);
  const e=wp(R,1);for(let i=0;i<8;i++){const A=i/8*TAU+t*.1,r=R.u*(i%2?3.4:7.5)*(.8+.2*Math.sin(t*2));ln(g,e[0],e[1],e[0]+Math.cos(A)*r,e[1]+Math.sin(A)*r,WH,P(t,.4,1)*.9,1.2);}orb(g,e[0],e[1],R.u*8,TE,P(t,.4,1));
  if(L)lb(g,R,L[0],e[0]+R.u*11,e[1],P(t,1.2,1),'left',GO);});

/* ٱلصِّرَاطَ — طريق واسع واضح */
D('sirat',[[7,10,30],[30,40,84]],(g,R,t,L)=>{const cx=R.x+R.w*.5,hy=R.y+R.h*.2,by=R.y+R.h*1.02,p=Q(t,.1,1.8);
  for(let i=-13;i<=13;i++){const e=Math.abs(i)===6,x=cx+i*R.w*.082,x0=cx+i*R.w*.0035,a=e?1:Math.abs(i)<6?.13:.32;const pth=()=>{g.moveTo(x0,hy);g.lineTo(x0+(x-x0)*p,hy+(by-hy)*p)};e?gl(g,pth,GO,1,2.4):ln(g,x0,hy,x0+(x-x0)*p,hy+(by-hy)*p,[150,165,240],a,1.1);}
  for(let j=0;j<14;j++){const z=((j+t*.75)%14)/14,q=Math.pow(z,2.6),y=hy+(by-hy)*q;for(const d of[-1,1]){const w=R.w*.082*6*q+R.w*.02,o=R.w*.6*q+w;ln(g,cx+d*w,y,cx+d*o,y,[150,165,240],.4*p*z,1);}const y2=hy+(by-hy)*Math.pow(Math.min(1,z+.035),2.6);ln(g,cx,y,cx,y2,WH,p*z,1+q*7);}
  orb(g,cx,hy,R.u*26*p,GO,.9);orb(g,cx,hy,R.u*9*p,WH,1);gl(g,()=>{g.moveTo(cx-R.w*.46*p,hy);g.lineTo(cx+R.w*.46*p,hy)},GO,.55,1.2);
  if(L){const a=P(t,2.4,1);lb(g,R,L[0],cx,R.y-R.h*.0,a,'center',GO);}});

/* ٱلْمُسْتَقِيمَ — يستقيم وسط المنحرف */
D('mustaqeem',[[8,10,22],[20,52,58]],(g,R,t,L)=>{const k=Q(t,1.6,2.4),mid=R.y+R.h*.5;
  for(let j=0;j<21;j++){const d=j-10,p=Q(t,Math.abs(d)*.04,1.6);if(!d)continue;g.strokeStyle=rg(mix(TE,PK,Math.abs(d)/10),(.6-.38*k)*p);g.lineWidth=1.2;g.beginPath();for(let i=0;i<=80*p;i++){const u=i/80,y=mid+d*R.h*.044+R.h*(.05+.2*u)*(fb(u*(3+j%4)+j*7.7+t*.09)-.5)*(1+Math.abs(d)*.12)+Math.sign(d)*R.h*.12*u*u*k;i?g.lineTo(R.x+R.w*(1-u),y):g.moveTo(R.x+R.w,y);}g.stroke();}
  const p=Q(t,.2,1.6);gl(g,()=>{for(let i=0;i<=80*p;i++){const u=i/80,y=mid+R.h*.24*(fb(u*5+2)-.5)*(1-k);i?g.lineTo(R.x+R.w*(1-u),y):g.moveTo(R.x+R.w,y)}},GO,1,2.8);
  const u=(t*.16)%1;if(k>.95){orb(g,R.x+R.w*(1-u),mid,R.u*7,GO,Math.sin(u*Math.PI));for(let i=0;i<=30;i++)ln(g,R.x+R.w*i/30,mid+R.u*1.6,R.x+R.w*i/30,mid+R.u*(i%5?2.6:4),GO,P(t,4,1)*.7,1);}
  if(L)lb(g,R,L[0],R.x+R.w*.5,mid-R.u*5,P(t,3.8,1),'center',GO);});

/* ٱلَّذِينَ — أنوار تجتمع جماعةً واحدة */
D('alladhina',[[8,8,26],[36,28,74]],(g,R,t)=>{const cx=R.x+R.w*.5,cy=R.y+R.h*.52,k=Q(t,.5,2.6),pt=[];
  for(let i=0;i<64;i++){const A=i*2.39996,r=Math.sqrt((i+.6)/64)*Math.min(R.w*.36,R.h*.52),hx=R.x+hs(i)*R.w,hy=R.y+hs(i+99)*R.h,x=cx+Math.cos(A+t*.05)*r*1.15,y=cy+Math.sin(A+t*.05)*r*.8;pt.push([hx+(x-hx)*k,hy+(y-hy)*k]);}
  g.lineWidth=1;for(let i=0;i<64;i++)for(const d of[5,8,13])if(i+d<64){const a=pt[i],b=pt[i+d],l=Math.hypot(a[0]-b[0],a[1]-b[1]);if(l<R.u*24)ln(g,a[0],a[1],b[0],b[1],[190,180,255],.5*k*(1-l/(R.u*24)),1);}
  pt.forEach((q,i)=>{const a=P(t,hs(i+5)*.8,.8);orb(g,q[0],q[1],R.u*(2.6+1.2*Math.sin(t*1.6+i)),i%4?[190,180,255]:GO,a);dot(g,q[0],q[1],1.7,WH,a);});});

/* أَنْعَمْتَ — نعمة تتفتّح */
D('anamta',[[10,14,20],[26,60,44]],(g,R,t,L)=>{const cx=R.x+R.w*.5,cy=R.y+R.h*.56,M=Math.min(R.w*.4,R.h*.5);
  for(let j=0;j<20;j++){const f=(j+1)/20,p=Q(t,.2+j*.09,1.7),o=.86+.14*Math.sin(t*.8);g.strokeStyle=rg(mix(GO,GR,f),(.95-.55*f)*p);g.lineWidth=1.3;g.beginPath();for(let i=0;i<=160;i++){const A=i/160*TAU,r=M*f*p*(.42+.58*Math.pow(Math.abs(Math.sin(A*4+f*1.1)),.65)*o);const x=cx+Math.cos(A+f*.35)*r,y=cy+Math.sin(A+f*.35)*r*.86;i?g.lineTo(x,y):g.moveTo(x,y);}g.stroke();}
  for(let i=0;i<70;i++){const f=(hs(i)+t*.17)%1,x=R.x+R.w*(.5+(hs(i+8)-.5)*(1-f*.8));orb(g,x,R.y+(cy-R.y)*f,R.u*(1+hs(i+3)*1.3),GO,Math.sin(f*Math.PI)*P(t,.6,1.5)*.9);}
  orb(g,cx,cy,R.u*13*P(t,.2,1.4),GO,1);
  if(L)[[.86,L[0]],[.14,L[1]]].forEach(([u,s],i)=>{const a=P(t,2.8+i*.4,1),x=R.x+u*R.w,y=R.y+R.h*.2,d=i?1:-1;lb(g,R,s,x,y,a,'center',GO);ln(g,x,y+R.u*3.4,x,y+R.u*8,WH,a*.7);ln(g,x,y+R.u*8,x+d*R.w*.12,y+R.u*13,WH,a*.7);});});

/* عَلَيْهِمْ — ظلّ من نور فوقهم */
D('alayhim',[[8,12,26],[22,46,72]],(g,R,t)=>{const cx=R.x+R.w*.5,by=R.y+R.h*.86;
  for(let j=0;j<17;j++){const p=Q(t,.2+j*.07,1.7),r=(.3+j*.04);g.strokeStyle=rg(mix(GO,TE,j/16),(.95-.045*j)*p*(.7+.3*Math.sin(t*1.3-j*.45)));g.lineWidth=1.4;g.beginPath();g.ellipse(cx,by-R.h*.12,R.w*.46*r/.94,R.h*.8*r/.94,0,Math.PI*1.5-Math.PI*.5*p,Math.PI*1.5+Math.PI*.5*p);g.stroke();}
  for(let i=0;i<11;i++){const x=cx+(i-5)*R.w*.024,a=P(t,.1*i,1);ln(g,x,by-R.u*2,x,by+R.h*.09,WH,a*.5,1.2);orb(g,x,by-R.u*2,R.u*(3+.6*Math.sin(t*2+i)),GO,a);}
  for(let i=0;i<60;i++){const f=(hs(i)+t*.2)%1,u=(hs(i+5)-.5);dot(g,cx+u*R.w*.3,R.y+R.h*(.1+.72*f),1.2,GO,Math.sin(f*Math.PI)*P(t,1.4,1)*.85);}});

/* غَيْرِ — طريقان يفترقان */
D('ghayr',[[9,9,20],[44,28,36]],(g,R,t,L)=>{const cx=R.x+R.w*.5,by=R.y+R.h;for(const d of[1,-1])for(let j=0;j<11;j++){const p=Q(t,.2+j*.05,2.3),o=(j-5)*R.u*.75,a=d>0?.95-Math.abs(j-5)*.12:(.6-Math.abs(j-5)*.07)*(1-.45*Q(t,2.6,1.6));g.strokeStyle=rg(d>0?GO:[150,140,170],a);g.lineWidth=1.4;g.beginPath();for(let i=0;i<=60*p;i++){const s=i/60,q=eio((s-.28)/.72),x=cx+o*(1+s*.6)+d*R.w*.34*q,y=by-R.h*(d>0?.94:.62)*s+(d<0?R.h*.16*q*q:0);i?g.lineTo(x,y):g.moveTo(x,y);}g.stroke();}
  const a=P(t,2,1.2);orb(g,cx+R.w*.34,R.y+R.h*.05,R.u*13,GO,a);for(let i=0;i<24;i++){const s=(hs(i)+t*.13)%1,q=eio((s-.28)/.72);dot(g,cx+R.w*.34*q,by-R.h*.94*s,2,WH,a*Math.sin(s*Math.PI));}});

/* ٱلْمَغْضُوبِ — هبوط درجةً بعد درجة */
D('maghdoub',[[14,5,8],[74,14,12]],(g,R,t,L)=>{const N=11;for(let j=0;j<N;j++){const p=Q(t,.15+j*.16,1),x=R.x+R.w*(.94-j*.083),y=R.y+R.h*(.08+j*.083),w=R.w*.083;if(p<=0)continue;for(let k=0;k<7;k++){const a=(.95-k*.13)*(1-j*.035)*p;ln(g,x,y+k*R.u*.9,x-w*p,y+k*R.u*.9,mix(EM,RD,j/N),a,1.5);}ln(g,x-w,y,x-w,y+R.h*.083*p,mix(EM,RD,j/N),.9*p,1.5);}
  for(let i=0;i<90;i++){const f=(hs(i)+t*.24)%1,x=R.x+R.w*hs(i+7);dot(g,x+Math.sin(t+i)*4,R.y+R.h*f*1.02,1+hs(i+2)*1.5,mix(GO,RD,f),Math.sin(f*Math.PI)*.8*P(t,.8,1));}
  const k=(t*.55)%N,j=Math.floor(k),q=k-j,x=R.x+R.w*(.94-(j+.3+q*.7)*.083),y=R.y+R.h*(.08+(j+eio((q-.5)*2))*.083)-R.u*2;orb(g,x,y,R.u*5.5,EM,P(t,1.6,1));
  if(L)lb(g,R,L[0],R.x+R.w*.22,R.y+R.h*.2,P(t,2.4,1),'center',EM);},.4);

/* وَلَا — حدّ يفصل */
D('wala',[[9,9,22],[40,30,52]],(g,R,t)=>{const cx=R.x+R.w*.5,k=Q(t,1.4,.9);for(let j=0;j<25;j++){const y=R.y+R.h*(.06+j*.037),p=Q(t,j*.02,1.6),e=.5+.42*(1-k);g.strokeStyle=rg([190,175,240],.55*p);g.lineWidth=1.2;g.beginPath();for(let i=0;i<=60*p;i++){const u=i/60,x=R.x+R.w*(1-u*(.5+.5*(1-k))),z=k*gs(1-u*.5,.52,.05);g.lineTo(x,y+(j-12)*z*R.u*.5+Math.sin(u*14+t*1.4+j)*1.5);}g.stroke();}
  for(let i=0;i<70;i++){const f=(hs(i)+t*.2)%1,s=k>.5?Math.min(f,.96):f,x=R.x+R.w*(1-s*.5),y=R.y+R.h*(.06+hs(i+4)*.89);dot(g,x,y,1.6,WH,(1-f*.7)*.8);}
  gl(g,()=>{g.moveTo(cx,R.y+R.h*.5-R.h*.52*k);g.lineTo(cx,R.y+R.h*.5+R.h*.52*k)},EM,k,3.2);haze(g,cx,R.y+R.h*.5,R.u*26*k*(1.2-.2*Math.sin(t*2)),EM,.6);});

/* ٱلضَّآلِّينَ — مسارات تائهة بلا غاية */
D('dalleen',[[8,9,14],[34,38,48]],(g,R,t,L)=>{for(let j=0;j<15;j++){let x=R.x+R.w*(.08+.84*hs(j+1)),y=R.y+R.h*(.12+.76*hs(j+40)),A=hs(j+9)*TAU;const M=150,p=Math.floor(M*cl((t-.1-j*.1)/6));let px=x,py=y;for(let i=0;i<p;i++){A+=(fb(i*.13+j*31)-.5)*1.05;x+=Math.cos(A)*R.u*.85;y+=Math.sin(A)*R.u*.6;if(x<R.x||x>R.x+R.w)A=Math.PI-A;if(y<R.y||y>R.y+R.h)A=-A;const age=(p-i)/M;ln(g,px,py,x,y,mix([170,185,205],GO,Math.max(0,1-age*9)),.8*Math.pow(1-age,1.6),1.4);px=x;py=y;}if(p>0)orb(g,x,y,R.u*(2.6+Math.sin(t*3+j)),[210,215,230],.85);}
  for(let i=0;i<7;i++){const x=R.x+R.w*((hs(i)+t*.012*(1+hs(i+3)))%1.2-.1);haze(g,x,R.y+R.h*(.3+.6*hs(i+8)),R.u*46,[110,122,145],.55*P(t,1.5,2.5));}
  if(L)lb(g,R,L[0],R.x+R.w*.5,R.y+R.h*.02,P(t,3,1.2));});

/* ===== مشاهد سورة النبأ ===== */
D('focus',[[8,9,22],[30,30,66]],(g,R,t,L,w)=>{const cx=R.x+R.w*.5,cy=R.y+R.h*.5,r=Math.min(R.w*.36,R.h*.45);for(let j=0;j<4;j++){const p=Q(t,.1+j*.15,1.6),rr=r*(.7+j*.12);for(let i=0;i<72+j*24;i++){const n=72+j*24,A=i/n*TAU+t*.05*(j%2?1:-1);if(i/n>p)break;ln(g,cx+Math.cos(A)*rr,cy+Math.sin(A)*rr,cx+Math.cos(A)*rr*(i%6?1.02:1.06),cy+Math.sin(A)*rr*(i%6?1.02:1.06),i%6?[160,170,250]:GO,.75,1.1);}}haze(g,cx,cy,r*1.5,[80,80,190],.5*P(t,0,1.5));gtx(g,w,cx,cy,Math.min(r*.62,r*2.6/Math.max(3,(w||'').replace(/[\u064B-\u065F\u0670\u06D6-\u06ED\u0640]/g,'').length)*1.15),GO,P(t,.3,1.2));});
D('signal',[[9,8,26],[52,28,70]],(g,R,t)=>{const x0=R.x+R.w*.9,cy=R.y+R.h*.5;for(let i=0;i<20;i++){const k=(i/20+t*.09)%1,r=R.w*.95*k,p=P(t,.2,1.5);g.strokeStyle=rg(mix(GO,PK,k),(1-k)*p);g.lineWidth=2.4-1.4*k;g.beginPath();for(let j=0;j<=50;j++){const A=Math.PI+(j/50-.5)*1.7,q=r*(1+.03*Math.sin(j*.8+t*3+i));g.lineTo(x0+Math.cos(A)*q,cy+Math.sin(A)*q*.75);}g.stroke();}orb(g,x0,cy,R.u*(14+2*Math.sin(t*5)),GO,1);});
D('sun',[[22,12,20],[128,58,20]],(g,R,t)=>{const cx=R.x+R.w*.5,cy=R.y+R.h*.52,r=Math.min(R.w,R.h)*.15;for(let i=0;i<120;i++){const A=i/120*TAU+t*.03,p=P(t,.2+hs(i)*.8,1.4),l=r*(1.5+hs(i+4)*2+.25*Math.sin(t*2.4+i))*p;ln(g,cx+Math.cos(A)*r*1.12,cy+Math.sin(A)*r*1.12,cx+Math.cos(A)*(r*1.12+l),cy+Math.sin(A)*(r*1.12+l),mix(GO,EM,hs(i+8)),.8,1.3);}for(let j=0;j<12;j++){g.strokeStyle=rg(GO,.9-.05*j);g.lineWidth=1.3;g.beginPath();g.arc(cx,cy,r*(j+1)/12*P(t,j*.05,1),0,TAU);g.stroke();}orb(g,cx,cy,r*4.4,EM,.9*P(t,0,1));orb(g,cx,cy,r*1.8,GO,P(t,0,1));});
D('night',[[3,5,18],[14,20,60]],(g,R,t)=>{const cx=R.x+R.w*.5,cy=R.y+R.h*.42,r=Math.min(R.w,R.h)*.24;for(let i=0;i<190;i++)dot(g,R.x+hs(i)*R.w,R.y+hs(i+70)*R.h,.5+hs(i+4)*1.4,WH,P(t,hs(i)*2,1)*(.2+.8*Math.abs(Math.sin(t*(.3+hs(i+2))+i))));for(let j=0;j<16;j++){const p=Q(t,.2+j*.06,1.5),o=j/16;g.strokeStyle=rg(mix(WH,BL,o),(1-o*.6)*p);g.lineWidth=1.3;g.beginPath();g.arc(cx+r*.62*o,cy-r*.1*o,r*(1-.18*o),Math.PI*(.5+.12*o),Math.PI*(1.5-.06*o)*p+Math.PI*.5*(1-p));g.stroke();}haze(g,cx-r*.6,cy,r*2.6,BL,.55*P(t,0,2));ridges(g,R,{n:12,y0:.8,y1:1.02,a:v=>P(t,.6+v,1.4)*.6,s:()=>rg(BL,.6),f:(u,v)=>.05*fb(u*5+v*3+t*.06)});});
D('mount',[[10,12,24],[46,48,70]],(g,R,t)=>{const m=[[.2,.1,.3],[.5,.12,.46],[.79,.1,.34]],f=(u)=>m.reduce((s,[c,w,h])=>s+h*gs(u,c,w*.72),0),s=hg(g,R,[[0,TE,.2],[.5,WH,1],[1,TE,.2]]);ridges(g,R,{n:22,y0:.5,y1:.64,fill:'rgba(26,28,46,.9)',a:v=>P(t,.1+v*1.1,1.4)*(1-v*.35),s:()=>s,f:(u,v)=>f(u)*(1-v*.55)*P(t,.2,2)*(1+.3*(fb(u*40+v*4)-.5))});const k=Q(t,1.9,1.8);m.forEach(([c,w,h])=>{for(let j=-5;j<=5;j++){const x=R.x+R.w*(c+j*w*.13),y=R.y+R.h*.66,l=R.h*h*.85*(1-Math.abs(j)/6)*k;ln(g,x,y,R.x+R.w*(c+j*w*.05),y+l,GO,.85*k,1.4);}});gl(g,()=>{g.moveTo(R.x,R.y+R.h*.655);g.lineTo(R.x+R.w*P(t,.2,1.5),R.y+R.h*.655)},GO,.8,1.4);});
D('grow',[[6,16,16],[18,64,40]],(g,R,t)=>{const by=R.y+R.h*.97;for(let i=0;i<30;i++){const u=(i+.5)/30,p=Q(t,.1+hs(i)*1.2,2.4),x=R.x+u*R.w,h=R.h*(.38+.5*hs(i+3))*p,sw=Math.sin(t*.9+i*.5)*R.u*2*p;const q=s=>[x+sw*s*s+Math.sin(s*3+i)*R.u*.8,by-h*s];g.strokeStyle=rg(mix(GR,GO,hs(i+8)*.6),.85);g.lineWidth=1.5;g.beginPath();for(let k=0;k<=14;k++)g.lineTo(...q(k/14));g.stroke();for(let k=1;k<6;k++){const s=k/6.5;if(p<s)continue;const a=q(s),d=k%2?1:-1,l=R.u*(3.6-k*.3)*cl((p-s)*5);g.beginPath();g.moveTo(...a);g.quadraticCurveTo(a[0]+d*l,a[1]-l*1.3,a[0]+d*l*1.7,a[1]-l*.7);g.quadraticCurveTo(a[0]+d*l*.8,a[1]+l*.1,...a);g.stroke();}const e=q(1);orb(g,e[0],e[1],R.u*3.2,GO,cl(p*3-2));}for(let j=0;j<6;j++)ln(g,R.x,by+j*R.u,R.x+R.w,by+j*R.u,GR,.5-.08*j,1);});
D('rain',[[7,12,24],[22,48,74]],(g,R,t)=>{const s=hg(g,R,[[0,TE,.1],[.5,WH,.9],[1,TE,.1]]);ridges(g,R,{n:13,y0:.06,y1:.24,a:v=>P(t,v*.9,1.3),s:()=>s,f:(u,v)=>.09*(fb(u*7+v*2+t*.12)-.5)*2*gs(u,.5,.3)});g.lineCap='round';for(let i=0;i<170;i++){const f=(hs(i)+t*(.55+.3*hs(i+2)))%1,x=R.x+hs(i+11)*R.w,y=R.y+R.h*(.24+f*.64),l=R.u*(3+hs(i)*4);ln(g,x,y,x-l*.1,y+l,TE,Math.sin(f*Math.PI)*.85*P(t,.9,1.2),1.4);}g.lineCap='butt';for(let i=0;i<22;i++){const f=(hs(i+60)+t*.5)%1;g.strokeStyle=rg(WH,(1-f)*.8*P(t,1.4,1));g.lineWidth=1.2;g.beginPath();g.ellipse(R.x+hs(i+71)*R.w,R.y+R.h*(.9+.09*hs(i+5)),R.u*9*f,R.u*1.8*f,0,0,TAU);g.stroke();}});
D('rise',[[6,8,30],[28,34,104]],(g,R,t)=>{const cx=R.x+R.w*.5,by=R.y+R.h*1.05;for(let j=0;j<7;j++){const p=Q(t,.2+j*.3,1.5),r=(.28+j*.115);for(let k=0;k<4;k++){g.strokeStyle=rg(mix(GO,BL,j/6),(k?.35-.07*k:1)*p);g.lineWidth=k?1:2;g.beginPath();g.ellipse(cx,by,R.w*.55*r+k*3,R.h*1.0*r+k*3,0,Math.PI*1.5-Math.PI*.5*p,Math.PI*1.5+Math.PI*.5*p);g.stroke();}const A=Math.PI*(1.5+.42*Math.sin(t*.25*(1+j*.12)+j*1.7));orb(g,cx+Math.cos(A)*R.w*.55*r,by+Math.sin(A)*R.h*r,R.u*3.6,j%2?WH:GO,p);}});
D('fire',[[16,4,5],[96,22,8]],(g,R,t)=>{const by=R.y+R.h*1.02;for(let i=0;i<70;i++){const u=(i+.5)/70,x=R.x+u*R.w,h=R.h*(.25+.55*fb(u*6+t*.5))*(.7+.4*Math.sin(t*3+i))*P(t,.1+hs(i)*.6,1.2);const s=g.createLinearGradient(0,by,0,by-h);s.addColorStop(0,rg(GO,.95));s.addColorStop(.5,rg(EM,.8));s.addColorStop(1,rg(RD,0));g.strokeStyle=s;g.lineWidth=1.7;g.beginPath();for(let k=0;k<=12;k++){const q=k/12;g.lineTo(x+Math.sin(q*6-t*4+i*.7)*R.u*2.4*q,by-h*q);}g.stroke();}for(let i=0;i<80;i++){const f=(hs(i)+t*.3)%1;dot(g,R.x+R.w*hs(i+5)+Math.sin(t*2+i)*8,by-R.h*f,1+hs(i),mix(GO,RD,f),(1-f)*.95);}haze(g,R.x+R.w*.5,by,R.w*.6,RD,.6);});
D('rows',[[8,10,28],[40,40,92]],(g,R,t)=>{for(let j=0;j<9;j++){const z=j/8,y=R.y+R.h*(.12+.84*Math.pow(z,1.35)),w=R.w*(.4+.56*z),n=19;for(let i=0;i<n;i++){const p=P(t,.1+j*.14+Math.abs(i-9)*.03,1),x=R.x+R.w*.5+(i/(n-1)-.5)*w;ln(g,x,y,x,y-R.u*(2.5+4*z)*p,WH,.55*p,1+z);orb(g,x,y-R.u*(2.5+4*z)*p,R.u*(1.5+2.2*z)*(1+.12*Math.sin(t*1.8+j+i*.3)),(i+j)%2?GO:WH,p*.9);}ln(g,R.x+R.w*.5-w*.5,y,R.x+R.w*.5+w*.5,y,[170,175,250],.4*P(t,j*.14,1),1);}});
D('fade',[[8,8,16],[38,36,54]],(g,R,t)=>{const k=.5*Q(t,1.6,3.2)+.1*Math.sin(Math.max(0,t-4.8)*.7);for(let j=0;j<17;j++)for(let i=0;i<58;i++){const u=i/57,o=j*60+i,d=cl(k*1.7-(1-u)*.7),y=R.y+R.h*(.2+j*.04)+Math.sin(u*9+t*1.1+j*.5)*R.h*.035,a=P(t,(1-u)*.7,1)*(1-d);if(a<=.02)continue;dot(g,R.x+u*R.w-d*R.u*18*hs(o),y-d*R.u*22*(hs(o+7)-.3),1.7*(1-d*.5),mix([200,195,230],GO,d),a);}for(let i=0;i<46;i++){const f=(hs(i)+t*.08)%1;dot(g,R.x+hs(i+3)*R.w,R.y+R.h*(1-f),1.1,WH,Math.sin(f*Math.PI)*.4);}});
/* ===== مشاهد إضافية لجزء عمّ ===== */
D('sea',[[4,12,30],[10,48,86]],(g,R,t)=>{const s=hg(g,R,[[0,BL,.35],[.35,TE,.95],[.6,WH,1],[1,BL,.4]]);ridges(g,R,{n:26,y0:.26,y1:1,fill:'rgba(7,30,60,.88)',a:v=>cl(t*1.3-.1-v*1.5)*(1-v*.35),s:()=>s,f:(u,v)=>{const k=.03+.085*v;return k*(Math.sin(u*9+t*1.1+v*7)+.6*Math.sin(u*17-t*1.6+v*13)+.7*(fb(u*7+v*5+t*.25)-.5))}});for(let i=0;i<50;i++){const f=(hs(i)+t*.12)%1;dot(g,R.x+R.w*((hs(i+4)+t*.02)%1),R.y+R.h*(.3+.65*hs(i+8))-R.u*7*Math.sin(f*Math.PI),1.3,WH,Math.sin(f*Math.PI)*.85*P(t,.8,1));}orb(g,R.x+R.w*.6,R.y+R.h*.12,R.u*13*P(t,.2,1.4),TE,.9);});
D('book',[[14,9,16],[58,36,22]],(g,R,t)=>{const cx=R.x+R.w*.5,by=R.y+R.h*.8,w=Math.min(R.w*.4,R.h*.75),o=Q(t,.2,1.6);for(let j=0;j<11;j++)for(const d of[-1,1]){const k=j/10;g.strokeStyle=rg(mix(GO,WH,k),(.9-.6*k)*o);g.lineWidth=1.4;g.beginPath();for(let i=0;i<=30;i++){const u=i/30;g.lineTo(cx+d*u*w*o,by-R.h*.11*Math.sin(u*Math.PI*.9)*(1-k*.4)+j*R.u*.75);}g.stroke();}
  for(let r=0;r<8;r++)for(const d of[-1,1]){const p=Q(t,1+r*.22,1),y0=by-R.h*.16-r*R.h*.075;let x=cx+d*w*.1;for(let i=0;i<9;i++){const l=R.u*(1.6+hs(r*20+i+(d>0?7:0))*4.2);if(Math.abs(x-cx)>w*.88)break;const q=cl(p*9-i),fl=Math.sin(t*1.1+r*.7+i*.5)*R.u*.5;ln(g,x,y0+fl,x+d*l*q,y0+fl,mix(GO,WH,hs(r+i)),q*(.95-r*.085),2);x+=d*(l+R.u*1.5);}}
  orb(g,cx,by-R.h*.1,R.u*20*o,GO,.8);});
D('starfall',[[5,6,22],[30,24,74]],(g,R,t)=>{for(let i=0;i<120;i++)dot(g,R.x+hs(i)*R.w,R.y+hs(i+70)*R.h,.5+hs(i+4)*1.2,WH,P(t,0,1)*(.2+.6*Math.abs(Math.sin(t*(.4+hs(i+2))+i))));g.lineCap='round';for(let i=0;i<26;i++){const f=(hs(i)+t*(.16+.12*hs(i+3)))%1,x=R.x+R.w*(1.15-hs(i+9)*1.1-f*.35),y=R.y+R.h*(f*1.1-.05),a=Math.sin(Math.min(1,f*1.1)*Math.PI)*P(t,.5,1.2),l=R.u*(12+12*hs(i+5));for(let k=0;k<7;k++)ln(g,x+l*.32*k/7,y-l*k/7,x+l*.32*(k+1)/7,y-l*(k+1)/7,mix(WH,GO,k/7),a*(1-k/7)*.9,2.2-k*.25);orb(g,x,y,R.u*3.4,GO,a);}g.lineCap='butt';});
D('quake',[[14,8,14],[72,32,20]],(g,R,t)=>{const m=Q(t,.7,1.2)*(.75+.25*Math.sin(t*1.7));for(let j=0;j<21;j++){const p=Q(t,j*.02,1),y0=R.y+R.h*(.12+j*.041),am=R.h*.13*m*Math.exp(-Math.abs(j-10)*.12);g.strokeStyle=rg(mix(EM,GO,Math.abs(j-10)/10),(.95-Math.abs(j-10)*.05)*p);g.lineWidth=j===10?2.4:1.25;g.beginPath();for(let i=0;i<=150*p;i++){const u=i/150,e=gs(u,.5,.17),y=y0+am*e*(hs(Math.floor(i*1.0)+Math.floor(t*9)*3.1+j*.13)-.5)*2+(u-.5)*0;g.lineTo(R.x+u*R.w,y);}g.stroke();}for(let i=0;i<60;i++){const f=(hs(i)+t*.4)%1;dot(g,R.x+R.w*(.5+(hs(i+3)-.5)*.6*(.4+f)),R.y+R.h*(.55-.45*Math.sin(f*Math.PI)*hs(i+6)),1+hs(i)*1.6,GO,(1-f)*m);}});
D('pulse',[[16,6,20],[64,18,44]],(g,R,t)=>{const cx=R.x+R.w*.5,cy=R.y+R.h*.5,b=Math.pow(Math.abs(Math.sin(t*1.7)),8);for(let i=0;i<9;i++){const k=(i/9+t*.13)%1;g.strokeStyle=rg(mix(PK,GO,k),(1-k)*.75*P(t,.4,1));g.lineWidth=1.5;g.beginPath();g.arc(cx,cy,R.u*8+Math.min(R.w,R.h)*.55*k,0,TAU);g.stroke();}const p=Q(t,.2,1.7);gl(g,()=>{for(let i=0;i<=200*p;i++){const u=i/200,q=((u*3+t*.35)%1),y=cy-R.h*.3*(gs(q,.5,.018)-.42*gs(q,.55,.02)-.18*gs(q,.45,.02)+.12*gs(q,.72,.04));g.lineTo(R.x+R.w*(1-u),y);}},PK,.95,2);orb(g,cx,cy,R.u*(19+7*b)*P(t,0,1),PK,1);orb(g,cx,cy,R.u*(7+3*b)*P(t,0,1),WH,.9);});
D('knot',[[12,10,16],[52,38,26]],(g,R,t)=>{const cx=R.x+R.w*.5,cy=R.y+R.h*.5,a=Math.min(R.w*.2,R.h*.3),p=Q(t,.2,2.8);for(let j=-4;j<=4;j++){const o=j*R.u*.62;g.strokeStyle=rg(mix(GO,EM,Math.abs(j)/4),.95-Math.abs(j)*.13);g.lineWidth=1.5;g.beginPath();const pt=s=>{const A=s*TAU;return[cx+(Math.sin(A)+2*Math.sin(2*A))*a*.62+Math.cos(A*3)*o,cy+(Math.cos(A)-2*Math.cos(2*A))*a*.55+Math.sin(A*3)*o]};for(let i=0;i<=170*p;i++)g.lineTo(...pt(i/170));g.stroke();if(!j)for(let i=0;i<9;i++){const q=pt((i/9+t*.06)%1);if(p>.95)orb(g,q[0],q[1],R.u*3.2,GO,.9);}}for(const d of[-1,1])for(let j=-4;j<=4;j++){g.strokeStyle=rg(GO,(.5-Math.abs(j)*.07)*p);g.lineWidth=1.2;g.beginPath();for(let i=0;i<=30;i++){const u=i/30;g.lineTo(cx+d*(a*1.75+u*(R.w*.5-a*1.75)),cy+j*R.u*.62+Math.sin(u*8+t+d)*R.u*1.6*u);}g.stroke();}});
D('dawn',[[5,8,30],[96,52,40]],(g,R,t)=>{const cx=R.x+R.w*.5,cy=R.y+R.h*.62,k=Q(t,.5,3.4);const l=g.createLinearGradient(0,cy-R.h*.6,0,cy);l.addColorStop(0,rg(GO,0));l.addColorStop(1,rg([255,170,110],.5*k));g.fillStyle=l;g.beginPath();g.moveTo(cx,cy-R.h*.62*k);g.quadraticCurveTo(cx+R.w*.1*k,cy-R.h*.1,cx+R.w*.55*k,cy);g.lineTo(cx-R.w*.55*k,cy);g.quadraticCurveTo(cx-R.w*.1*k,cy-R.h*.1,cx,cy-R.h*.62*k);g.fill();for(let j=0;j<18;j++)for(const d of[-1,1]){const q=j/17,o=k*(1-q)*.9;g.strokeStyle=rg(mix(GO,BL,q),(.95-q*.55)*P(t,q*.7,1));g.lineWidth=1.4;g.beginPath();for(let i=0;i<=40;i++){const u=i/40,x=cx+d*(R.w*.02*j+u*u*R.w*.55*(o+.12)+q*R.w*.2*(1-u)*k);g.lineTo(x,cy-R.h*.64*(1-u));}g.stroke();}gl(g,()=>{g.moveTo(cx-R.w*.5*P(t,0,1.4),cy);g.lineTo(cx+R.w*.5*P(t,0,1.4),cy)},GO,.95,1.8);orb(g,cx,cy,R.u*(10+22*k),[255,190,130],1);for(let j=1;j<10;j++){const y=cy+R.h*.038*j;ln(g,cx-R.w*(.5-j*.035)*k,y,cx+R.w*(.5-j*.035)*k,y,GO,(.6-j*.055)*k,1.2);}});
D('birds',[[12,12,30],[70,52,62]],(g,R,t)=>{for(let j=0;j<7;j++){const s=g.createLinearGradient(R.x,0,R.x+R.w,0);s.addColorStop(0,rg(GO,0));s.addColorStop(.5,rg(GO,.4));s.addColorStop(1,rg(GO,0));g.strokeStyle=s;g.lineWidth=1;g.beginPath();for(let i=0;i<=40;i++){const u=i/40;g.lineTo(R.x+u*R.w,R.y+R.h*(.15+j*.13)+Math.sin(u*7+t*.6+j)*R.h*.025);}g.stroke();}for(let i=0;i<54;i++){const gr=Math.floor(i/9),k=i%9,d=k%2?1:-1,n=Math.ceil(k/2),f=((hs(gr*7+1)+t*(.055+.02*hs(gr)))%1.3)-.15,z=.6+hs(gr+20)*.8,x=R.x+R.w*(1-f)+n*R.u*4.2*z,y=R.y+R.h*(.12+.7*hs(gr*3+5))+d*n*R.u*2.5*z+Math.sin(t*.8+gr)*R.u*2,w=R.u*2.3*z,fl=Math.sin(t*7+i*.9)*.6;g.strokeStyle=rg(k?WH:GO,.95*P(t,.1+gr*.15,1));g.lineWidth=1.7*z;g.beginPath();g.moveTo(x-w*.2,y-w*(.5+fl));g.quadraticCurveTo(x+w*.1,y-w*.15,x,y);g.quadraticCurveTo(x+w*.5,y-w*.2,x+w*.75,y-w*(.55+fl));g.stroke();}});
D('heap',[[14,10,12],[76,50,16]],(g,R,t)=>{const cx=R.x+R.w*.5,by=R.y+R.h*.96,N=17,rw=Math.min(R.w*.042,R.h*.05);let c=0;for(let j=0;j<N;j++)for(let i=0;i<N-j;i++){const d=c++*.018,p=eo((t-.1-d)/.7);if(p<=0)continue;const x=cx+(i-(N-j-1)/2)*rw*1.12,y=by-j*rw*.78-(1-p)*R.h*.6,sh=.5+.5*Math.sin(t*1.6+i*.7+j*.9);g.strokeStyle=rg(mix(EM,GO,sh),(.55+.45*sh)*p);g.lineWidth=1.4;g.beginPath();g.ellipse(x,y,rw*.5,rw*.3,0,0,TAU);g.stroke();if(sh>.93)orb(g,x,y,rw*1.1,GO,p);}orb(g,cx,by-N*rw*.8,R.u*13*P(t,2.6,1),GO,.9);});
S.water=S.rain;
return{S,TAU,cl,eo,eio,P,Q,rg,mix,orb,dot,ln,gl,tx,lb,gtx,haze,WH,GO,EM,BL,hs};
})();
