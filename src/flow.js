const sky='#90c4ff',amber='#ffac84',lilac='#c2aeff',ivory='#f5f6fa',smoke='#aab0c2',faint='#727e98',steel='#2a303e',floor='#090b11',cyan='#b9e2ff';
const mono=(s,x,y,n=18,c=white,a='left',w=500,ls=0)=>txt(s,x,y,n,c,a,w,true,ls);
const tint=v=>v>0?sky:v<0?amber:smoke;
const dollar=n=>'$'+fmt(Math.abs(n)),pnl=n=>(n>0?'+':n<0?'−':'')+dollar(n);
const pc=x=>(100*x).toFixed(2)+'%',move=x=>(x>0?'+':'')+pc(x);
const clock=x=>two(Math.floor((1080+x)/60)%24)+':'+two(x%60);
const all=makeFixture(),runs=[mirror(all),mirror(all,{maxDD:1}),mirror(all,{cost:0}),mirror(all,{cost:0,maxDD:1})];
let portrait=false,noStop=false,noCost=false,playing=true,now=0;
const getRun=()=>runs[+noStop+2*+noCost];
function tag(x,y,w,s,c,fs=16){
 rect(x,y-14,w,28,rgba(c,.12),4);mono(s,x+w*.5,y+1,fs,c,'center',600,.8)
}
function slab(x,y,w,h,stroke=steel,back=floor){
 g.save();g.translate(x,y);g.beginPath();g.moveTo(11,0);g.lineTo(w,0);g.lineTo(w,h-11);g.lineTo(w-11,h);g.lineTo(0,h);g.lineTo(0,11);g.closePath();
 g.fillStyle=back;g.fill();g.strokeStyle=stroke;g.lineWidth=1.4;g.stroke();
 seg(1,11,11,1,rgba(stroke===steel?lav:stroke,.78),1.5);seg(w-1,h-11,w-11,h-1,rgba(stroke===steel?lav:stroke,.66),1.5);g.restore()
}
function mark(x,y,r,c,bright=false){
 g.save();g.translate(x,y);g.scale(r/32,r/32);
 g.shadowBlur=bright?18:0;g.shadowColor=c;
 g.beginPath();g.moveTo(0,-28);g.lineTo(30,24);g.lineTo(16,24);g.lineTo(0,-4);g.lineTo(-15,24);g.lineTo(-29,24);g.closePath();
 g.fillStyle=gradient(-20,-16,12,26,[[0,'#ffffff'],[.56,c],[1,'#c7bbeb']]);g.fill();
 g.shadowBlur=0;g.beginPath();g.moveTo(0,8);g.lineTo(7,21);g.lineTo(-7,21);g.closePath();g.fillStyle=white;g.fill();g.restore()
}
function cubic(x,y,a,b,c,d,u,v,col,w){
 g.beginPath();g.moveTo(x,y);g.bezierCurveTo(a,b,c,d,u,v);g.strokeStyle=col;g.lineWidth=w;g.stroke()
}
const at=(a,b,c,d,s)=>a*(1-s)**3+3*b*s*(1-s)**2+3*c*s*s*(1-s)+d*s**3;
function thread(coords,col,opacity,width,phase,spark){
 cubic(...coords,rgba(col,opacity),width);
 if(!spark)return;
 const [x,y,a,b,c,d,u,v]=coords,s=phase%1;
 const X=at(x,a,c,u,s),Z=at(y,b,d,v,s),h=Math.max(s-.029,0);
 seg(at(x,a,c,u,h),at(y,b,d,v,h),X,Z,rgba(col,.76),1.65);
 dot(X,Z,1.35,white)
}
// A tapered, rotating mesh. Every dot on the dial represents one call.
function crystal(w,h,v){
 const {r,t,run,phase}=v,locked=r.gate==='STOP',up=r.side===1;
 const c=locked?lilac:up?sky:amber,accent=locked?lav:up?cyan:peach;
 const midX=w/2,midY=(h-135)*.5;
 const zoom=1+.071*ease((t-2)/8)*(1-ease((t-18)/4));
 const radius=Math.min(w*.332,(h-139)*.423);
 dial={x:(portrait?14:539)+midX,y:(portrait?402:126)+midY,r:radius*zoom};
 g.save();g.beginPath();g.rect(2,2,w-4,h-4);g.clip();
 g.translate(midX,midY);g.scale(zoom*radius/240,zoom*radius/240);
 light(0,0,370,c,.15);light(0,0,217,c,.16);
 for(let j=0;j<4;j++)ring(0,0,128+27*j,rgba(c,.105),1);
 for(let i=0;i<75;i++){
   const a=-PI/2+(i+.5)*tau/75,b=cos(a),d=sin(a),q=run.rows[i],f=i<r.id;
   const col=f?q.gate==='STOP'?lav:tint(q.pnl):'#374053';
   const end=230+(f?Math.min(24,Math.abs(q.net)*53):0);
   seg(b*225,d*225,b*end,d*end,rgba(col,f?.88:.48),i%5?2.5:4);
   dot(b*214,d*214,i===r.id-1?4.8:f?2.6:1.3,col);
   if(i===r.id-1){light(b*214,d*214,28,col,.94);dot(b*214,d*214,2,white)}
 }
 const sweep=-PI/2+tau*(r.id-1+phase)/75;
 ring(0,0,221,rgba(c,.72),1.5,-PI/2,sweep);
 for(let j=0;j<2;j++){
   const dir=j?1:-1,col=j?locked?lav:tint(r.pnl):tint(r.ticket);
   const extent=w*.49*240/radius/zoom;
   for(let k=0;k<55;k++){
     let u=k/54,osc=sin(u*9+t*1.7)*12;
     thread([dir*22,23,dir*175,-136+u*204,dir*259,100-u*155+osc,dir*extent,0],col,.09+.05*sin(u*5+t),1,t*.62+u*8,k%8===0&&!locked)
   }
   light(dir*(extent-14),0,85,col,.47,.27);
 }
 g.save();
 g.scale(1,up?1:-1);
 // Radial profile of a cut glass arrow. Positive z comes towards the camera.
 const shape=[[-187,.4],[-37,141],[-16,143],[-14,59],[118,59],[148,45],[159,1]];
 function point(k,i){
   const [y,rad]=shape[k],a=t*.65+i*tau/72+.15*k,depth=sin(a)*rad;
   let f=735/(735-depth);
   return [cos(a)*rad*f,(y+.205*depth)*f,depth]
 }
 const faces=[];
 for(let i=0;i<72;i++)for(let k=0;k<shape.length-1;k++){
   let p=[point(k,i),point(k+1,i),point(k+1,i+1),point(k,i+1)];
   faces.push({p,i,k,z:p.reduce((a,b)=>a+b[2],0)/4});
 }
 faces.sort((a,b)=>a.z-b.z);
 for(let {p,i,k,z} of faces){
   const a=t*.65+(i+.5)*tau/72+.15*k;
   const spec=Math.pow(Math.abs(cos(3*a+.21*k+.4*sin(t))),14);
   g.beginPath();p.forEach(([x,y],j)=>j?g.lineTo(x,y):g.moveTo(x,y));g.closePath();
   g.fillStyle=rgba(z<0?c:'#0b101d',z<0?.08:.37);g.fill();
   g.fillStyle=rgba(accent,.016+.2*spec+(k===1||k===4?.12:0));g.fill();
   const ridge=i%9===0;
   g.strokeStyle=rgba(ridge?white:c,(z<0?.07:.16)+spec*.27+(ridge?.22:0));g.lineWidth=ridge?1.25:.73;g.stroke()
 }
 g.globalCompositeOperation='lighter';
 for(let j=0;j<56;j++){
   let u=j/55,x=2*u-1,b=sin(t*.8+u*tau);
   thread([x*41,145,x*94,74,-x*34,-44,0,-187],c,.14,.92,t*.58+j*.47,j%4===0&&!locked);
   thread([x*152,-31+b*7,x*117,-95,x*40,-147,0,-187],c,.17,1.17,t*.98+j*.62,j%6===0&&!locked)
 }
 for(let y of [-187,-31,145]){light(0,y,60,c,.88);light(0,y,110,white,.74,.025)}
 g.restore();
 light(0,7,98,c,.9);ring(0,7,47,rgba(white,.79),1.6);
 dot(0,7,46,'#0a0f20');mark(0,6,33,c,true);
 if(locked){rect(-108,79,216,44,'#0a0813fa',5);mono('RISK STOP',0,102,29,lav,'center',700,2)}
 g.restore()
}
function mainFlow(w,h,v){
 const {r,run}=v,locked=r.gate==='STOP',c=locked?lilac:tint(r.side);
 slab(0,0,w,h,steel,'#05070c');crystal(w,h,v);
 lab('CALL  '+two(r.id)+' / 75',23,29,smoke,'left',18);
 mono(clock(r.minute),22,67,34,white,'left',600);
 mono('INDEX  /  5 MIN',w-21,29,17,smoke,'right',600,.4);
 mono(move(r.move),w-20,67,33,tint(r.move),'right',600);
 const y=h-135;
 seg(23,y,w-23,y,steel);
 let alternative=runs[noCost?3:1].rows[r.id-1];
 for(let i=0;i<3;i++){
   let x=[24,w*.5,w-24][i],align=['left','center','right'][i];
   let label=['$5 TICKET',locked?'SKIPPED':'SIGNAL',locked?'NO STOP':'40x NET'][i];
   let value=[pnl(r.ticket),locked?(r.id-r.executions)+' / 4':r.side>0?'UP':'DOWN',locked?dollar(alternative.equity):pnl(r.pnl)][i];
   mono(label,x,y+25,17,smoke,align,500,.9);
   mono(value,x,y+61,w<700?33:39,[tint(r.ticket),c,locked?white:tint(r.pnl)][i],align,700)
 }
 const caption=locked?(r.id-r.executions)+' BLOCKED   /   '+run.rows.slice(r.executions,r.id).filter(q=>q.net>0).length+' WOULD WIN':(r.side>0?'UP   →   LONG':'DOWN   →   SHORT')+'    /    '+move(r.net)+' NET';
 rect(16,h-46,w-32,35,rgba(c,.095),3);mono(caption,w*.5,h-27,23,c,'center',600,.65)
}
