// Compare a prediction ticket with a linear directional return on the same bar.
function replay(bar,call,config){
 if(call.id!==bar.id||![-1,1].includes(call.side))throw Error('Invalid call');
 const side=call.side,move=bar.close/bar.open-1;
 const worst=Math.min(0,...bar.points.map(p=>side*(p/bar.open-1)));
 const won=move*side>0;
 const ticket=won?config.stake*(100/bar.quote-1):-config.stake;
 const gross=config.multiple*side*move;
 const drag=2*config.cost*config.multiple/10000;
 return {...bar,side,move,worst,won,ticket,gross,drag,net:gross-drag}
}
if(typeof module!=='undefined')module.exports=replay
