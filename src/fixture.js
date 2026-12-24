// This is an authored stress test. Both labels and prices are artificial.
function makeFixture(seed=63124){
 let state=seed;
 function next(){state=(1664525*state+1013904223)>>>0;return state/4294967296}
 const times=Array.from({length:75},(_,k)=>Math.round(k*167/74)*5);
 let base=50000;
 const candles=times.map((minute,k)=>{
   const direction=next()>.48?1:-1,hit=next()<.64;
   let bp=Math.round(5+next()*44)*(hit?1:-1);
   if(k===19)bp=-83;
   if(k===39)bp=107;
   if(k===52)bp=-114;
   if(k===60)bp=183;
   if(k===70)bp=-87;
   const quote=Math.round(46+next()*8);
   const open=base,close=Math.round(open*(1+bp*direction/10000)*100)/100;
   const points=[open];
   for(let j=1;j<5;j++)points.push(Math.round((open+(close-open)*j/5+open*(next()-.5)*.0015)*100)/100);
   points.push(close);base=close;
   return {id:k+1,minute,open,close,points,direction,quote}
 });
 const sources=Array.from({length:9},(_,j)=>({
    name:'SIM-'+String(j+1).padStart(2,'0'),
    calls:candles.slice(0,[75,75,52,75,69,75,53,74,71][j]).flatMap(b=>{
      const first={id:b.id,side:j===5?b.direction:(next()>.5?1:-1)};
      return j<5&&b.id===14?[first,{id:b.id,side:-first.side}]:[first]
    })
 }));
 return {seed,sources,candles}
}
if(typeof module!=='undefined')module.exports=makeFixture
