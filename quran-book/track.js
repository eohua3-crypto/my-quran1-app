/* مجرى تلاوة متصل: ملفات الآيات قطع متتابعة من تسجيل واحد، فنلحمها إطارًا بإطار في صوت واحد فلا يُسمع قطع بين الآيات */
'use strict';
const FEED=(()=>{
const B1=[0,32,40,48,56,64,80,96,112,128,160,192,224,256,320],B2=[0,8,16,24,32,40,48,56,64,80,96,112,128,144,160],mem=new Map();
/* يُبقي إطارات الصوت وحدها ويحذف بطاقات التعريف والحشو */
function parse(b){let i=0,sr=0,n=1152,info=0;const f=[];if(b[0]===73&&b[1]===68&&b[2]===51)i=10+((b[6]&127)<<21|(b[7]&127)<<14|(b[8]&127)<<7|b[9]&127);
  while(i+4<=b.length){const h=b[i+1],ver=h>>3&3,bi=b[i+2]>>4,si=b[i+2]>>2&3;if(b[i]!==255||(h&224)!==224||(h>>1&3)!==1||ver===1||!bi||bi===15||si===3){i++;continue;}
    sr=[44100,48000,32000][si]/(ver===3?1:ver===2?2:4);n=ver===3?1152:576;const L=Math.floor((ver===3?144:72)*(ver===3?B1:B2)[bi]*1000/sr)+(b[i+2]>>1&1);if(i+L>b.length)break;
    if(!f.length&&!info){let t='';for(let k=i+4;k<i+44;k++)t+=String.fromCharCode(b[k]);if(/Xing|Info/.test(t)){info=1;i+=L;continue;}}f.push([i,L]);i+=L;}
  const cut=info?2:0,k=f.slice(cut);let z=0;k.forEach(x=>z+=x[1]);const u=new Uint8Array(z);z=0;k.forEach(x=>{u.set(b.subarray(x[0],x[0]+x[1]),z);z+=x[1];});
  return k.length?{u,ms:k.length*n/sr*1000,cut:cut*n/sr*1000}:null;}
async function get(key,s,v){const f=key+'/'+pad(s)+pad(v+1)+'.mp3';if(mem.has(f))return mem.get(f);if(mem.size>14)mem.delete(mem.keys().next().value);
  const p=(async()=>{for(let k=0;k<2;k++)try{const c=new AbortController(),h=setTimeout(()=>c.abort(),20000),r=await fetch('https://raw.githubusercontent.com/iptvchecker/content-everyayah/main/data/'+f,{signal:c.signal});if(r.ok){const x=parse(new Uint8Array(await r.arrayBuffer()));clearTimeout(h);if(x)return x;}}catch(_){}mem.delete(f);return null;})();
  mem.set(f,p);return p;}
/* بداية الصوت ونهايته ومواضع الصمت الطويل داخل الآية، بعد طرح الحشو المحذوف */
function trim(key,s,v,x){const T=TRIM[key]&&TRIM[key][s]&&TRIM[key][s][v];return T?T.map(t=>Math.max(0,Math.min(x.ms,t-x.cut))):[0,x.ms];}
/* صمت أطول من اللازم يُختصر إلى وقفة نَفَس طبيعية، والقص يقع داخل الصمت فلا يُسمع */
function gaps(v,base,d,prev){const o=[],b=base[v],t=d.tr;for(let k=2;k<t.length;k+=2)if(t[k+1]-t[k]>1700)o.push([b+t[k]+750,b+t[k+1]-450]);if(prev){const e=base[v-1]+prev.tr[1],n=b+t[0];if(n-e>1900)o.push([e+850,n-550]);}return o;}
return{get,trim,gaps};
})();
class Track{
  constructor(a){this.a=a;this.id=0;this.base={};this.d={};this.skip=[];this.v=0;this.tgt=1;this.vol=1;this.lt=0;}
  has(key,s,v){return!!this.ms&&this.key===key&&this.s===s&&this.base[v]!=null&&this.a.src===this.url&&(()=>{const b=this.a.buffered,t=(this.base[v]+80)/1000;for(let i=0;i<b.length;i++)if(b.start(i)<=t&&b.end(i)>t)return true;return false;})();}
  async open(key,s,v,only){const id=++this.id;Object.assign(this,{key,s,base:{},d:{},skip:[],end:0,done:false,ms:null,only,n:v});this.next=v;
    const x=await FEED.get(key,s,v);if(id!==this.id||!x)return false;
    if(window.MediaSource&&MediaSource.isTypeSupported('audio/mpeg')){const ms=this.ms=new MediaSource();if(this.url)URL.revokeObjectURL(this.url);this.a.src=this.url=URL.createObjectURL(ms);
      await new Promise(r=>{ms.onsourceopen=r;setTimeout(r,4000)});if(id!==this.id||ms.readyState!=='open')return false;URL.revokeObjectURL(this.url);this.sb=ms.addSourceBuffer('audio/mpeg');if(!await this.add(id))return false;this.pump(id);return true;}
    /* متصفّح بلا مجرى: نجمع السورة في ملف واحد */
    const L=[],last=only?v:SUR_BY_ID[s].v.length-1;for(let i=v;i<=last;i++){const y=await FEED.get(key,s,i);if(id!==this.id)return false;if(!y)break;this.note(i,y);L.push(y.u);}this.done=true;this.ms={};this.a.src=this.url=URL.createObjectURL(new Blob(L,{type:'audio/mpeg'}));return new Promise(r=>{this.a.onloadedmetadata=()=>r(true);setTimeout(()=>r(true),5000)});}
  note(i,x){this.base[i]=this.end;this.d[i]={ms:x.ms,cut:x.cut,tr:FEED.trim(this.key,this.s,i,x)};this.skip.push(...FEED.gaps(i,this.base,this.d[i],this.d[i-1]));this.end+=x.ms;this.next=i+1;}
  async add(id){const i=this.next,x=await FEED.get(this.key,this.s,i);if(id!==this.id||!x)return false;const sb=this.sb;
    try{const t=this.a.currentTime-45;if(t>0&&sb.buffered.length&&sb.buffered.start(0)<t){sb.remove(0,t);await new Promise(r=>sb.addEventListener('updateend',r,{once:true}));if(id!==this.id)return false;}
      sb.appendBuffer(x.u);await new Promise(r=>sb.addEventListener('updateend',r,{once:true}));}catch(e){return false;}
    if(id!==this.id)return false;this.note(i,x);if(this.only||this.next>=SUR_BY_ID[this.s].v.length){this.done=true;try{this.ms.endOfStream()}catch(_){}}return true;}
  /* نسبق التلاوة بآيتين أو خمسين ثانية */
  async pump(id){let bad=0;while(id===this.id&&!this.done){const ah=this.end-this.a.currentTime*1000;if(ah>50000&&this.next>this.at()+2){await sleep(700);continue;}if(!await this.add(id)){if(++bad>30)return;await sleep(1200);}else bad=0;}}
  t(){return this.a.currentTime*1000}
  at(){const t=this.t()+15;let r=this.n;for(const k in this.base)if(this.base[k]<=t&&+k>=r)r=+k;return r;}
  seek(ms){this.v0(0);try{this.a.currentTime=Math.max(0,ms)/1000}catch(_){}this.tgt=1;}
  v0(x){this.vol=x;try{this.a.volume=x}catch(_){}}
  /* يُستدعى باستمرار: تدرّج الصوت واختصار الصمت */
  tick(){const n=performance.now(),dt=Math.min(120,n-this.lt);this.lt=n;if(this.vol!==this.tgt){const d=dt/(this.tgt?160:520);this.v0(this.tgt?Math.min(1,this.vol+d):Math.max(0,this.vol-d));}
    const t=this.t();for(const[a,b]of this.skip)if(t>a&&t<b-120){try{this.a.currentTime=b/1000}catch(_){}break;}}
  /* آخر الآية عند الوقوف عليها: تلاشٍ لا قطع. تعيد true حين ينتهي الصوت */
  tail(v){const d=this.d[v];if(!d)return false;const e=this.base[v]+Math.min(d.ms,d.tr[1]+1100),t=this.t(),r=this.a.playbackRate||1;if(t>e-540*r)this.tgt=0;if(t>=e-25||this.a.ended){this.tgt=1;return true;}return false;}
}
