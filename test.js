'use strict';
const assert=require('node:assert/strict');
const {run,makeFixture}=require('./run');
const {risk,settle}=require('./agents/risk');
const data=require('./data/night.json');
const {readFileSync}=require('node:fs');
const path=require('node:path');
const near=(a,b)=>assert(Math.abs(a-b)<1e-7, a+' != '+b);
const money=x=>x.toFixed(2);
assert.deepEqual(data,makeFixture());
const base=run({},data),free=run({cost:0},data),open=run({maxDD:1},data);
const {rows,cfg}=base,last=rows.at(-1);
assert.deepEqual([base.count,base.complete,base.feed,rows.length],[9,4,'SIM-06',75]);
assert.deepEqual([last.success,last.executions,last.wins],[40,71,36]);
assert.deepEqual([last.fixed,last.equity,open.rows.at(-1).equity,free.rows.at(-1).equity,100*last.drawdown].map(money),
 ['125.29','12.07','17.32','59.68','87.93']);
assert.equal(money(rows[60].pnl),'15.27');
assert.equal(money(rows[52].pnl),'-35.66');
assert(rows[69].drawdown<.85 && rows[70].drawdown>=.85);
assert(rows.slice(71).every(r=>r.gate==='STOP' && r.pnl===0));
assert(open.rows.slice(71).every(r=>r.pnl>0 && r.gate==='PASS'));
assert.equal(money(open.rows.at(-1).equity-last.equity),'5.25');
// Reconstruct both balances directly from the raw inputs and check the export.
const [head,...lines]=readFileSync(path.join(__dirname,'data/ledger.csv'),'utf8').trim().split(/\r?\n/);
assert.equal(lines.length,75);
let cash=100,tickets=100;
const calls=data.sources.find(s=>s.name===base.feed).calls;
for(let i=0;i<75;i++){
 const bar=data.candles[i],d=calls[i].side*(bar.close-bar.open)/bar.open;
 tickets+=d>0?500/bar.quote-5:-5;
 cash*=1+40*(d-.0004);
 near(cash,open.rows[i].equity);
 if(i<71)near(cash,rows[i].equity);
 near(tickets,rows[i].fixed);
 const expected={...rows[i],noStop:cash,noCost:free.rows[i].equity};
 const values=lines[i].split(',');
 head.split(',').forEach((key,j)=>key==='gate'?assert.equal(values[j],expected[key]):near(+values[j],expected[key]));
}
const account={equity:100,peak:100,done:false};
assert.equal(risk(account,{...cfg,multiple:41}),'CAP');
assert.equal(risk({...account,equity:15},cfg),'STOP');
assert.deepEqual(settle({worst:-.03,net:1,drag:.016},account,cfg),{gate:'ZERO',pnl:-100});
assert.throws(()=>run({cost:-1}),/Invalid settings/);
assert.throws(()=>run({}, {...data,sources:[]}),/single qualifying/);
console.log('PASS | 75 rows | fixed, 40x, stop off, costs off | drawdown, cap and wipeout');
