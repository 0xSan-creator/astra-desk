const fs=require('fs');
const script=['model','draw','scope','wire-ui','desk','lower','view'].map(q=>fs.readFileSync(q+'.js','utf8')).join('\n');
const html=`<!DOCTYPE html><html lang="en"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Astra 6.3 | BTC + ETH news replay</title>
<style>body{margin:0;background:#060508;height:100dvh;display:grid;place-items:center;overflow:hidden}canvas{width:min(100vw,72.11538dvh);height:auto;display:block;cursor:pointer;touch-action:manipulation}</style>
<canvas id="screen" width="1200" height="1664" tabindex="0" aria-label="12 hour BTC and ETH demo, synthetic headlines and prices. Click to pause." title="Click to pause • Arrows step 5 minutes • Home resets • End shows results • F fullscreen"></canvas><script>
${script}
let pos=0,stamp=performance.now(),paused=matchMedia('(prefers-reduced-motion: reduce)').matches;
function loop(ms){if(!paused){pos=(pos+Math.max(0,ms-stamp)/1000)%duration;renderAt(pos)}stamp=ms;requestAnimationFrame(loop)}
canvas.onclick=()=>{paused=!paused;stamp=performance.now()};
window.addEventListener('keydown',e=>{
 if(e.key===' ')canvas.onclick();
 if(e.key==='Home')pos=0;
 if(e.key==='End'){pos=26.5;paused=true}
 if(e.key.toLowerCase()==='f'){if(document.fullscreenElement)document.exitFullscreen();else document.documentElement.requestFullscreen?.().catch(()=>{})}
 if(['ArrowLeft','ArrowRight'].includes(e.key)){
 paused=true;const m=clamp(5*(view(pos).s.n+(e.key==='ArrowLeft'?-1:1)),0,720);
 let k=stops.findIndex(([sec,n],i)=>i>1&&n>=m),[u,a]=stops[k-1],[w,b]=stops[k];pos=u+(w-u)*(m-a)/(b-a)}
 renderAt(pos)
});
for(let e of ['online','offline'])window.addEventListener(e,()=>renderAt(pos));
renderAt(0);requestAnimationFrame(loop)
</script></html>`;
fs.writeFileSync('Astra-Pulse.html',html);
let sim=require('./model');
fs.writeFileSync('snapshot.json',JSON.stringify({feeds:sim.feeds,wire:sim.wire}));
fs.writeFileSync('ledger.csv',['minute,asset,headline_score,verdict,exit_price,pnl,balance,baseline_asset,baseline_pnl,baseline_balance',...sim.calls.map((q,i)=>{
 const a=sim.history[i+1],b=sim.baseline.history[i+1];return [i*5,sim.codes[q.j],sim.history[i].rank[0].tone,q.reason,a.close?.exit,a.close?.net,a.balance,b.close?sim.codes[b.close.j]:'',b.close?.net,b.balance].join(',')
})].join('\n'));
module.exports=script;
