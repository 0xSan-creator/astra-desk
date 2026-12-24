// Fictional inputs, one headline per half-hour. No external feeds.
const headlines=[
'BTC funds report fresh inflows','ETH validator exits surge',
'BTC exchange deposits rise','ETH settlement volume grows',
'BTC buying slows at open','ETH funds attract inflows',
'BTC demand rebounds','ETH bridge reports outage',
'BTC reserves decline','ETH fees ease after upgrade',
'BTC miners accelerate selling','ETH trading desks see outflows',
'BTC demand grows overseas','ETH settlement delays reported',
'BTC bids strengthen','ETH staking demand grows',
'BTC funds report outflows','ETH buyers return after dip',
'BTC liquidity improves','ETH congestion worsens',
'BTC bids weaken','ETH demand rebounds',
'BTC selling pressure rises','ETH funds report fresh inflows'
];
function parseStory(title,n){
 const words=title.toLowerCase().split(' ');
 const positive=['inflows','grows','rebounds','decline','ease','upgrade','strengthen','return','improves','fresh'];
 const negative=['exits','deposits','slows','outage','selling','outflows','delays','congestion','worsens','weaken'];
 const hits=words.filter(w=>positive.includes(w)||negative.includes(w));
 const tone=hits.reduce((s,w)=>s+(positive.includes(w)?1:-1),0);
 return {title,n:n*6,j:words[0]==='btc'?0:1,hits,tone:Math.tanh(.76*tone)}
}
const wire=headlines.map(parseStory);
function newsAt(n,j){
 const item=wire.filter(a=>a.j===j&&a.n<=n).at(-1);
 return item?item.tone*Math.max(0,1-(n-item.n)/12):0
}

'use strict';
const codes=['BTC','ETH'];
const seed=631223,pre=90,periods=144;
function simulation(useNews=true){
 let state=seed;
 function random(){state=(Math.imul(1664525,state)+1013904223)>>>0;return state/4294967296}
 const noise=()=>random()+random()+random()-1.5;
 const clamp=x=>Math.min(1,Math.max(0,x)),mean=a=>a.reduce((s,n)=>s+n,0)/a.length;
 const feeds=codes.map((name,j)=>{
   let p=[64000,3200][j],v=0,bars=[];
   for(let k=-pre;k<=periods*5;k++){
     const o=p,regime=.0013*Math.sin(k/18+j*1.41)+.0011*Math.cos(k/10-j*.87);
     v=.49*v+.003*noise()+regime*.48;
     if(random()<.024)v+=noise()*.018;
     p=o*(1+v);
     bars.push({o,c:p,h:Math.max(o,p)*(1+.002*random()),l:Math.min(o,p)*(1-.0004*random()),vol:.5+Math.abs(v)*185+.27*random(),buy:clamp(.5+v*37+noise()*.16),depth:.2+.8*random()})
   }
   return bars
 });
 function measure(b,i,j){
   const a=b.slice(i-19,i+1),last=a.slice(-5),price=b[i].c;
   const change=price/b[i-60].c-1,m5=price/b[i-5].c-1,m20=price/a[0].o-1;
   const buy=mean(last.map(q=>q.buy)),depth=mean(last.map(q=>q.depth));
   const vol=mean(last.map(q=>q.vol))/mean(a.map(q=>q.vol)),wiggle=mean(a.map(q=>(q.h-q.l)/q.o));
   const top=Math.max(...a.map(q=>q.h)),tail=Math.min(...a.map(q=>q.l));
   const tests=[.5+31*m5,.5+16*m20,.5+7*change,buy,vol*.62,depth,1-wiggle*65,(price-tail)/(top-tail),1-(b[i].h-price)*240/price,mean(a.map(q=>q.buy)),last.filter(q=>q.c>q.o).length/5,.5+24*(price/mean(a.map(q=>q.c))-1)].map(clamp);
   const tone=newsAt((i-pre)/5,j),base=mean(tests);
   return {j,price,change,vol,buy,tests,tone,base,score:clamp(base+(useNews?.17*tone:0)),votes:tests.filter(x=>x>=.5).length,depth}
 }
 const history=[],orders=[],calls=[],profits=codes.map(()=>0);
 let balance=50,active=null,wins=0;
 for(let n=0;n<=periods;n++){
   const i=pre+5*n;
   let close=null;
   if(active){
     let exit=feeds[active.j][i].c,stop=active.entry*.99;
     if(feeds[active.j].slice(i-4,i+1).some(b=>b.l<=stop))exit=stop;
     const net=active.size*(exit/active.entry-1-.002);
     close={...active,n,net,exit,reason:exit===stop?'Stop reached':'5 min exit'};
     balance+=net;profits[active.j]+=net;wins+=Number(net>0);orders.push(close);active=null
   }
   let rank=feeds.map((b,j)=>measure(b,i,j)).sort((a,b)=>b.score-a.score);
   const leader=rank[0],reason=useNews&&leader.tone<-.32?'News veto':leader.depth<.45?'Thin liquidity':leader.score<.61?'Weak score':leader.votes<8?'Split vote':'Momentum passed';
   if(n<periods){
     if(reason==='Momentum passed')active={j:leader.j,entry:leader.price,size:balance*.82,start:n};
     calls.push({n,j:leader.j,ok:!!active,reason,score:leader.score})
   }
   history.push({i,n,rank,active,close,balance,wins,profits:[...profits],fills:orders.length,passed:orders.length+Number(!!active)})
 }
 return {feeds,history,orders,calls}
}
const sim=simulation(),baseline=simulation(false);
if(typeof module!=='undefined')module.exports={...sim,codes,baseline,wire};
