/* التصوير الداخلي: يرسم الفيديو لقطةً لقطة بدقته الكاملة ومعه التلاوة، ثم يخرجه ملف MP4. لا علاقة له بالشاشة ولا بسرعة الجهاز */
'use strict';
const FILM=(()=>{
const {S,rg,cl,eio,GO,WH,mix}=SCN,FPS=30,PRE=.7,POST=1.3,FQ='"Amiri Quran","Amiri",serif',FU='"Amiri",serif',FR='"Readex Pro","Amiri",sans-serif';
let stop=false;
/* المقاس حسب المدّة: دقيقة فأقل عموديّ ٩:١٦، وأكثر من دقيقة عرضيّ ١٦:٩ (الآية يمينًا والرسم يسارًا) */
let W,H,LS,TX,TW;const LONG=60,shape=land=>{LS=!!land;[W,H]=LS?[960,540]:[540,960];TX=LS?W*.725:W/2;TW=LS?W*.5:W*.9;};shape(false);
/* ---------- الصوت ---------- */
async function decode(parts){let z=0;parts.forEach(p=>z+=p.length);const u=new Uint8Array(z);z=0;parts.forEach(p=>{u.set(p,z);z+=p.length;});const c=new OfflineAudioContext(1,1,48000),b=await c.decodeAudioData(u.buffer),n=b.length,m=new Float32Array(n);for(let k=0;k<b.numberOfChannels;k++){const d=b.getChannelData(k);for(let i=0;i<n;i++)m[i]+=d[i]/b.numberOfChannels;}return m;}
const SR=48000;
/* إبطاء دون تغيير طبقة الصوت (WSOLA) */
async function stretch(x,rate){if(Math.abs(rate-1)<.01)return x;const N=2880,hop=N/2,sr=700,out=new Float32Array(Math.ceil(x.length/rate)+N),win=new Float32Array(N);for(let i=0;i<N;i++)win[i]=.5-.5*Math.cos(2*Math.PI*i/N);
  let prev=0;for(let i=0;i<N&&i<x.length;i++)out[i]+=x[i]*(i<hop?1:win[i]);let k=1;
  for(;;k++){const o=k*hop,c=Math.round(o*rate);if(c+N+sr>=x.length||o+N>out.length)break;const r=prev+hop;let best=-1e9,bi=c;
    const corr=(p,st)=>{let a=0,e=1e-6;for(let i=0;i<hop;i+=st){const y=x[p+i];a+=y*x[r+i];e+=y*y;}return a/Math.sqrt(e);};
    const lo=Math.max(0,c-sr),hi=c+sr;for(let p=lo;p<=hi;p+=6){const v=corr(p,8);if(v>best){best=v;bi=p;}}const m=bi;best=-1e9;for(let p=Math.max(0,m-6);p<=m+6;p++){const v=corr(p,3);if(v>best){best=v;bi=p;}}
    for(let i=0;i<N;i++)out[o+i]+=x[bi+i]*win[i];prev=bi;if(k%400===0)await new Promise(r=>setTimeout(r));}
  return out.subarray(0,Math.floor(x.length/rate));}
function fade(x,a,b){const A=a*SR|0,B=b*SR|0,n=x.length;for(let i=0;i<A&&i<n;i++)x[i]*=i/A;for(let i=0;i<B&&i<n;i++){const k=i/B;x[n-1-i]*=k*k*(3-2*k);}}
/* مقطع متصل من آيات متتابعة: صوته بعد اختصار الصمت، ومواعيد الكلمات والآيات بالثواني */
async function track(key,sid,from,to,rate,on){
  const parts=[],base={},d={},cuts=[];let end=0;
  for(let i=from;i<=to;i++){const x=await FEED.get(key,sid,i);if(stop)throw'stop';if(!x)throw new Error('audio');parts.push(x.u);base[i]=end;d[i]={cut:x.cut,ms:x.ms,tr:FEED.trim(key,sid,i,x)};cuts.push(...FEED.gaps(i,base,d[i],d[i-1]));end+=x.ms;on((i-from+1)/(to-from+1));}
  let m=await decode(parts);const a=Math.max(0,d[from].tr[0]-200),z=Math.min(end,base[to]+d[to].tr[1]+1100),keep=[];let c=a;for(const[p,q]of cuts){if(p>c&&q<z){keep.push([c,p]);c=q;}}keep.push([c,z]);
  const X=30,xs=X*SR/1000,seg=keep.map(([p,q])=>m.subarray(p*SR/1000|0,Math.min(m.length,q*SR/1000|0)));let tot=0;seg.forEach((s,i)=>tot+=s.length-(i?xs:0));const o=new Float32Array(tot);let w=0;
  const mp=[];seg.forEach((s,i)=>{if(i){w-=xs;for(let k=0;k<xs;k++)o[w+k]=o[w+k]*(1-k/xs)+s[k]*(k/xs);o.set(s.subarray(xs),w+xs);}else o.set(s,0);mp.push([keep[i][0],keep[i][1],w/SR*1000]);w+=s.length;});
  const T=g=>{for(const[p,q,e]of mp)if(g<=q)return(e+Math.max(0,g-p))/rate/1000;return tot/SR/rate;};
  m=null;const y=new Float32Array(await stretch(o,rate));fade(y,.12,.75);
  const ev=[];for(let i=from;i<=to;i++){const v=SUR_BY_ID[sid].v[i],Y=SYNC[key]&&SYNC[key][sid]&&SYNC[key][sid][i],n=v.w.length,L=[];if(Y){for(let k=0;k<n;k++)L.push([Y[k],k]);for(let k=n;k<Y.length;k+=2)L.push([Y[k],Y[k+1]]);L.sort((p,q)=>p[0]-q[0]);}else for(let k=0;k<n;k++)L.push([d[i].tr[0]+(d[i].tr[1]-d[i].tr[0])*k/n,k]);
    ev.push({sid,i,v,t:i===from?0:T(base[i]+Math.max(0,d[i].tr[0]-650)),w:L.map((x,k)=>[T(base[i]+Math.max(0,x[0]-d[i].cut)),x[1],T(base[i]+(k+1<L.length?L[k+1][0]-d[i].cut:Math.max(x[0]-d[i].cut+500,d[i].tr[1])))])});}
  return{y,ev,len:y.length/SR};
}
/* ---------- تنسيق الآية على اللوحة ---------- */
const mc=document.createElement('canvas').getContext('2d');
const wide=(s,f)=>{mc.font=f;mc.direction='rtl';return mc.measureText(s).width;};
function wrap(s,f,max){const o=[];let l='';for(const w of s.split(' ')){const n=l?l+' '+w:w;if(l&&wide(n,f)>max){o.push(l);l=w;}else l=n;}if(l)o.push(l);return o;}
function lay(e){
  const v=e.v;let fs=LS?60:66,rows,gf,h;const cf=v.m.length>150?17:LS?19:21,cap=wrap(v.m,`${cf}px ${FU}`,LS?TW:W*.86),cy=H-(LS?44:92)-cap.length*cf*1.6,top=LS?58:112,room=LS?cy-top-58:H*.40;for(;;fs*=.94){gf=Math.max(LS?10.5:12.5,Math.min(18,fs*.27));const F=`${fs}px ${FQ}`,G=`${gf}px ${FR}`,mx=Math.max(fs*3.3,96);
    const c=v.w.map((w,i)=>{const gl=wrap(glossOf(w),G,mx),a=wide(w[0],F);return{i,s:w[0],gl,w:Math.max(a,...gl.map(x=>wide(x,G)),20),a};});if(!e.bis)c.push({ring:1,w:fs*.62,gl:[]});const nr=c.length>1&&c[c.length-1].ring;
    rows=[];let r=[],x=0;const gp=fs*.26;for(let q=0;q<c.length;q++){const k=c[q],nx=nr&&q===c.length-2?gp+c[q+1].w:0;if(r.length&&!k.ring&&x+k.w+nx>TW){rows.push({c:r,w:x-gp});r=[];x=0;}r.push(k);x+=k.w+gp;}rows.push({c:r,w:x-gp});h=0;rows.forEach(r=>{r.h=fs*1.89+15+Math.max(...r.c.map(k=>k.gl.length))*gf*1.5;h+=r.h+fs*.1;});if(h<room||fs<(LS?15:23))break;}
  let y=top+(LS?Math.max(0,(room-h)*.4):0);rows.forEach(r=>{let x=TX+r.w/2;for(const k of r.c){k.x=x-k.w/2;k.y=y;x-=k.w+fs*.26;}y+=r.h+fs*.1;});
  const ty=y+6;
  return{fs,gf,c:rows.flatMap(r=>r.c),ty,h,room,cap,cf,cy,R:LS?{x:0,y:0,w:W*.45,h:H,u:W*.45/100,fs:15}:{x:0,y:ty+62,w:W,h:cy-ty-74,u:Math.min(W,(cy-ty-74)*1.5)/100,fs:15}};
}
/* ---------- المخرج: حالة المشهد في كل لقطة ---------- */
function stage(all,title,reader,q){
  const L=all.map(lay);let hist=[],bg=[[4,4,9],[5,6,16]],vi=-1,wi=-1,far=-1,lit=[],pre=null,R=null,vt=0,wt=0,ow=null,layer=null;
  const scene=(k,w,f)=>{const t=hist[hist.length-1];if(t&&t.k===k)return;hist.push({k,t:S[k].pic?.15:.6,f,a:0,L:w&&k===w.sc?w.lb:null,w:w?w[0]:'',R:{...R}});if(hist.length>3)hist.shift();};
  const txt=(g,s,x,y,f,c,a,al='center',sh)=>{if(a<=.004||!s)return;g.globalAlpha=a;g.font=f;g.direction='rtl';g.textAlign=al;g.textBaseline='alphabetic';g.fillStyle=c;if(sh){g.shadowColor=sh[0];g.shadowBlur=sh[1]*q;}g.fillText(s,x,y);g.shadowBlur=0;g.globalAlpha=1;};
  function verse(g,n,a,st,cp,bar){const l=L[n],e=all[n],F=`${l.fs}px ${FQ}`,G=`${l.gf}px ${FR}`;
    for(const c of l.c){const y=c.y+l.fs*1.16;if(c.ring){const r=l.fs*.27;g.globalAlpha=a*.85;g.strokeStyle='#efeafc';g.lineWidth=1.2;for(const k of[1,.8]){g.beginPath();g.arc(c.x,y-l.fs*.3,r*k,0,7);g.stroke();}g.globalAlpha=1;txt(g,ar(e.i+1),c.x,y-l.fs*.3+l.fs*.095,`${l.fs*.26}px ${FR}`,'#fff',a);continue;}
      const s=st[c.i]||0,act=s>1?s-1:0,dn=Math.min(1,s),col=rg(mix([241,237,249],[255,214,148],act),1);txt(g,c.s,c.x,y,F,col,a*(.5+.5*dn),'center',act>.05?[`rgba(255,140,45,${act})`,l.fs*.32]:null);
      const by=c.y+l.fs*1.89+3;g.globalAlpha=a*(.35+.3*act);g.strokeStyle=act>.5?'#ffc46e':'#efeafc';g.lineWidth=1.2;g.beginPath();g.moveTo(c.x-c.w/2,by);g.lineTo(c.x+c.w/2,by);g.moveTo(c.x-c.w/2,by-4);g.lineTo(c.x-c.w/2,by+4);g.moveTo(c.x+c.w/2,by-4);g.lineTo(c.x+c.w/2,by+4);g.stroke();
      if(bar&&bar[0]===c.i){g.globalAlpha=a;g.fillStyle='#ffc46e';g.shadowColor='rgba(255,150,50,.9)';g.shadowBlur=8*q;g.fillRect(c.x+c.w/2-c.w*bar[1],by-1.4,c.w*bar[1],2.8);g.shadowBlur=0;}g.globalAlpha=1;
      c.gl.forEach((x,k)=>txt(g,x,c.x,by+7+l.gf*(1.1+k*1.5)-(1-dn)*4,G,act>.5?'#ffd694':'#d9d2ea',a*dn*.95));}
    l.cap.forEach((x,k)=>txt(g,x,TX,l.cy+l.cf*(1.2+k*1.6),`${l.cf}px ${FU}`,'#fff',cp,'center',['rgba(0,0,0,.95)',7]));}
  function info(g,n,i,a,dy){if(a<=0||i<0)return;const w=all[n].v.w[i],h=w.hd,gl=glossOf(w),y=L[n].ty+36+dy,f=`700 33px ${FU}`,ps=gl?(gl===h.join(' ').trim()?[[h[0],'#f3effa'],[h[1],'#ffcf86']]:[[gl,'#ffcf86']]):[[w[0],'#ffcf86']],rt=w[2]&&w[2]!=='—'?w[2]:'';
    const it=ps.filter(p=>p[0]).map(p=>[p[0],p[1],gl?f:`33px ${FQ}`]);if(rt){it.push(['الجذر','rgba(243,239,250,.6)',`13px ${FR}`]);it.push([rt,'#f3effa',`700 21px ${FU}`]);}
    const ws=it.map(p=>wide(p[0],p[2]));let tot=ws.reduce((p,c)=>p+c+9,-9),k=Math.min(1,TW/tot),x=TX+tot*k/2;g.save();it.forEach((p,j)=>{g.save();g.translate(x,y);g.scale(k,k);txt(g,p[0],0,0,p[2],p[1],a,'right',['rgba(0,0,0,.75)',9]);g.restore();x-=(ws[j]+9)*k;});g.restore();}
  return{R0:L[0].R,frame(g,tm,dt,dur){
    let n=0;for(let i=0;i<all.length;i++)if(tm>=all[i].t)n=i;
    if(n!==vi){pre=vi>=0?{n:vi,lit,wi}:null;vi=n;wi=far=-1;lit=[];vt=tm;R={...L[n].R};scene(PICFIRST(all[n].sid,all[n].i)||'stars',null,1.7);}
    const e=all[n];let bar=null;for(const w of e.w)if(tm>=w[0]-.07){bar=[w[1],cl((tm-w[0])/(w[2]-w[0])),w];}
    if(bar&&bar[0]!==wi){ow=wi;wi=bar[0];wt=tm;far=Math.max(far,wi);const w=e.v.w[wi],k=PIC(e.sid,e.i,wi,w),dr=bar[2][2]-bar[2][0];if(dr>=.3)scene(k,w,S[k].pic?Math.max(1.4,Math.min(2.8,2.4/Math.max(.5,dr))):Math.max(1,Math.min(4,3.8/Math.max(.8,dr))));}
    for(let i=0;i<e.v.w.length;i++){const to=i===wi?2:i<=far?1:0;lit[i]=(lit[i]||0)+(to-(lit[i]||0))*Math.min(1,dt*11);}
    const top=hist[hist.length-1],tc=S[top.k].c;for(let i=0;i<2;i++)for(let j=0;j<3;j++)bg[i][j]+=(tc[i][j]-bg[i][j])*(tm<.05?1:Math.min(1,dt*3));
    g.setTransform(q,0,0,q,0,0);g.globalAlpha=1;g.globalCompositeOperation='source-over';const l=g.createLinearGradient(0,0,0,H);l.addColorStop(.12,rg(bg[0].map(Math.round),1));l.addColorStop(1,rg(bg[1].map(Math.round),1));g.fillStyle=l;g.fillRect(0,0,W,H);
    const G0=g;if(LS){if(!layer){layer=document.createElement('canvas');layer.width=Math.round(W*.5*q);layer.height=Math.round(H*q);}g=layer.getContext('2d');g.setTransform(1,0,0,1,0,0);g.globalAlpha=1;g.globalCompositeOperation='source-over';g.clearRect(0,0,layer.width,layer.height);g.setTransform(q,0,0,q,0,0);}
    hist.forEach((h,i)=>{const on=i===hist.length-1;h.t+=dt*(h.t<3.6?h.f:1);h.a+=((on?1:0)-h.a)*Math.min(1,dt*(on?5.5:4.6));for(const z in R)h.R[z]+=(R[z]-h.R[z])*Math.min(1,dt*4.5);if(h.a<.012)return;g.save();g.globalAlpha=h.a;S[h.k].f(g,h.R,h.t,h.L,h.w);g.restore();});
    g.globalAlpha=1;g.globalCompositeOperation='source-over';g.shadowBlur=0;
    if(LS){/* حافة الرسم تذوب في الخلفية فلا يظهر حدّ بين النصفين */g.globalCompositeOperation='destination-out';const m=g.createLinearGradient(W*.39,0,W*.45,0);m.addColorStop(0,'rgba(0,0,0,0)');m.addColorStop(1,'rgba(0,0,0,1)');g.fillStyle=m;g.fillRect(W*.39,0,W*.2,H);g.globalCompositeOperation='source-over';g=G0;g.globalAlpha=1;g.drawImage(layer,0,0,W*.5,H);const d=g.createLinearGradient(W*.36,0,W*.62,0);d.addColorStop(0,'rgba(5,3,10,0)');d.addColorStop(1,'rgba(5,3,10,.42)');g.fillStyle=d;g.fillRect(W*.36,0,W*.64,H);}
    else{const vy=R.y+4,vl=g.createLinearGradient(0,0,0,vy+34),vc=bg[0].map(Math.round);vl.addColorStop(0,rg(vc,.94));vl.addColorStop(Math.max(.1,(vy-30)/(vy+34)),rg(vc,.9));vl.addColorStop(1,rg(vc,0));g.fillStyle=vl;g.fillRect(0,0,W,vy+34);}
    if(!LS){const a=L[n].cy-60,d=g.createLinearGradient(0,a,0,H);d.addColorStop(0,'rgba(5,3,10,0)');d.addColorStop(.4,'rgba(5,3,10,.5)');d.addColorStop(1,'rgba(5,3,10,.62)');g.fillStyle=d;g.fillRect(0,a,W,H-a);}
    const p=tm-vt,x=pre?1-cl(p/.3):0,m=pre?eio((p-.22)/.5):eio(p/.6);if(x>0){verse(g,pre.n,x,pre.lit,x,null);info(g,pre.n,pre.wi,x,0);}
    verse(g,n,m,lit,pre?eio((p-.25)/.55):m,bar);if(wi>=0){const k=eio((tm-wt)/.32);info(g,n,wi,k*m,(1-k)*6);}
    txt(g,title(e),TX,LS?36:70,`15px ${FR}`,'#f3effa',.82);txt(g,reader,TX,H-(LS?20:46),`12.5px ${FR}`,'#f3effa',.6);
    const o=Math.max(1-cl(tm/.35)*1,cl((tm-(dur-.75))/.7));if(o>0){g.fillStyle=`rgba(4,4,9,${o})`;g.fillRect(0,0,W,H);}
  }};
}
const TITLE=n=>e=>e.bis?'سورة '+n:'سورة '+n+' · الآية '+ar(e.i+1);
const READ=k=>'تلاوة الشيخ '+{M:'محمد صدّيق المنشاوي',H:'محمود خليل الحصري',A:'عبد الباسط عبد الصمد',K:'كريم منصوري',P:'شهريار پرهيزگار'}[k[0]];
const fonts=()=>Promise.all([`40px "Amiri Quran"`,`30px "Amiri"`,`700 30px "Amiri"`,`16px "Readex Pro"`].map(f=>document.fonts.load(f,'بسم الله'))).then(()=>SCN.hd());
/* ---------- صنع الفيديو ---------- */
async function make({key,sid,from,to,rate,bism},on){
  stop=false;await fonts();const M=await import('./lib/film-lib.js');
  if(!await M.canEncodeAudio('aac',{numberOfChannels:2,sampleRate:SR,bitrate:192e3}))await import('./lib/film-aac.js');
  const tr=[];if(bism)tr.push(await track(key,1,0,0,rate,()=>{}));tr.push(await track(key,sid,from,to,rate,k=>on('تحميل التلاوة',k*.06)));if(stop)throw'stop';
  const GAP=.45;let len=PRE;const all=[];const off=[];tr.forEach((t,j)=>{off.push(len);t.ev.forEach(e=>all.push({...e,bis:bism&&!j,t:e===t.ev[0]&&!j?0:e.t+len-(e===t.ev[0]?.3:0),w:e.w.map(w=>[w[0]+len,w[1],w[2]+len])}));len+=t.len+(j<tr.length-1?GAP:0);});len+=POST;
  shape(len>LONG);let q=2,br=0;for(const[k,b]of[[2,7e6],[4/3,4e6]]){if(await M.canEncodeVideo('avc',{width:W*k,height:H*k,bitrate:b})){q=k;br=b;break;}}if(!br)throw new Error('codec');
  const cv=document.createElement('canvas');cv.width=Math.round(W*q);cv.height=Math.round(H*q);const g=cv.getContext('2d',{alpha:false}),st=stage(all,TITLE(SUR_BY_ID[sid].name),READ(key),q);
  const out=new M.Output({format:new M.Mp4OutputFormat({fastStart:'in-memory'}),target:new M.BufferTarget()}),vs=new M.CanvasSource(cv,{codec:'avc',bitrate:br,keyFrameInterval:2}),as=new M.AudioBufferSource({codec:'aac',bitrate:192e3});
  out.addVideoTrack(vs,{frameRate:FPS});out.addAudioTrack(as);await out.start();
  const pcm=new Float32Array(Math.ceil(len*SR));tr.forEach((t,j)=>pcm.set(t.y.subarray(0,Math.max(0,pcm.length-(off[j]*SR|0))),off[j]*SR|0));tr.length=0;
  const N=Math.round(len*FPS),t0=performance.now();let ap=0;SCN.q=q;
  try{for(let f=0;f<N;f++){if(stop){await out.cancel();throw'stop';}st.frame(g,f/FPS,1/FPS,len);await vs.add(f/FPS,1/FPS);
      if(f%FPS===0){const n=Math.min(SR,pcm.length-ap);if(n>0){const b=new AudioBuffer({length:n,numberOfChannels:2,sampleRate:SR}),x=pcm.subarray(ap,ap+n);b.copyToChannel(x,0);b.copyToChannel(x,1);await as.add(b);ap+=n;}}
      if(f%6===0){const k=(f+1)/N,el=(performance.now()-t0)/1000;on('تصوير المشاهد',.06+.92*k,f>45?el/k-el:null);await new Promise(r=>setTimeout(r));}}
    on('تجهيز الملف',.985);await out.finalize();}finally{SCN.q=0;}
  return{blob:new Blob([out.target.buffer],{type:'video/mp4'}),w:cv.width,h:cv.height,len};
}
/* صورة ثابتة للمشهد الظاهر */
async function still({key,sid,i,word}){await fonts();shape(false);const q=2,cv=document.createElement('canvas');cv.width=W*q;cv.height=H*q;const g=cv.getContext('2d',{alpha:false}),v=SUR_BY_ID[sid].v[i],w=word==null||word<0?v.w.length-1:word,e={sid,i,v,t:0,w:v.w.map((_,k)=>[k<=w?k*.5:1e6,k,k<=w?k*.5+.5:1e6+1])},st=stage([e],TITLE(SUR_BY_ID[sid].name),READ(key),q);SCN.q=q;try{const n=Math.round((w*.5+3.2)*30);for(let f=0;f<=n;f++)st.frame(g,f/30,1/30,1e5);}finally{SCN.q=0;}return new Promise(r=>cv.toBlob(r,'image/png'));}
const est=(key,sid,from,to,rate)=>{let t=0;const T=SYNC[key]&&SYNC[key][sid],X=TRIM[key]&&TRIM[key][sid];for(let i=from;i<=to;i++){const a=T&&T[i],x=X&&X[i];t+=(x?x[1]-x[0]+500:a?a[a.length-1>=SUR_BY_ID[sid].v[i].w.length?SUR_BY_ID[sid].v[i].w.length-1:a.length-1]+1500:5000);}return t/1000/rate+2;};
return{make,still,est,LONG,_t:(land,sid,i)=>{shape(land);return lay({sid,i,v:SUR_BY_ID[sid].v[i]});},cancel(){stop=true}};
})();
/* ---------- واجهة التصوير ---------- */
(()=>{
const MAX=300;let C=null,busy=false,url=null,file=null;const mmss=t=>{t=Math.max(1,Math.round(t));const m=Math.floor(t/60),s=t%60;return(m?ar(m)+' د ':'')+(s||!m?ar(s)+' ث':'');};
const names=()=>`سورة ${C.s.name} ${+$('ff').value===+$('ft').value?'الآية '+(+$('ff').value+1):+$('ff').value||+$('ft').value<C.s.v.length-1?'الآيات '+(+$('ff').value+1)+'-'+(+$('ft').value+1):''}`.trim();
function info(){const a=+$('ff').value,b=+$('ft').value,t=FILM.est(C.key,C.s.id,a,b,C.rate)+($('fb').checked&&!$('fbL').hidden?7:0);$('fbL').hidden=!(a===0&&C.s.id!==1);$('fI').innerHTML=t>MAX?`المدّة نحو <b>${mmss(t)}</b>، وهي طويلة على ذاكرة الجهاز. اختر آيات أقل (حتى ٥ دقائق) واصنعها على أجزاء.`:`المدّة نحو <b>${mmss(t)}</b> · الحجم نحو <b>${ar(Math.max(1,Math.round(t*.83)))}</b> ميغابايت<br>${Math.abs(t-FILM.LONG)<4?'المدّة قريبة من الدقيقة: يخرج عموديًّا إن بلغ دقيقة أو أقل، وعرضيًّا إن زاد':t>FILM.LONG?'أكثر من دقيقة: <b>عرضيّ ١٦:٩</b> (١٩٢٠×١٠٨٠)':'دقيقة أو أقل: <b>عموديّ ٩:١٦</b> (١٠٨٠×١٩٢٠)'}`;$('fGo').disabled=t>MAX;}
function show(x){for(const k of['fSet','fRun','fDone'])$(k).hidden=k!==x;}
$('lfilm').onclick=()=>{C=LV.ctx;LV.hold(false);LV.pause();const o=C.s.v.map((_,i)=>`<option value="${i}">${ar(i+1)}</option>`).join('');$('ff').innerHTML=$('ft').innerHTML=o;const n=C.s.v.length-1;let a=0,b=n;if(FILM.est(C.key,C.s.id,0,n,C.rate)>MAX){a=C.vi;b=a;while(b<n&&FILM.est(C.key,C.s.id,a,b+1,C.rate)<90)b++;}$('ff').value=a;$('ft').value=b;$('fr').innerHTML=READERS.map((r,i)=>`<option value="${i}" ${i===rdi?'selected':''}>${r[1]}</option>`).join('');$('fT').textContent='تصوير سورة '+C.s.name;show('fSet');info();$('filmS').hidden=false;};
$('ff').onchange=()=>{if(+$('ft').value<+$('ff').value)$('ft').value=$('ff').value;info();};$('ft').onchange=()=>{if(+$('ff').value>+$('ft').value)$('ff').value=$('ft').value;info();};$('fb').onchange=info;
$('fr').onchange=()=>{LV.setReader(+$('fr').value);const c=LV.ctx;C.key=c.key;C.rate=c.rate;info();};$('fOne').onclick=()=>{$('ff').value=$('ft').value=C.vi;info();};$('fAll').onclick=()=>{$('ff').value=0;$('ft').value=C.s.v.length-1;info();};
const prog=(s,k,eta)=>{$('fP').style.width=(k*100).toFixed(1)+'%';$('fS').textContent=s+' '+ar(Math.floor(k*100))+'٪'+(eta!=null?' · بقي نحو '+mmss(eta):'');};
$('fGo').onclick=async()=>{if(busy)return;busy=true;LV.hold(true);show('fRun');prog('التحضير',0);let wl=null;try{wl=await navigator.wakeLock.request('screen')}catch(_){}
  try{const r=await FILM.make({key:C.key,sid:C.s.id,from:+$('ff').value,to:+$('ft').value,rate:C.rate,bism:$('fb').checked&&!$('fbL').hidden},prog);done(new File([r.blob],names().replace(/ +/g,'_')+'.mp4',{type:'video/mp4'}),`${ar(r.w)}×${ar(r.h)} · ${mmss(r.len)} · ${ar((r.blob.size/1048576).toFixed(1))} م.ب`);}
  catch(e){show('fSet');if(e!=='stop'){console.error(e);toast(e&&e.message==='codec'?'متصفّح هذا الجهاز لا يستطيع صنع الفيديو. حدّث Chrome ثم حاول':e&&e.message==='audio'?'تعذّر تحميل التلاوة، تحقّق من الإنترنت':'لم يكتمل التصوير. جرّب آيات أقل');}}
  finally{busy=false;LV.hold(false);LV.pause();try{wl&&wl.release()}catch(_){}}};
function done(f,t){file=f;if(url)URL.revokeObjectURL(url);url=URL.createObjectURL(f);const v=f.type[0]==='v';$('fV').hidden=!v;$('fM').hidden=v;(v?$('fV'):$('fM')).src=url+(v?'#t=2.5':'');$('fR').textContent=t;$('fSh').hidden=!window.NativeApp&&!(navigator.canShare&&navigator.canShare({files:[f]}));show('fDone');}
$('fImg').onclick=async()=>{if(busy)return;busy=true;show('fRun');prog('رسم الصورة',.5);try{const b=await FILM.still({key:C.key,sid:C.s.id,i:C.vi,word:LV.st.cur});done(new File([b],`سورة_${C.s.name}_${C.vi+1}.png`.replace(/ /g,'_'),{type:'image/png'}),'صورة ١٠٨٠×١٩٢٠');}catch(e){console.error(e);show('fSet');toast('تعذّر رسم الصورة');}busy=false;};
$('fX').onclick=()=>FILM.cancel();/* في تطبيق الهاتف: يُكتب الملف في معرض الجهاز */
async function save(share){const N=window.NativeApp;if(!N.begin(file.name,file.type)){toast('اسمح للتطبيق بحفظ الملفات ثم اضغط مرة أخرى');return;}const Z=786432;for(let i=0;i<file.size;i+=Z){const u=new Uint8Array(await file.slice(i,i+Z).arrayBuffer());let s='';for(let k=0;k<u.length;k+=8192)s+=String.fromCharCode.apply(null,u.subarray(k,k+8192));if(!N.chunk(btoa(s))){toast('تعذّر الحفظ، ربما امتلأت ذاكرة الجهاز');return;}}if(N.end(!!share)){toast('حُفظ في المعرض، مجلد «كتاب القرآن»');return true;}toast('تعذّر الحفظ');}
$('fDl').onclick=()=>{if(window.NativeApp){save();return;}const a=document.createElement('a');a.href=url;a.download=file.name;document.body.append(a);a.click();a.remove();toast('حُفظ في مجلد التنزيلات');};$('fSh').onclick=()=>window.NativeApp?save(true):navigator.share({files:[file],title:file.name}).catch(()=>{});$('fNew').onclick=()=>show('fSet');
$('fC').onclick=()=>{if(busy){toast('التصوير جارٍ، ألغِه أولًا');return;}$('fV').pause();$('filmS').hidden=true;};
})();
