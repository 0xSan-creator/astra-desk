const duration=28;
const stops=[[0,0],[.62,0],[9,360],[11,375],[18.6,620],[21.6,635],[23.1,650],[25.8,720],[28,720]];
function view(t){
 const k=stops.findIndex(([sec],i)=>i&&sec>=t),[u,a]=stops[k-1],[w,b]=stops[k];
 const clock=Math.min(720,a+(b-a)*(t-u)/(w-u)+1e-8),s=sim.history[Math.floor(clock/5)];
 return {t,clock,s,focus:s.rank[0]}
}
function draw(t){
 const v=view(t);rect(0,0,1200,1664,'#060508');
 topbar(v,1200);
 card(18,144,630,642,()=>radar(v));card(660,144,522,519,()=>table(v));card(660,671,522,115,()=>race(v));
 g.save();g.translate(18,800);stats(v,1164);g.restore();
 for(let j=0;j<2;j++)card(18+588*j,902,576,390,(a,b)=>candles(v,{j},a,b));
 g.save();g.translate(18,1304);bottom(v,1164);g.restore()
}
function renderAt(t){
 t=((t%duration)+duration)%duration;
 draw(t);
 if(t>27.38){
   const x=1200*ease((t-27.38)/.58);
   g.save();g.beginPath();g.rect(0,0,x,1664);g.clip();draw(0);g.restore();
   if(x<1200)seg(x,0,x,1664,gold,2)
 }
 return canvas
}
