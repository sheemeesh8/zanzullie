// The street in the hero. People walk by; zanzullie, the gold dot, notices one of them, writes a reminder, throws it over, and an answer comes back.
// Made after "Cold Email Crowd Hero" by @floodesign (21st.dev, MIT). The people are from Open Peeps by Pablo Stanley, drawn through react-peeps (MIT).
const SCENES=[
{c:'b',tag:$t('מים'),see:$t('כלום מאז הבוקר. רק קפה.'),line:$t('כוס מים עכשיו.'),r:$t('בוצע'),back:$t('שתיתי. אפילו שתיים.')},
{c:'r',tag:$t('סבתא'),see:$t('יום שישי, ועוד אין שיחה'),line:$t('סבתא ליד הטלפון.'),r:$t('בשיחה'),back:$t('היא שואלת מה אכלתי.')},
{c:'b',tag:$t('הפסקה'),see:$t('שלוש שעות מול המסך'),line:$t('לקום, להימתח, לחזור.'),r:$t('תודה'),back:$t('הגב שלי מוסר ד״ש.')},
{c:'r',tag:$t('פרגון'),see:$t('יום ארוך, בלי מילה טובה'),line:$t('אני גאה בך על העבודה הקשה.'),r:$t('חיוך'),back:$t('היה לי חסר. תודה.')},
{c:'p',tag:$t('חברים'),see:$t('״חייבים להיפגש״, כבר חודש'),line:$t('לקבוע תאריך. עכשיו.'),r:$t('נקבע'),back:$t('רביעי בשמונה. סגור.')},
{c:'p',tag:$t('שינה'),see:$t('רק עוד סרטון אחד'),line:$t('מסך כבוי, ראש על הכרית.'),r:$t('לילה טוב'),back:$t('טוב, טוב. הולכים.')}];
const Crowd=(()=>{
const el=document.createElement('div');el.className='street';el.setAttribute('aria-hidden','true');
el.innerHTML='<canvas></canvas><div class="bcn"><i></i></div><div class="cps"><div class="cbox"><span class="lab">zanzullie</span><span class="txt"></span><i class="caret"></i></div></div>';
const cv=el.querySelector('canvas'),g=cv.getContext('2d'),bcn=el.querySelector('.bcn'),cps=el.querySelector('.cps'),cbox=el.querySelector('.cbox'),ctxt=el.querySelector('.txt');
// Each person's place in crowd.webp (the size is of the whole person, though only the upper part, KEPT, is stored), and where along the width the head is.
const BOX=[[363,582,343,960,0.535],[776,2,338,960,0.542],[362,1162,350,960,0.48],[1059,1162,289,960,0.446],[714,1742,339,960,0.474],[2,1742,352,960,0.618],[1118,2,280,960,0.473],[2,2,424,960,0.343],[358,1742,352,960,0.511],[1055,582,292,960,0.474],[716,1162,339,960,0.52],[430,2,342,960,0.526],[1057,1742,291,960,0.46],[2,582,357,960,0.618],[710,582,341,960,0.522],[2,1162,356,960,0.51]],KEPT=.6;
const calm=matchMedia('(prefers-reduced-motion:reduce)').matches,rnd=Math.random,ease=k=>k<.5?4*k*k*k:1-Math.pow(-2*k+2,3)/2,TAU=6.2832;
let W=0,H=0,BY=0,HY=0,tall=0,P=[],skin=null,sheet=null,dark=false,raf=0,last=0,now=0,nextAt=1.2,side=1,di=Math.floor(rnd()*SCENES.length),comp=null,AC='110,31,42',ready=false,frozen=false;
const al=o=>`rgba(${AC},${o})`;
// The drawings are black and white; far people are painted pale, near ones a little stronger, and whoever zanzullie looks at in full.
function paint(){if(!sheet)return;const c=document.createElement('canvas');c.width=sheet.naturalWidth;c.height=sheet.naturalHeight;const x=c.getContext('2d',{willReadFrequently:true});x.drawImage(sheet,0,0);const src=x.getImageData(0,0,c.width,c.height).data;
 skin=(dark?[[[38,35,30],[84,79,71]],[[28,26,22],[112,106,96]],[[22,21,15],[242,238,230]]]:[[[199,194,189],[249,248,247]],[[146,140,134],[255,255,255]],[[22,21,15],[255,255,255]]]).map(([a,b])=>{const k=document.createElement('canvas');k.width=c.width;k.height=c.height;const y=k.getContext('2d'),im=y.createImageData(c.width,c.height),d=im.data;for(let i=0;i<d.length;i+=4){const A=src[i+3];if(!A)continue;const L=src[i]/255;for(let j=0;j<3;j++)d[i+j]=a[j]+(b[j]-a[j])*L;d[i+3]=A}y.putImageData(im,0,0);return k});
 AC=dark?'208,173,107':'110,31,42'}
function size(){const hero=el.parentElement;if(!hero||!el.clientHeight)return;const t=hero.querySelector('.tell'),dpr=Math.min(devicePixelRatio||1,2);W=el.clientWidth;H=el.clientHeight;const base=t.offsetTop+t.offsetHeight;
 cv.width=W*dpr;cv.height=H*dpr;g.setTransform(dpr,0,0,dpr,0,0);tall=Math.max(330,Math.min((H-base-166)/.5,540));HY=H-.5*tall;BY=base+(HY-base)*.25;bcn.style.top=BY+'px';cps.style.top=BY+31+'px';
 const n=Math.max(9,Math.min(24,Math.round(W/46)));while(P.length<n)P.push(place({},true));P.length=n;for(const p of P)fit(p)}
// Half of everyone can be seen: the edge between the hero and the page below cuts the rest.
function fit(p){p.h=tall*(.84+.16*p.t);p.head=H-.5*p.h;p.foot=p.head+p.h;p.px=p.x/100*W}
function place(p,any){p.t=rnd();p.b=BOX[Math.floor(rnd()*BOX.length)];p.dir=rnd()<.5?1:-1;p.speed=108/(14+rnd()*26);p.x=any?-4+rnd()*108:p.dir>0?-18:118;p.v=1;p.state='walk';p.done=false;p.lit=0;p.ok=0;p.ph=rnd()*TAU;p.f=1.3+p.speed*.2;p.bob=0;fit(p);return p}
const headAt=p=>[p.px+p.dir*(p.b[4]-.5)*p.h*p.b[2]/p.b[3],p.head+p.h*.085+p.bob];
const S=[0,1,2].map(()=>{const tip=document.createElement('div');tip.className='tip';tip.innerHTML='<div class="tbox"></div>';el.append(tip);return{tip,box:tip.firstChild,p:null}});
const pop=(e,on)=>{if(calm){e.style.scale=on?1:0;return}e.animate(on?[{scale:0,opacity:0},{scale:1,opacity:1}]:[{scale:1,opacity:1},{scale:0,opacity:0}],{duration:on?420:200,easing:on?'cubic-bezier(.3,1.6,.5,1)':'ease-in',fill:'forwards'})};
const say=(s,tag,c,text)=>{s.box.innerHTML='';const a=document.createElement('span'),b=document.createElement('span');a.className='tg '+c;a.textContent=$t(tag);b.textContent=$t(text);s.box.append(a,b);s.w=s.box.offsetWidth};
const flip=s=>{const set=()=>say(s,s.d.r,'r',s.d.back);if(calm)return set();s.box.animate([{transform:'perspective(400px) rotateX(0)'},{transform:'perspective(400px) rotateX(90deg)'}],{duration:140,easing:'ease-in'}).finished.then(()=>{set();s.box.animate([{transform:'perspective(400px) rotateX(-90deg)'},{transform:'none'}],{duration:360,easing:'cubic-bezier(.3,1.7,.5,1)'})},()=>{})};
const bump=k=>{if(!calm)bcn.animate([{scale:1},{scale:k},{scale:1}],{duration:450,easing:'cubic-bezier(.3,0,.2,1)'})};
function pick(){const act=S.filter(s=>s.p).map(s=>s.p.px),cx=W/2;let c=P.filter(p=>{if(p.state!='walk'||p.done||p.t<.42)return false;const f=p.px+p.dir*p.speed/100*W*2.4;return p.px>W*.12&&p.px<W*.88&&f>W*.1&&f<W*.9&&Math.abs(p.px-cx)>Math.min(120,W*.13)&&act.every(a=>Math.abs(a-p.px)>400)});
 const pref=c.filter(p=>(p.px-cx)*side>0);if(pref.length)c=pref;if(!c.length)return null;side=-side;return c[Math.floor(rnd()*c.length)]}
function start(){const s=S.find(s=>!s.p);if(!s||(W<620&&S.some(s=>s.p))){nextAt=now+.3;return}const p=pick();if(!p){nextAt=now+.3;return}s.p=p;s.d=SCENES[di++%SCENES.length];s.t0=now;s.st=0;s.ly=0;nextAt=now+(W<620?8.4:2.6);p.state='locked'}
// The reminder on its way: a small envelope with a glow behind it.
const envelope=(x,y,rot,sc)=>{g.save();g.translate(x,y);g.rotate(rot);g.scale(sc,sc);g.globalAlpha=1;g.setLineDash([]);g.shadowColor=al(.5);g.shadowBlur=14;g.fillStyle='#fff';g.strokeStyle=`rgb(${AC})`;g.lineWidth=1.7;g.lineJoin='round';g.beginPath();if(g.roundRect)g.roundRect(-14,-9.5,28,19,3.5);else g.rect(-14,-9.5,28,19);g.fill();g.shadowBlur=0;g.stroke();g.beginPath();g.moveTo(-11.5,-6.8);g.lineTo(0,2.4);g.lineTo(11.5,-6.8);g.stroke();g.restore()};
function reach(s,a,hx,hy){const p=s.p,pw=p.h*.36,P0=[W/2,BY],P1=[(P0[0]+hx)/2,Math.min(BY,hy)-(22+Math.abs(hx-P0[0])*.07)],B=u=>{const v=1-u;return[v*v*P0[0]+2*v*u*P1[0]+u*u*hx,v*v*P0[1]+2*v*u*P1[1]+u*u*hy]};
 const seg=(u0,u1,n)=>{g.beginPath();for(let i=0;i<=n;i++){const q=B(u0+(u1-u0)*i/n);i?g.lineTo(q[0],q[1]):g.moveTo(q[0],q[1])}g.stroke()};g.strokeStyle=`rgb(${AC})`;g.lineCap='round';
 if(a<3.75){const R=pw*.36,k=Math.min(1,a/.5),e=1-Math.pow(1-k,3);g.save();g.translate(hx,hy);g.rotate(now*1.2);g.globalAlpha=.9*k;g.lineWidth=1.6;g.setLineDash([R*.5,R*.285]);g.beginPath();g.arc(0,0,R*(2.2-1.2*e),0,TAU);g.stroke();g.restore()}
 if(a<6.2){g.save();g.lineWidth=1.2;if(a<3.75){g.globalAlpha=.55;g.setLineDash([3,6]);g.lineDashOffset=-now*24;seg(0,Math.min(1,a/.6),28)}else{g.globalAlpha=.35*Math.min(1,(6.2-a)/.4);seg(0,1,28)}g.restore()}
 if(a>=2.9&&a<3.75){const u=ease((a-2.9)/.85);g.save();for(let i=0;i<14;i++){const u1=u-.46*i/14,u0=u-.46*(i+1)/14;if(u1<=0)break;const f=1-i/14;g.globalAlpha=f*.18;g.lineWidth=13*f;seg(Math.max(0,u0),u1,3);g.globalAlpha=f*.9;g.lineWidth=4*f+1;seg(Math.max(0,u0),u1,3)}g.restore();const q=B(u),q2=B(Math.min(1,u+.02)),dx=q2[0]-q[0];envelope(q[0],q[1],Math.atan2(q2[1]-q[1],Math.abs(dx)||1e-6)*(dx>=0?1:-1)*.6,Math.min(1,(a-2.9)/.15))}
 if(a>=3.75&&a<4.4){const k=(a-3.75)/.65,e=1-Math.pow(1-k,3);g.save();g.globalAlpha=1-k;g.lineWidth=2;g.beginPath();g.arc(hx,hy,pw*.3+e*pw*.42,0,TAU);g.stroke();for(let i=0;i<10;i++){const an=i/10*TAU+s.t0,r0=pw*.42+e*pw*.28,r1=r0+10*(1-k);g.beginPath();g.moveTo(hx+Math.cos(an)*r0,hy+Math.sin(an)*r0);g.lineTo(hx+Math.cos(an)*r1,hy+Math.sin(an)*r1);g.stroke()}g.restore()}
 if(a>=5.3&&a<6){const u=1-ease((a-5.3)/.7);g.save();for(let i=0;i<8;i++){const u0=u+.22*i/8,u1=u+.22*(i+1)/8;if(u0>=1)break;g.globalAlpha=(1-i/8)*.7;g.lineWidth=3*(1-i/10);seg(u0,Math.min(1,u1),3)}const q=B(u);g.globalAlpha=1;g.fillStyle=`rgb(${AC})`;g.beginPath();g.arc(q[0],q[1],5,0,TAU);g.fill();g.fillStyle='#fff';g.beginPath();g.arc(q[0],q[1],2,0,TAU);g.fill();g.restore()}}
function person(p,s){const[sx,sy,sw,sh]=p.b,h=p.h*(1+.04*p.lit),w=h*sw/sh;g.save();g.translate(p.px,p.foot+p.bob);g.rotate(s*.012*p.v);g.scale(p.dir,1);const put=(k,o)=>{g.globalAlpha=o;g.drawImage(skin[k],sx,sy,sw,sh*KEPT,-w/2,-h,w,h*KEPT)};if(p.lit<1)put(p.t<.45?0:1,1);if(p.lit>0)put(2,p.lit);g.restore();
 if(p.ok>0){const[hx,hy]=headAt(p),r=p.h*.034*p.ok*(p.ok<1?1.15:1);g.save();g.translate(hx+p.h*.085,hy-p.h*.06);g.fillStyle=`rgb(${AC})`;g.strokeStyle='#fff';g.lineWidth=2;g.beginPath();g.arc(0,0,r,0,TAU);g.fill();g.stroke();g.lineWidth=1.6;g.lineCap=g.lineJoin='round';g.beginPath();g.moveTo(-r*.42,0);g.lineTo(-r*.08,r*.34);g.lineTo(r*.45,-r*.32);g.stroke();g.restore()}}
function tick(dt,draw){for(const p of P){const tv=p.state=='walk'?1:p.state=='locked'?.4:0;p.v+=(tv-p.v)*Math.min(1,dt*5);p.x+=p.dir*p.speed*p.v*dt;if((p.x>119||p.x<-19)&&p.state=='walk')place(p,false);const lit=p.state!='walk'||p.done?1:0;p.lit+=Math.sign(lit-p.lit)*Math.min(Math.abs(lit-p.lit),dt/.45);if(p.done)p.ok=Math.min(1,p.ok+dt/.3);p.s=Math.sin(now*Math.PI*p.f+p.ph);p.bob=-Math.abs(p.s)*(1.2+2*p.t)*p.v;p.px=p.x/100*W}
 if(now>=nextAt)start();
 if(draw){g.clearRect(0,0,W,H);for(const p of P.slice().sort((a,b)=>(a.state!='walk')-(b.state!='walk')||a.t-b.t))person(p,p.s)}
 for(const s of S){if(!s.p)continue;const a=now-s.t0,p=s.p,d=s.d;
  if(s.st<1&&a>=.9){s.st=1;say(s,d.tag,d.c,d.see);pop(s.box,true)}
  if(s.st<2&&a>=1.8){s.st=2;comp={d,t0:now,n:-1};ctxt.textContent='';pop(cbox,true)}
  if(s.st<3&&a>=3.1){s.st=3;if(comp&&comp.d==d){pop(cbox,false);comp=null}bump(1.16)}
  if(s.st<4&&a>=3.95){s.st=4;p.state='read';p.hop=now}
  if(s.st<5&&a>=4.65){s.st=5;flip(s)}
  if(s.st<6&&a>=6.2){s.st=6;bump(1.1);p.done=true}
  if(s.st<7&&a>=7.4){s.st=7;pop(s.box,false);p.state='walk'}
  if(a>=7.8){s.p=null;continue}
  if(draw){if(p.hop&&now-p.hop<.6)p.bob-=16*Math.sin((now-p.hop)/.6*Math.PI);const[hx,hy]=headAt(p),half=(s.w||0)/2+12,x=Math.max(half,Math.min(W-half,hx));s.hx=hx;s.ty=hy-p.h*.085-15;let lift=0;for(const o of S)if(o!=s&&o.p&&o.t0<s.t0&&Math.abs(o.hx-hx)<330&&Math.abs(o.ty-s.ty)<46)lift=-44;s.ly+=(lift-s.ly)*Math.min(1,dt*8);
   s.tip.style.transform=`translate(${x.toFixed(1)}px,${(s.ty+s.ly).toFixed(1)}px)`;s.box.style.setProperty('--ax',(hx-x).toFixed(1)+'px');reach(s,a>=2.9&&a<3.1?2.89:a>=3.1?a-.2:a,hx,hy)}}
 if(comp){const L=[...$t(comp.d.line)],n=Math.ceil(Math.min(1,(now-comp.t0)/.9)*L.length);if(n!=comp.n){comp.n=n;ctxt.textContent=L.slice(0,n).join('')}}}
function loop(ms){if(!el.isConnected){raf=0;return}const dt=Math.min(.25,Math.max(0,(ms-last)/1000));last=ms;now+=dt;tick(dt,true);raf=requestAnimationFrame(loop)}
// Without movement: the street is run ahead to the moment a reminder is in the air, and held there.
function still(){if(!frozen){let i=0;for(;i<2400;i++){now+=1/60;tick(1/60,false);if(S.some(s=>s.p&&now-s.t0>3.5&&now-s.t0<3.56))break}frozen=true}tick(0,true)}
let ro=null;
const me={el,
 // Moves only while it can be seen.
 run(on){if(!on){if(raf)cancelAnimationFrame(raf);raf=0;return}if(!sheet){sheet=new Image;sheet.onload=()=>{paint();ready=true;el.classList.add('on');me.run(!!el.isConnected&&!document.hidden)};sheet.src='crowd.webp';return}if(!ready||raf)return;
  if(!ro&&window.ResizeObserver){ro=new ResizeObserver(()=>{size();if(calm)still()});ro.observe(el)}if(!W)size();if(calm)return still();last=performance.now();raf=requestAnimationFrame(loop)},
 theme(night){if(dark!=night){dark=night;if(ready){paint();if(calm&&W&&el.isConnected)still()}}},fit:()=>{if(el.isConnected&&W)size()}};return me;
})();
