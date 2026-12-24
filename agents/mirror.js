// Offline ledger only. Cash stays inside this pure simulation.
const modulesForReplay=typeof module!=='undefined'
 ? {scout:require('./scout'),filter:require('./filter'),replay:require('./replay'),settle:require('./risk').settle}
 : {scout,filter,replay,settle};
function mirror(fixture,options={}){
 const {scout,filter,replay,settle}=modulesForReplay;
 const cfg={start:100,stake:5,multiple:40,cost:2,maxDD:.85,...options};
 if(![cfg.start,cfg.stake,cfg.multiple,cfg.cost,cfg.maxDD].every(Number.isFinite)||cfg.start<=0||cfg.stake<=0||cfg.cost<0||cfg.multiple<=0||cfg.maxDD<=0||cfg.maxDD>1)throw Error('Invalid settings');
 const complete=scout(fixture.sources),accepted=filter(complete);
 if(accepted.length!==1)throw Error('Expected a single qualifying feed');
 const account={equity:cfg.start,peak:cfg.start,done:false};
 let fixed=cfg.start,drawdown=0,executions=0,wins=0,success=0,paid=0;
 let rows=accepted[0].calls.map((call,i)=>{
   const row=replay(fixture.candles[i],call,cfg);
   const start=account.equity;
   const {gate,pnl}=settle(row,account,cfg);
   account.done=gate!=='PASS';
   const taken=gate==='PASS'||gate==='ZERO';
   executions+=+taken;wins+=+(pnl>0);success+=+row.won;
   paid+=taken?start*row.drag:0;
   account.equity+=pnl;account.peak=Math.max(account.peak,account.equity);
   drawdown=Math.max(drawdown,1-account.equity/account.peak);
   fixed+=row.ticket;
   return {...row,gate,pnl,fixed,start,equity:account.equity,drawdown,wins,executions,success,paid}
 });
 return {count:fixture.sources.length,complete:complete.length,feed:accepted[0].name,cfg,rows}
}
if(typeof module!=='undefined')module.exports=mirror
