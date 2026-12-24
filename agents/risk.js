// Apply an ex ante exposure limit and a stop based on prior marked capital.
// The adverse path check is settlement logic, never an entry filter.
function risk(account,config){
 if(account.done)return 'STOP';
 if(config.multiple>40||config.multiple<=0)return 'CAP';
 if(account.equity<=account.peak*(1-config.maxDD))return 'STOP';
 return 'PASS'
}
function settle(row,account,config){
 const gate=risk(account,config);
 if(gate!=='PASS')return {gate,pnl:0};
 if(1+row.worst*config.multiple-row.drag<=0)return {gate:'ZERO',pnl:-account.equity};
 return {gate,pnl:row.net*account.equity}
}
if(typeof module!=='undefined')module.exports={risk,settle}
