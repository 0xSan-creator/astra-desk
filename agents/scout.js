// Keep synthetic feeds with a full night of distinct five-minute slots.
function scout(sources,min=75){
 return sources.filter(s=>new Set(s.calls.map(v=>v.id)).size>=min)
}
if(typeof module!=='undefined')module.exports=scout
