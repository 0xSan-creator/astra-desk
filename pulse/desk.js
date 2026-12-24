function runner(x,y,t,i,c){
 g.save();g.translate(x,y);
 let k=t*15+i*2.5,f=sin(k),lift=cos(k);
 for(let d of [-1,1]){
   let u=d*f,foot=u*13-3,fy=-1-Math.max(0,lift*d)*9;
   line([[0,-18],[u*6+3,-10-Math.max(0,d*lift)*6],[foot,fy],[foot+4,fy]],d>0?snow:haze,2.6);
   line([[2,-27],[-u*9,-21],[-u*13+1,-26+3*u]],d>0?c:gray,2.5)
 }
 line([[0,-17],[3,-29]],snow,4);
 rect(-4,-25,8,7,c,2);
 g.translate(4,-36+Math.abs(f)*2);g.rotate(.11*f);
 light(0,0,21,c,.38);rect(-11,-10,22,20,c,7);rect(-7,-6,18,12,'#08101f',5);
 rect(-3,-3,3,6,white,1);rect(4,-3,3,6,white,1);seg(-4,-10,-6,-15,c,1.5);dot(-6,-15,2.3,c);
 g.restore()
}
function race(v){
 const {t,s}=v;
 rect(0,0,521,116,gradient(0,0,0,116,[[0,'#202736'],[1,'#090e18']]));
 for(let j=-1;j<7;j++){
  let x=j*112-(t*190%112);line([[x,2],[x+15,16],[x+109,16],[x+94,2]],'#111722',1,true);
  seg(x+20,7,x+74,7,ice,2);light(x+47,8,48,ice,.28,.24);
  for(let l=0;l<3;l++)line([[x+8*l,46],[x+8*l+8,54],[x+8*l,62]],'#2c3444',3)
 }
 let p=570-(t*171%642);
 seg(0,96,522,96,'#7790a7',1.7);
 for(let q=0;q<24;q++)line([[q*27-t*180%27,101],[q*27-t*180%27-8,112]],'#303e52',12);
 for(let j=0;j<2;j++){let x=p+j*17;line([[x-8,95],[x,78],[x+8,95]],peach,1,true);light(x,90,23,peach,.36)}
 for(let i=0;i<8;i++){
   let x=28+i*64+sin(t*2+i)*8+sin(3*t+i*8)*5;
   let lift=33*Math.max(0,1-((x-p-8)/54)**2);
   const c=[ice,lav,peach,ice,snow,lav,ice,peach][i];seg(x-30,72-lift,x-17,72-lift,rgba(c,.4),1.6);
   runner(x,95-lift-Math.abs(cos(t*15+i*2.5))*3,t,i,c);
   if(lift<8&&(i===2||i===6)){let f=i===2?0:1,y=37-lift;rect(x-14,y-11,32,15,f?lav:ice,3);m(codes[s.rank[f].j],x+2,y-3,12,black,'center',700)}
 }
}
function stats(v,w){
 const {s}=v,d=w/5;
 rect(0,0,w,90,'#10131c');
 let values=[wire.filter(b=>b.n<=s.n).length+' / 24','12 / 12',s.passed,Math.min(s.n+1,144)-s.passed,s.rank[0].votes+' / 12'];
 ['HEADLINES','AGENTS','PASSED','BLOCKED','CONSENSUS'].forEach((title,i)=>{
   let x=i*d+20;
   if(i)seg(i*d,15,i*d,76,edge);
   m(title,x,24,16,haze);label(values[i],x,61,31,[gold,white,ice,hot,lav][i])
 })
}
function candles(v,a,w,h){
 const {s,clock}=v,j=a.j;
 const end=pre+Math.floor(clock),count=w>650?79:60,start=end-count+1;
 const tape=sim.feeds[j],bars=tape.slice(start,end+1);
 const lo=Math.min(...bars.map(b=>b.l)),hi=Math.max(...bars.map(b=>b.h)),left=18,right=w-92,dx=(right-left)/count;
 const y=p=>h-95-(p-lo)/(hi-lo)*(h-203);
 const x=i=>left+dx*(i+.5);
 const last=bars.at(-1).c,trend=last/tape[end-60].c-1,c=col(trend);
 badge(j,27,25,14);label(codes[j]+' / USD',50,24,20);
 m('1m',175,25,15);m(last.toFixed(2),212,25,17,snow);
 let active=s.active?.j===j;
 dot(w-209,25,4,active?ice:haze);m(active?'HOLDING':'WATCH',w-197,25,15,active?ice:haze);
 m(percent(trend),w-14,26,21,c,'right',700);
 seg(0,50,w,50,edge);
 for(let k=0;k<=4;k++){
   let p=mix(lo,hi,k/4),yy=y(p);
   seg(10,yy,w-10,yy,'#1e2531');if(Math.abs(yy-y(last))>18)m(p.toFixed(2),w-12,yy,13,gray,'right')
 }
 for(let k=0;k<=4;k++){let i=Math.round(k*(count-1)/4);seg(x(i),66,x(i),h-34,'#181e29');m(time(start+i-pre),Math.max(29,x(i)),h-16,14,haze,'center')}
 const vol=Math.max(...bars.map(b=>b.vol));
 for(let [len,cl] of [[7,'#f1d3ae'],[18,'#b4a6ec']]){
   line(bars.map((b,i)=>[x(i),y(tape.slice(start+i-len+1,start+i+1).reduce((a,b)=>a+b.c,0)/len)]),rgba(cl,.69),1.25)
 }
 bars.forEach((b,i)=>{
   let xx=x(i),cc=col(b.c-b.o),fh=34*b.vol/vol;
   seg(xx,y(b.l),xx,y(b.h),cc,1.3);
   rect(xx-dx*.33,Math.min(y(b.o),y(b.c)),dx*.66,Math.max(1.8,Math.abs(y(b.o)-y(b.c))),cc,.65);
   rect(xx-dx*.34,h-34-fh,dx*.68,fh,rgba(cc,.5))
 });
 const yy=y(last);seg(10,yy,right+4,yy,rgba(c,.6),1,[4,4]);light(x(count-1),yy,18,c,.77);dot(x(count-1),yy,3,white);
 rect(right+2,yy-11,84,22,c,4);m(last.toFixed(2),right+44,yy+1,15,black,'center',700);
 let trades=sim.orders.filter(q=>q.j===j&&q.n<=s.n&&pre+q.n*5>=start+3);
 let prev=-100;
 for(let q of trades.slice(-5)){
   let b=pre+q.n*5-start,u=x(b);if(u-prev<68||u<38)continue;prev=u;
   let z=clamp(y(q.exit)-34,72,h-90),cc=col(q.net);seg(u,z+10,u,y(q.exit),cc);dot(u,y(q.exit),3,white);
   rect(u-32,z-10,64,20,cc,4);m(usd(q.net),u,z,14,black,'center',700);
   if(b>=7){let h1=y(q.entry);dot(x(b-5),h1,3.5,peach);m('BUY',x(b-5),h1+15,13,peach,'center',700)}
 }
}
