const marks=[ [0,9],[2,15],[3.5,20],[4.8,21],[8.4,40],[9.8,41],[12,53],[13.4,54],[15.6,61],[18.5,62],[21,71],[22.1,72],[22.8,73],[23.5,74],[24,75],[26.5,75],[28,75] ];
function viewAt(t){
 let a=marks.findIndex((v,k)=>k&&t<=v[0]);if(a<1)a=1;
 let [l,m]=marks[a-1],[u,n]=marks[a],pos=m+(n-m)*(t-l)/(u-l);
 if(previewId)pos=previewId+.5;
 let id=clamp(Math.floor(pos+.000001),1,75),run=getRun(),rows=run.rows.slice(0,id);
 chosen=id;
 return {r:rows.at(-1),run,rows,t,phase:pos%1}
}
function accountLane(w,h,v,leveraged){
 const {rows,r}=v,key=leveraged?'equity':'fixed',col=leveraged?amber:sky;
 const balance=r[key],count=leveraged?r.executions:r.id,hits=leveraged?r.wins:r.success;
 slab(0,0,w,h,rgba(col,.48),'#080a10');
 lab(leveraged?'02   /   ASTRA 40x':'01   /   FIXED $5',21,26,col,'left',19);
 mono('$100 START',w-20,26,17,smoke,'right',600,.9);
 mono(dollar(balance),18,81,59,white,'left',700);
 mono(move(balance/100-1),w-20,80,28,tint(balance-100),'right',600);
 let points=[100,...rows.map(q=>q[key])],lo=Math.min(...points,91),hi=Math.max(...points,109);
 let x=22,y=127,hh=h-199,ww=w-46;
 grid(x,y,ww,hh);
 seg(x,y+hh*(hi-100)/(hi-lo),x+ww,y+hh*(hi-100)/(hi-lo),rgba(col,.32),1.5,[5,6]);
 chartPath(points,x,y,ww,hh,lo,hi,col,true);
 mono(hits+' W   '+(count-hits)+' L',21,h-31,21,white,'left',600);
 mono(leveraged?'DD '+pc(r.drawdown):'HIT '+pc(hits/count),w-21,h-31,20,col,'right',600)
}
function header(w,v){
 let {r,run}=v,compact=w<1500;
 mark(48,43,30,sky);
 txt('Astra 6.3',93,33,34,white,'left',700);
 mono('SPLIT SIGNAL',273,34,23,lav,'left',600,1.4);
 mono('@0_xSan    /    PAPER REPLAY',94,65,16,smoke,'left',500,1);
 const center=w*.5;
 mono('75 CALLS   /   TWO PAYOUTS',center,33,compact?22:27,white,'center',600,1);
 mono('18:00  →  08:00    /    5-MINUTE WINDOWS',center,65,16,smoke,'center',500,.75);
 if(!compact){
   mono('FEED',563,28,15,faint,'left',600,1);mono(run.feed,563,55,25,white,'left',600);
   mono('AGENTS',1311,28,15,faint,'left',600,1);mono('05',1311,55,25,sky,'left',600);
 }
 mono('CALL',w-397,27,15,smoke,'left',600,1);mono(two(r.id)+' / 75',w-397,55,27,white,'left',600);
 tag(w-241,43,222,'SIMULATED',lav,28);
 rect(0,89,w,26,'#10131c');
 g.save();g.beginPath();g.rect(0,89,w,26);g.clip();
 const end=w-12-290*v.phase;
 for(let j=0;j<9;j++){
  const i=r.id-j-1;if(i<0)break;
  const row=run.rows[i],x=end-j*290-220,cut=row.gate==='STOP';
  if(x<12)break;
  mono(clock(row.minute),x,103,16,smoke);mono(row.side>0?'UP':'DOWN',x+66,103,16,tint(row.side),'left',600);
  mono(cut?'STOP':pnl(row.pnl),x+146,103,17,cut?lav:tint(row.pnl),'left',600);
  seg(x+249,94,x+249,110,steel)
 }
 g.restore()
}
function tile(fn,x,y,w,h,v,mode=false){g.save();g.translate(x,y);fn(w,h,v,mode);g.restore()}
function render(t){
 let {width:w,height:h}=canvas,v=viewAt(t);
 rect(0,0,w,h,'#030407');header(w,v);
 if(!portrait){
  tile(accountLane,14,126,514,279,v);
  tile(accountLane,1392,126,514,279,v,true);
  tile(journal,14,416,514,333,v,true);
  tile(journal,1392,416,514,333,v);
  tile(mainFlow,539,126,842,623,v);
  tile(focusBar,14,760,514,253,v);
  tile(modules,539,760,842,253,v);
  tile(compare,1392,760,514,253,v)
 }else{
  tile(accountLane,14,126,652,264,v);
  tile(accountLane,678,126,652,264,v,true);
  tile(mainFlow,14,402,771,667,v);
  tile(outcome,797,402,533,157,v);
  tile(compare,797,570,533,256,v);tile(focusBar,797,837,533,232,v);
  tile(journal,14,1080,652,230,v,true);tile(journal,678,1080,652,230,v);
  tile(modules,14,1321,652,244,v);tile(underlying,678,1321,652,244,v)
 }
}

function controls(t){
 const w=canvas.width,h=canvas.height,y=h-32;
 const button=(id,x,width,caption,col)=>{
  let el=$(id);
  Object.assign(el.style,{left:x/w*100+'%',top:(y-21)/h*100+'%',width:width/w*100+'%',height:42/h*100+'%'});
  rect(x,y-18,width,36,rgba(col,.09),5);
  mono(caption,x+width*.5,y+1,17,col,'center',600)
 };
 button('play',14,84,playing?'Pause':'Play',pale);
 button('view',109,122,portrait?'Landscape':'Portrait',pale);
 button('risk',w-477,169,noStop?'STOP OFF':'STOP 85%',noStop?amber:sky);
 button('fee',w-297,173,noCost?'NO COSTS':'2 bp / SIDE',noCost?amber:lav);
 button('full',w-113,99,'Expand',pale);
 const X=257,Y=w-660;
 seg(X,y,Y,y,steel,4);seg(X,y,mix(X,Y,t/T),y,lav,4);
 for(let q of [3.5,8.4,12,15.6,22.1])seg(mix(X,Y,q/T),y-5,mix(X,Y,q/T),y+5,smoke,1.4);
 dot(mix(X,Y,t/T),y,5,white);
 mono('0:'+two(Math.floor(t))+' / 0:28',w-505,y,18,smoke,'right');
 Object.assign($('seek').style,{left:X/w*100+'%',top:(y-20)/h*100+'%',height:40/h*100+'%',width:(Y-X)/w*100+'%'});
 $('seek').value=t
}
const frozen=document.createElement('canvas');
function fit(){
 const w=portrait?1344:1920,h=portrait?1632:1080;
 canvas.width=frozen.width=w;canvas.height=frozen.height=h;
 let k=Math.min(innerWidth/w,innerHeight/h);
 $('surface').style.width=k*w+'px';$('surface').style.height=k*h+'px'
}
function frame(t){
 render(t);
 if(t>26.5){
   const x=Math.floor(canvas.width*ease((t-26.5)/1.42));
   let b=frozen.getContext('2d');b.drawImage(canvas,0,0);
   render(0);
   if(x<canvas.width){g.drawImage(frozen,x,0,canvas.width-x,canvas.height,x,0,canvas.width-x,canvas.height);seg(x,0,x,canvas.height,sky,1.5);rect(x-63,0,63,canvas.height,gradient(x-63,0,x,0,[[0,'#90c4ff00'],[1,'#90c4ff2e']]))}
 }
 controls(t>=27.92?0:t)
}
let clockOrigin=0;
function seek(t,pick=0){previewId=pick;now=clamp(t,0,T);clockOrigin=performance.now()-now*1000;frame(now)}
function toggle(){playing=!playing;seek(now===T?0:now)}
function tick(ts){if(playing&&ts>clockOrigin){now=((ts-clockOrigin)/1000)%T;frame(now)}requestAnimationFrame(tick)}
function resize(){fit();frame(now)}
$('risk').onclick=()=>{noStop=!noStop;frame(now)};
$('fee').onclick=()=>{noCost=!noCost;frame(now)};
$('view').onclick=()=>{portrait=!portrait;resize()};
$('play').onclick=toggle;
$('full').onclick=()=>{if(document.fullscreenElement)document.exitFullscreen();else document.documentElement.requestFullscreen?.().catch(()=>{})};
$('seek').oninput=e=>{playing=false;seek(+e.currentTarget.value)};
window.addEventListener('resize',resize);
window.addEventListener('keydown',e=>{
 if(e.key===' '&&e.target.tagName!=='BUTTON'){e.preventDefault();toggle()}
 if(['ArrowLeft','ArrowRight'].includes(e.key)){e.preventDefault();playing=false;seek(now+(e.key==='ArrowLeft'?-.25:.25))}
 if(/^[1-5]$/.test(e.key)){playing=false;seek([1,9,13,17,25][+e.key-1])}
 const key={v:'view',c:'fee',d:'risk',f:'full'}[e.key];if(key)$(key).onclick();
 if(e.key==='Home'){playing=false;seek(0)}
});
let dial=null;
function selectCall(id){
 id=clamp(id,1,75);
 playing=false;
 // The replay opens in progress. Earlier ledger rows can be inspected while paused.
 if(id<marks[0][1]){
   seek(0,id);return
 }
 const k=marks.findIndex((m,i)=>i>0&&m[1]>id);
 if(k<1){seek(25);return}
 const [a,b]=marks[k-1],[c,d]=marks[k];
 seek(a+(c-a)*(id+.5-b)/(d-b))
}
let previewId=0,chosen=0;
canvas.onclick=e=>{
 if(!dial)return;
 const box=canvas.getBoundingClientRect();
 let x=(e.clientX-box.left)*canvas.width/box.width-dial.x;
 let y=(e.clientY-box.top)*canvas.height/box.height-dial.y;
 let distance=Math.hypot(x,y)/dial.r;
 if(distance<.72||distance>1.12)return;
 selectCall(1+Math.floor(((Math.atan2(y,x)+PI/2+tau)%tau)*75/tau))
};
window.addEventListener('keydown',e=>{
 if(e.key==='['||e.key===']')selectCall(chosen+(e.key==='['?-1:1))
});

const params=new URLSearchParams(location.search);
portrait=params.has('portrait')||innerWidth<innerHeight;
playing=!params.has('t')&&!matchMedia('(prefers-reduced-motion: reduce)').matches;
window.renderAt=(t,vertical=false)=>{playing=false;if(portrait!==vertical){portrait=vertical;fit()}seek(t);return canvas};
fit();seek(+params.get('t')||0);requestAnimationFrame(tick)
