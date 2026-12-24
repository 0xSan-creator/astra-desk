function bottom(v,w){
 const {s,clock}=v,a=sim.calls[Math.min(s.n,143)],q=s.active;
 const action=q?'BUY':s.n===144?'DONE':'BLOCK',c=q?ice:s.n===144?lav:hot;
 const d=(w-243)/2;
 card(0,0,220,340,()=>{
   m('ASTRA VERDICT',15,25,17,snow);
   rect(11,43,198,56,c,9);label(action,110,70,28,black,'center',800);
   badge(a.j,26,123,12);m(codes[a.j],48,124,19,white,'left',700);
   m(s.n===144?'Session closed':a.reason,15,151,15,haze);
   rect(11,173,198,148,edge,8);rect(12,174,196,146,bg,7);m(q?'POSITION':'LAST EXIT',23,196,15,ice,'left',600,2);
   let order=q||sim.orders[s.fills-1];
   if(order){
    let ret=sim.feeds[order.j][pre+Math.floor(clock)].c/order.entry-1;
    [['Pair',codes[order.j]],['Entry',order.entry.toFixed(2)],[q?'Move':'P&L',q?percent(ret):usd(order.net)]].forEach(([k,b],i)=>{
     m(k,23,222+i*26,15);m(b,197,222+i*26,16,i===2?col(q?ret:order.net):white,'right',600)
    });
    rect(22,297,174,5,edge,3);rect(22,297,174*(q?clock/5-s.n:1),5,c,3)
   }
 });
 for(let l=0;l<2;l++)card(231+l*(d+12),0,d,216,()=>{
   label(l?'Trade log':'Signal log',15,23,20);
   let list=l?sim.orders.slice(0,s.fills):sim.calls.slice(0,s.n+1);
   if(!list.length){m('Scanning the opening window',17,91,18,haze);m('First exit possible at 07:05',17,123,17,ice)}
   m(list.length+' EVENTS',d-13,23,14,haze,'right');
   list.slice(-3).reverse().forEach((b,k)=>{
    const y=46+k*55,cc=l?col(b.net):b.ok?ice:hot;
    rect(5,y,d-10,51,rgba(cc,k?.04:.14),3);rect(5,y,3,51,rgba(cc,k?.42:1));
    m(time(b.n*5),15,y+14,15,snow);
    rect(71,y+4,58,21,cc,4);m(l?(b.net>0?'SELL':'LOSS'):b.ok?'BUY':'BLOCK',100,y+15,14,black,'center',700);
    badge(b.j,151,y+15,10);m(codes[b.j],169,y+16,16,snow,'left',600);
    m(l?usd(b.net):'score '+b.score.toFixed(2),d-14,y+15,16,cc,'right',600);
    line([[18,y+31],[18,y+37],[24,y+37]],gray,1.3);m(b.reason,31,y+37,15,haze)
   })
 });
 card(231,226,d,114,()=>{
   m('SAME MARKET   /   NEWS TEST',15,18,16,snow,'left',600);
   for(let j=0;j<2;j++){
     let q=(j?baseline:sim).history[s.n],c=j?lav:gold;
     m(j?'Filter off':'Filter on',16,49+j*38,18,c);
     m('$'+fmt(q.balance),d-15,49+j*38,21,c,'right',700);
     spark([50,...(j?baseline:sim).history.slice(0,s.n+1).map(q=>q.balance)],145,38+j*38,d-277,22,c)
   }
 });
 card(243+d,226,d,114,()=>{
   let best=Math.max(0,...sim.orders.slice(0,s.fills).map(q=>q.net));
   [['Win rate',(100*s.wins/(s.fills||1)).toFixed(1)+'%'],['Best trade',usd(best)],['Growth',(s.balance/50).toFixed(2)+'x']].forEach(([k,b],i)=>{
    m(k,13,24+i*32,16);m(b,d*.47,24+i*32,16,ice,'right',600)
   });
   seg(d*.5,11,d*.5,103,edge);m('NET P&L',d*.54,18,15,snow);m(usd(s.balance-50),d*.54,46,23,ice,'left',700);
   spark([50,...sim.history.slice(0,s.n+1).map(b=>b.balance)],d*.54,64,d*.42,37,ice,true)
 })
}
