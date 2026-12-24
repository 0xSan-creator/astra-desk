'use strict';
const assert=require('node:assert/strict');
const s=require('./model');
const rows=require('node:fs').readFileSync(__dirname+'/ledger.csv','utf8').trim().split(/\r?\n/).slice(1);
assert.equal(rows.length,144);
assert.equal(s.wire.length,24);
assert.deepEqual(s.feeds,s.baseline.feeds);
for(const run of [s,s.baseline]){
 let cash=50,wins=0,total=0;
 for(let i=0;i<144;i++){
   const q=run.calls[i],p=run.feeds[q.j],pos=90+5*i,price=p[pos].c;
   const news=s.wire.filter(b=>b.j===q.j&&b.n<=i).at(-1);
   const a=run.history[i].rank[0];
   assert.equal(a.tone,news?news.tone*(1-(i-news.n)/12):0);
   assert.equal(a.j,q.j);
   assert.equal(a.price,price);
   assert.equal(q.ok,(run===s.baseline||a.tone>=-.32)&&a.depth>=.45&&a.score>=.61&&a.votes>=8);
   if(q.ok){
     const out=p.slice(pos+1,pos+6).some(b=>b.l<=.99*price)?.99*price:p[pos+5].c;
     const pnl=cash*.82*(out/price-1-.002);
     cash+=pnl;wins+=Number(pnl>0);total++;
   }
   assert(Math.abs(cash-run.history[i+1].balance)<1e-8);
   assert.equal(cash,Number(rows[i].split(',')[run===s?6:9]));
 }
 assert.equal(total,run.orders.length);
 assert.equal(wins,run.history[144].wins);
 console.log({cash,wins,total})
}
assert.equal(s.calls[125].reason,'News veto');
assert.equal(s.history[125].rank[0].votes,12);
assert.equal(s.baseline.history[126].close.net.toFixed(2),'0.57');
assert.equal(s.history[144].balance.toFixed(2),'58.93');
assert.equal(s.baseline.history[144].balance.toFixed(2),'59.95');
