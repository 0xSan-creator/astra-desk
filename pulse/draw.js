const canvas=document.getElementById('screen'),g=canvas.getContext('2d',{alpha:false}),$=s=>document.getElementById(s);
const W=1920,Y=1080,T=28,tau=2*Math.PI,{sin,cos,PI}=Math;
const clamp=(x,a=0,b=1)=>Math.min(b,Math.max(a,x)),mix=(a,b,t)=>a+(b-a)*t;
const white='#f4f5fa',blue='#9bbfff',peach='#ffb28b',mid='#a4acbd',muted='#8790a5',dim='#586174',rule='#272b35',pale='#ced6e9',lav='#c4bafc',black='#020204';
const pct=n=>(100*n).toFixed(1)+'%',fmt=x=>x.toLocaleString('en-US',{minimumFractionDigits:2,maximumFractionDigits:2});
const two=x=>String(x).padStart(2,'0'),sgn=x=>(x<0?'−':'+')+Math.abs(x).toFixed(2);
function ease(n){n=clamp(n);return n*n*(3-2*n)}
function rgba(hex,a){return hex+Math.round(clamp(a)*255).toString(16).padStart(2,'0')}
function rect(x,y,w,h,c,r=0){g.fillStyle=c;if(r){g.beginPath();g.roundRect(x,y,w,h,r);g.fill()}else g.fillRect(x,y,w,h)}
function seg(x,y,u,v,c,s=1,d=[]){g.beginPath();g.moveTo(x,y);g.lineTo(u,v);g.strokeStyle=c;g.lineWidth=s;g.setLineDash(d);g.stroke();if(d.length)g.setLineDash([])}
function dot(x,y,r,c){g.beginPath();g.arc(x,y,r,0,tau);g.fillStyle=c;g.fill()}
function ring(x,y,r,c,s=1,a=0,b=tau){g.beginPath();g.arc(x,y,r,a,b);g.strokeStyle=c;g.lineWidth=s;g.stroke()}
function light(x,y,r,c,v=1,aspect=1){
 g.save();g.translate(x,y);g.scale(1,aspect);let h=g.createRadialGradient(0,0,0,0,0,r);
 h.addColorStop(0,rgba(c,v));h.addColorStop(.22,rgba(c,.46*v));h.addColorStop(.56,rgba(c,.15*v));h.addColorStop(1,rgba(c,0));rect(-r,-r,r*2,r*2,h);g.restore()
}
function txt(v,x,y,n=18,c=white,align='left',weight=500,mono=false,ls=0){
 g.textBaseline='middle';g.textAlign=align;g.fillStyle=c;
 g.font=weight+' '+n+'px '+(mono?'Consolas,"Liberation Mono",monospace':'"Segoe UI",Arial,sans-serif');
 g.letterSpacing=ls+'px';g.fillText(v,x,y)
}
const lab=(s,x,y,c=mid,a='left',size=17)=>txt(s,x,y,size,c,a,600,true,1.9);
function gradient(x,y,a,b,stops){let grd=g.createLinearGradient(x,y,a,b);stops.forEach(([p,c])=>grd.addColorStop(p,c));return grd}
function plus(x,y,c,s=5){seg(x-s,y,x+s,y,c);seg(x,y-s,x,y+s,c)}
function arrow(x,y,s,up,c){
 const k=up?-1:1;seg(x-s*.48,y-k*s*.47,x+s*.44,y+k*s*.45,c,s*.105);
 seg(x-s*.36,y+k*s*.45,x+s*.48,y+k*s*.45,c,s*.105);seg(x+s*.43,y-k*s*.35,x+s*.43,y+k*s*.5,c,s*.105)
}
