// OpenAI mark via Lobe Icons. See CREDITS.md
const logoPath=new Path2D('M9.205 8.658v-2.26c0-.19.072-.333.238-.428l4.543-2.616c.619-.357 1.356-.523 2.117-.523 2.854 0 4.662 2.212 4.662 4.566 0 .167 0 .357-.024.547l-4.71-2.759a.797.797 0 00-.856 0l-5.97 3.473zm10.609 8.8V12.06c0-.333-.143-.57-.429-.737l-5.97-3.473 1.95-1.118a.433.433 0 01.476 0l4.543 2.617c1.309.76 2.189 2.378 2.189 3.948 0 1.808-1.07 3.473-2.76 4.163zM7.802 12.703l-1.95-1.142c-.167-.095-.239-.238-.239-.428V5.899c0-2.545 1.95-4.472 4.591-4.472 1 0 1.927.333 2.712.928L8.23 5.067c-.285.166-.428.404-.428.737v6.898zM12 15.128l-2.795-1.57v-3.33L12 8.658l2.795 1.57v3.33L12 15.128zm1.796 7.23c-1 0-1.927-.332-2.712-.927l4.686-2.712c.285-.166.428-.404.428-.737v-6.898l1.974 1.142c.167.095.238.238.238.428v5.233c0 2.545-1.974 4.472-4.614 4.472zm-5.637-5.303l-4.544-2.617c-1.308-.761-2.188-2.378-2.188-3.948A4.482 4.482 0 014.21 6.327v5.423c0 .333.143.571.428.738l5.947 3.449-1.95 1.118a.432.432 0 01-.476 0zm-.262 3.9c-2.688 0-4.662-2.021-4.662-4.519 0-.19.024-.38.047-.57l4.686 2.71c.286.167.571.167.856 0l5.97-3.448v2.26c0 .19-.07.333-.237.428l-4.543 2.616c-.619.357-1.356.523-2.117.523zm5.899 2.83a5.947 5.947 0 005.827-4.756C22.287 18.339 24 15.84 24 13.296c0-1.665-.713-3.282-1.998-4.448.119-.5.19-.999.19-1.498 0-3.401-2.759-5.947-5.946-5.947-.642 0-1.26.095-1.88.31A5.962 5.962 0 0010.205 0a5.947 5.947 0 00-5.827 4.757C1.713 5.447 0 7.945 0 10.49c0 1.666.713 3.283 1.998 4.448-.119.5-.19 1-.19 1.499 0 3.401 2.759 5.946 5.946 5.946.642 0 1.26-.095 1.88-.309a5.96 5.96 0 004.162 1.713z');
function knot(x,y,r){
 g.save();g.translate(x-r,y-r);g.scale(r/12,r/12);g.fillStyle='#fffafa';g.fill(logoPath,'evenodd');g.restore()
}
const gold='#ffbf8f',orchid='#deabe4',flame='#ff8278';
function halo(t){
 g.save();g.globalCompositeOperation='lighter';
 for(let k=0;k<440;k++){
  const a=k*2.39996+t*.13,span=177+20*sin(3*a+t*.97)+11*sin(8*a+t*.29)+(17+12*sin(a*2))*sin(k*29);
  let x=span*cos(a),y=span*sin(a),c=sin(a*3-t*.63)>.23?gold:cos(a)>.25?ice:orchid;
  let o=.28+.26*sin(t*3+k*18);
  if(k%8===0)light(x,y,32,c,o*.32);dot(x,y,.45+(k%13)/15,rgba(c,o))
 }
 g.restore()
}
function table(v){
 const {s,clock}=v,focus=s.rank[0];
 label('Market rankings',17,25,22);m('SPOT  /  5 MIN',504,25,16,haze,'right');
 rect(1,48,520,34,'#1a1b27');
 ['Pair','1h %','Buys','News','Score','Trend'].forEach((q,i)=>label(q,[16,154,227,307,392,456][i],65,15,haze,i===0?'left':i===5?'center':'right',600));
 s.rank.forEach((a,k)=>{
  const y=108+51*k,c=col(a.change);
  if(!k){rect(1,y-25,520,50,gradient(0,0,490,0,[[0,'#513126'],[1,'#141420']]));rect(1,y-25,4,50,gold)}
  seg(2,y+25,520,y+25,edge);
  badge(a.j,24,y,12);label(codes[a.j],42,y,17,!k?gold:snow);
  m(percent(a.change),154,y,16,c,'right',600);m(Math.round(a.buy*100)+'%',227,y,16,snow,'right');
  m(sgn(a.tone),307,y,16,col(a.tone),'right',600);m(a.score.toFixed(2),392,y,19,!k?gold:snow,'right',600);
  spark(sim.feeds[a.j].slice(s.i-30,s.i+1).map(b=>b.c),405,y-12,98,24,c,true)
 });
 label('News signals',16,214,22);m('DEMO FEED',505,214,16,peach,'right',700);
 const news=wire.filter(b=>b.n<=s.n).slice(-3).reverse();
 news.forEach((b,k)=>{
   const y=243+k*78,c=b.tone>0?ice:hot;
   rect(7,y-4,508,72,rgba(c,k?.037:.094),6);
   rect(7,y-4,3,72,c,2);
   badge(b.j,33,y+30,16);m(time(b.n*5),64,y+12,15,haze);
   m(b.j?'ETH  /  FLOW':'BTC  /  FLOW',139,y+12,15,k?haze:gold,'left',600);
   rect(368,y,133,24,rgba(c,.13),4);
   m((b.tone>0?'BULL ':'BEAR ')+sgn(b.tone),435,y+12,16,c,'center',700);
   label(b.title,64,y+44,19,k?haze:snow,'left',600)
 });
 if(news.length<3){
   let y=353+78*(news.length-1);m('Monitoring BTC and ETH headlines',20,y,18,haze);m('Next update  '+time(news.length*30),20,y+30,16,ice)
 }
 seg(11,477,510,477,edge);m(codes[focus.j]+'   '+focus.votes+'/12 VOTES',15,498,16,snow,'left',600);
 m('NEWS '+(focus.tone<-.32?'VETO':focus.tone>0?'BOOST':focus.tone===0?'FLAT':'DRAG'),505,498,16,focus.tone>0?ice:focus.tone===0?haze:hot,'right',700)
}
function topbar(v,w){
 const {t,s,clock}=v;
 light(122,44,185,peach,.11,.64);light(468,45,185,lav,.07,.61);
 rect(21,16,96,96,'#423a42',24);rect(23,18,92,92,'#171519',22);knot(69,64,34);
 label('ChatGPT Astra 6.3',138,49,37,snow);
 label('Trading Desk',468,49,37,gold);
 dot(145,94,4.5,ice);m('@0_xSan',159,94,17,snow);m('START $50.00',256,94,17,haze);m(time(clock)+':'+two(Math.floor(clock%1*60)),396,94,18,white);
 let on=typeof navigator!=='undefined'&&navigator.onLine;
 dot(515,94,4,on?'#84ebd7':gold);m(on?'NET ONLINE':'LOCAL',527,94,15,on?'#84ebd7':gold);
 rect(649,77,95,34,'#412a25',5);m('DEMO',697,94,24,gold,'center',700,1);
 m('BALANCE',1174,20,16,haze,'right');if(s.close)m(usd(s.close.net),1075,20,17,col(s.close.net),'right',600);
 label('$'+fmt(s.balance),1175,61,52,gold,'right');
 m('Net '+usd(s.balance-50)+'  ·  '+s.fills+' trades  ·  '+s.wins+'W '+(s.fills-s.wins)+'L',1175,104,17,snow,'right');
 seg(17,129,1183,129,edge)
}
