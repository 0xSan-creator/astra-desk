function outcome(w,h,v){
 const {run,r}=v;slab(0,0,w,h);lab('75 CALLS  /  FIXED PAYOUT',18,23,pale,'left',16);
 mono(run.feed,w-18,23,17,smoke,'right',600);
 const dx=(w-36)/75,base=h*.518;
 seg(17,base,w-17,base,steel);
 for(let i=0;i<75;i++){
  let row=run.rows[i],c=tint(row.ticket),dy=-row.ticket*h*.045;
  let x=18+i*dx;
  if(i<r.id)rect(x,Math.min(base,base+dy),dx*.68,Math.abs(dy),c,1);
  else rect(x,base-2,dx*.68,4,'#303644');
  if(i===r.id-1){light(x,base+dy,21,c,.83);dot(x+dx*.33,base+dy,2.5,white)}
 }
 mono(r.success+' RIGHT',18,h-16,16,sky,'left',600);mono((r.id-r.success)+' WRONG',w-18,h-16,16,amber,'right',600)
}
function compare(w,h,v){
 let {r,run,rows}=v;slab(0,0,w,h);
 const fs=w<550?18:19;
 lab('SAME CALLS  /  TWO PAYOUTS',18,24,pale,'left',16);
 let x1=w*.639,x2=w-18;
 mono('FIXED $5',x1,58,fs,lav,'right',600);mono('ASTRA 40x',x2,58,fs,blue,'right',600);
 const best=(k,fn)=>pnl(fn(...rows.map(q=>q[k])));
 let data=[['Start',dollar(100),dollar(100)],['Wins / taken',r.success+' / '+r.id,r.wins+' / '+r.executions],['Largest gain',best('ticket',Math.max),best('pnl',Math.max)],['Largest loss',best('ticket',Math.min),best('pnl',Math.min)],['Balance',dollar(r.fixed),dollar(r.equity)]];
 let dy=(h-75)/5;
 data.forEach(([k,a,b],i)=>{
  let Y=72+dy*(i+.5),last=i===4;
  if(last)rect(8,Y-dy*.5,w-16,dy-2,'#171c29',4);
  else seg(16,Y-dy*.5,w-16,Y-dy*.5,'#1a1e28');
  txt(k,18,Y,fs,last?white:smoke,'left',last?600:500);
  for(let [j,m] of [a,b].entries()){
   let c=i===2||i===3?m.startsWith('−')?amber:sky:last?tint((j?r.equity:r.fixed)-100):white;
   mono(m,j?x2:x1,Y,last?fs+6:fs+1,c,'right',600)
  }
 })
}
function chartPath(arr,x,y,w,h,lo,hi,color,area=false,markers=null){
 const X=j=>x+w*j/Math.max(1,arr.length-1),V=n=>y+h-(n-lo)/(hi-lo||1)*h;
 g.save();g.beginPath();g.moveTo(X(0),V(arr[0]));
 for(let j=1;j<arr.length;j++)g.lineTo(X(j),V(arr[j]));
 g.lineWidth=2.3;g.strokeStyle=color;g.lineJoin='round';g.stroke();
 if(area){g.lineTo(x+w,y+h);g.lineTo(x,y+h);g.closePath();g.fillStyle=gradient(x,y,x,y+h,[[0,rgba(color,.29)],[1,rgba(color,0)]]);g.fill()}
 if(markers)for(let j=1;j<arr.length;j++){
  let r=markers[j-1],c=r.gate==='STOP'?lav:tint(r.side),t=r.side;
  let xx=X(j),yy=V(arr[j])+t*9;
  g.beginPath();g.moveTo(xx,yy-4*t);g.lineTo(xx-4,yy+3*t);g.lineTo(xx+4,yy+3*t);g.closePath();g.fillStyle=c;g.fill()
 }
 light(x+w,V(arr.at(-1)),19,color,.8);dot(x+w,V(arr.at(-1)),3,white);g.restore()
}
function grid(x,y,w,h){
 for(let i=0;i<5;i++)seg(x,y+h*i/4,x+w,y+h*i/4,'#242938',1,[3,5])
}
function underlying(w,h,v){
 let {r,rows}=v;slab(0,0,w,h);lab('INDEX  /  ENTRY MAP',18,23,pale,'left',16);
 mono(fmt(r.close),w-16,24,22,white,'right',600);
 let arr=[rows[0].open,...rows.map(q=>q.close)],lo=Math.min(...arr),hi=Math.max(...arr);
 grid(18,54,w-39,h-99);
 chartPath(arr,19,62,w-44,h-115,lo,hi,'#d7dced',false,rows);
 mono('▲ LONG',18,h-20,16,sky,'left',600);mono('▼ SHORT',106,h-20,16,amber,'left',600);
 mono(clock(r.minute+5),w-19,h-20,17,smoke,'right')
}
function focusBar(w,h,v){
 const q=v.rows.reduce((a,b)=>Math.abs(b.move)>Math.abs(a.move)?b:a);
 slab(0,0,w,h);lab('BIGGEST MOVE  /  '+clock(q.minute),18,24,pale,'left',16);
 const a=q.points,c=tint(q.move),x=w*.64;
 grid(19,61,x-45,h-103);
 chartPath(a,19,65,x-45,h-114,Math.min(...a),Math.max(...a),c,true);
 mono('OPEN',19,h-20,15,smoke);mono('+5 MIN',x-26,h-20,15,smoke,'right');
 for(let [j,[s,m,n]] of [['INDEX',move(q.move),q.move],['FIXED',pnl(q.ticket),q.ticket],['ASTRA',pnl(q.pnl),q.pnl]].entries()){
  const y=47+j*(h-51)/3;mono(s,x+10,y,14,smoke);mono(m,x+10,y+24,w<535?23:27,tint(n),'left',600)
 }
}
function journal(w,h,v,fixed=false){
 const {r,rows}=v;slab(0,0,w,h);
 lab(fixed?'SIGNAL FEED':'ASTRA TRADES',18,24,pale,'left',16);
 mono(fixed?'SIM-06':'40x  /  '+r.executions+' TAKEN',w-18,24,16,fixed?lav:sky,'right',600);
 const X=[17,w*.145,w*.34,w*.71,w-17];
 ['#','TIME',fixed?'CALL':'SIDE',fixed?'PRICE':'MOVE','P&L'].forEach((k,j)=>mono(k,X[j],54,15,faint,j>2?'right':'left',600));
 const n=Math.max(4,Math.floor((h-71)/28)),dy=(h-75)/n;
 rows.slice(-n).reverse().forEach((q,j)=>{
  const y=68+(j+.5)*dy,off=!fixed&&q.gate==='STOP',p=fixed?q.ticket:q.pnl;
  if(j===0)rect(9,y-dy*.5,w-18,dy,rgba(off?lav:tint(p),.105),3);
  let vals=[two(q.id),clock(q.minute),fixed?q.side>0?'UP':'DOWN':off?'STOP':q.side>0?'LONG':'SHORT',fixed?q.quote+'¢':move(q.move),off?'SKIP':pnl(p)];
  vals.forEach((m,k)=>mono(m,X[k],y,w<505?16:19,off?lav:k===0?faint:k===2?tint(q.side):k===4?tint(p):j===0?white:smoke,k>2?'right':'left',k===4?600:500))
 })
}
function modules(w,h,v){
 const {r,run}=v;
 slab(0,0,w,h);lab('ASTRA 6.3  /  FIVE AGENTS',18,24,pale,'left',16);
 mono('PAPER ONLY',w-16,24,15,lav,'right',600);
 const off=r.gate==='STOP';
 const data=[['Scout','Scan 9 feeds',run.complete+' complete'],['Filter','Reject two-sided calls',run.feed],['Replay','Settle each 5m call',r.id+' / 75'],['Risk',noStop?'Bypass drawdown stop':'Stop at 85% drawdown',off?'STOP':pc(r.drawdown)],['Mirror','Record paper fills',off?(r.id-r.executions)+' skipped':r.executions+' fills']];
 const dy=(h-50)/5;
 data.forEach(([m,a,b],j)=>{
 let y=45+dy*(j+.5),c=off&&j>=3?amber:sky,highlight=off?j===3:j===Math.floor(v.t*2.1)%5;
 if(highlight)rect(9,y-dy*.48,w-18,dy*.95,rgba(c,.1),3);
 dot(27,y,9,rgba(c,.2));dot(27,y,highlight?5:3,c);
 mono(m.toUpperCase(),48,y,17,c,'left',600,.45);txt(a,138,y,17,pale);
 mono(b,w-18,y,17,highlight?c:white,'right',600)
 })
}
