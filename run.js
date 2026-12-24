'use strict';
const fs=require('node:fs'),path=require('node:path');
const source=['src/fixture','agents/scout','agents/filter','agents/replay','agents/risk','agents/mirror'];
const read=file=>fs.readFileSync(path.join(__dirname,file),'utf8');
const model=source.map(file=>read(file+'.js')).join('\n');
const makeFixture=require('./src/fixture'),mirror=require('./agents/mirror');
function run(options={},fixture=makeFixture()){return mirror(fixture,options)}
module.exports={model,run,makeFixture};
if(require.main===module){
 const options={};
 for(let flag of process.argv.slice(2)){
   const [arg,val]=flag.split('=');
   if(!['--cost','--multiple','--maxDD'].includes(arg))throw Error('Use --cost=2 --multiple=40 --maxDD=0.85');
   options[arg.slice(2)]=+val;
 }
 const r=run(options),s=r.rows.at(-1);
 console.log('SIMULATED',r.feed,r.cfg);
 console.table({calls:s.id,correct:s.success,executed:s.executions,profitable:s.wins,fixed:s.fixed.toFixed(2),directional:s.equity.toFixed(2),maxDrawdown:(100*s.drawdown).toFixed(2)+'%',charges:s.paid.toFixed(2)});
}
