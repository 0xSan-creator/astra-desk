// Only one direction per slot. Never select on future profit.
function filter(feeds){
 return feeds.filter(({calls})=>calls.every(v=>Math.abs(v.side)===1)&&new Set(calls.map(v=>v.id)).size===calls.length)
}
if(typeof module!=='undefined')module.exports=filter
