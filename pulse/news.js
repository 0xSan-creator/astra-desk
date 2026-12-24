// Fictional inputs, one headline per half-hour. No external feeds.
const headlines=[
'BTC funds report fresh inflows','ETH validator exits surge',
'BTC exchange deposits rise','ETH settlement volume grows',
'BTC buying slows at open','ETH funds attract inflows',
'BTC demand rebounds','ETH bridge reports outage',
'BTC reserves decline','ETH fees ease after upgrade',
'BTC miners accelerate selling','ETH trading desks see outflows',
'BTC demand grows overseas','ETH settlement delays reported',
'BTC bids strengthen','ETH staking demand grows',
'BTC funds report outflows','ETH buyers return after dip',
'BTC liquidity improves','ETH congestion worsens',
'BTC bids weaken','ETH demand rebounds',
'BTC selling pressure rises','ETH funds report fresh inflows'
];
function parseStory(title,n){
 const words=title.toLowerCase().split(' ');
 const positive=['inflows','grows','rebounds','decline','ease','upgrade','strengthen','return','improves','fresh'];
 const negative=['exits','deposits','slows','outage','selling','outflows','delays','congestion','worsens','weaken'];
 const hits=words.filter(w=>positive.includes(w)||negative.includes(w));
 const tone=hits.reduce((s,w)=>s+(positive.includes(w)?1:-1),0);
 return {title,n:n*6,j:words[0]==='btc'?0:1,hits,tone:Math.tanh(.76*tone)}
}
const wire=headlines.map(parseStory);
function newsAt(n,j){
 const item=wire.filter(a=>a.j===j&&a.n<=n).at(-1);
 return item?item.tone*Math.max(0,1-(n-item.n)/12):0
}
