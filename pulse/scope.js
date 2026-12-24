const ice='#8fd2ff',hot='#ff8876',snow='#edf7ff',haze='#a9b6ce',gray='#777f98',edge='#303645',bg='#0b0e15';
const colors=['#ffbb79','#aeacff','#d0c3ff','#ffd6ad','#a9baff','#ff987a','#b2dffc','#eca9be','#d7e8ff'];
const roles=['PULSE','TREND','RANGE','BUYERS','VOLUME','DEPTH','RISK','BREAK','WICKS','FLOW','BREADTH','MEAN'];
const m=(s,x,y,n=16,c=haze,a='left',w=500,ls=0)=>txt(s,x,y,n,c,a,w,true,ls);
const label=(s,x,y,n=19,c=snow,a='left',w=700)=>txt(s,x,y,n,c,a,w);
const col=n=>n>=0?ice:hot,percent=n=>(n>=0?'+':'')+(100*n).toFixed(1)+'%',usd=n=>(n<0?'−':'+')+'$'+fmt(Math.abs(n));
const time=min=>two(7+Math.floor(min/60))+':'+two(Math.floor(min%60));
function line(ps,c,w=1,fill=false){
 g.beginPath();ps.forEach(([x,y],j)=>j?g.lineTo(x,y):g.moveTo(x,y));g.lineJoin='round';g.lineCap='round';
 if(fill){g.closePath();g.fillStyle=c;g.fill()}else{g.strokeStyle=c;g.lineWidth=w;g.stroke()}g.lineCap='butt'
}
function card(x,y,w,h,fn){
 g.save();g.translate(x,y);rect(0,0,w,h,edge,12);rect(1.3,1.3,w-2.6,h-2.6,gradient(0,0,0,h,[[0,'#10131b'],[1,'#090b11']]),11);g.beginPath();g.roundRect(1,1,w-2,h-2,11);g.clip();fn(w,h);g.restore()
}
function star(x,y,r,a=0){
 g.save();g.translate(x,y);g.rotate(a);g.scale(r,r);light(0,0,1.5,ice,.28);
 for(let i=0;i<4;i++){
   g.rotate(PI/2);
   line([[0,-1],[.16,-.22],[.5,-.5],[.22,-.02],[0,-.15]],gradient(0,-1,0,0,[[0,white],[1,i===1?peach:ice]]),1,true);
   line([[0,-1],[-.22,-.02],[0,-.15]],i===2?lav:'#629dd5',1,true)
 }
 dot(0,0,.083,white);g.restore()
}
function badge(j,x,y,r=13){
 dot(x,y,r+2,'#080b12');dot(x,y,r,gradient(x-r,y-r,x+r,y+r,[[0,snow],[.55,colors[j]],[1,colors[(j+3)%9]]]));m((j===0?"B":j===1?"E":roles[j].slice(0,2)),x,y+1,r*.92,'#101320','center',700)
}
function spark(a,x,y,w,h,c,area=false){
 let lo=Math.min(...a),hi=Math.max(...a);
 const pts=a.map((v,j)=>[x+w*j/(a.length-1||1),y+h-h*(v-lo)/(hi-lo||1)]);
 if(area)line([[x,y+h],...pts,[x+w,y+h]],gradient(x,y,x,y+h,[[0,rgba(c,.28)],[1,rgba(c,.01)]]),1,true);
 line(pts,c,1.8);dot(...pts.at(-1),2.4,c)
}
function icon(j,x,y,c){
 g.save();g.translate(x,y);
 const l=p=>line(p,c,1.65),o=(u,v,r)=>ring(u,v,r,c,1.6);
 switch(j){
 case 0:l([[-11,0],[-5,0],[-2,-9],[2,8],[5,0],[11,0]]);break;
 case 1:l([[-9,6],[-3,-2],[1,2],[9,-7]]);l([[3,-7],[9,-7],[9,-1]]);break;
 case 2:o(0,0,8);o(0,0,3);for(let k=0;k<4;k++){g.rotate(PI/2);l([[0,6],[0,11]])}break;
 case 3:for(let k of [-5,5]){o(k,-4,3);l([[k-5,7],[k-4,2],[k+4,2],[k+5,7]])}break;
 case 4:for(let k of [-7,0,7])seg(k,9,k,k===0?-9:k<0?0:-4,c,3);break;
 case 5:l([[-10,-4],[0,-9],[10,-4],[0,1],[-10,-4]]);for(let i of [1,5])l([[-10,i],[0,i+5],[10,i]]);break;
 case 6:l([[0,-10],[8,-7],[7,3],[0,10],[-7,3],[-8,-7],[0,-10]]);l([[-4,-1],[-1,2],[4,-3]]);break;
 case 7:l([[-9,8],[-4,-5],[1,-1],[9,-10],[4,4],[-1,2],[-9,8]]);break;
 case 8:for(let k of [-5,5]){l([[k,-10],[k,10]]);rect(k-2.5,k*.55-5,5,10,c,1)}break;
 case 9:l([[-9,-5],[6,-5],[2,-9]]);l([[9,5],[-6,5],[-2,9]]);break;
 case 10:o(0,0,9);l([[0,-9],[0,0],[8,4]]);break;
 case 11:l([[-9,1],[-5,-6],[2,6],[9,-3]]);seg(-10,0,10,0,c,1,[2,3])
 }
 g.restore()
}
function radar(v){
 const {t,s,focus}=v,agent=Math.floor(t*3)%12;
 m('SIGNAL SCANNER',18,26,17,snow);m('12 AGENTS',194,26,16,haze);
 rect(323,12,157,27,'#172432',5);m(roles[agent],334,26,15,ice,'left',600);
 for(let q=0;q<16;q++){let h=3+12*s.rank[0].tests[q%12]*Math.abs(sin(t*8+q));rect(408+q*4,26-h/2,2,h,ice)}
 dot(516,26,4,ice);m('SWEEP',531,26,16,ice);
 g.save();g.translate(315,340);
 const z=.977+.012*(ease((t-2)/7)-ease((t-16)/5));g.scale(z,z);
 light(0,0,282,ice,.15);light(-100,-36,193,gold,.26);light(116,62,166,orchid,.18);halo(t);
 for(let k=1;k<=6;k++)ring(0,0,k*34,'#263345',.9);
 for(let k=0;k<24;k++){let a=k*tau/24;seg(74*cos(a),74*sin(a),211*cos(a),211*sin(a),'#27344880',.9)}
 for(let i=0;i<144;i++){
   let a=i*tau/144-PI*.5,q=sim.history[i],c=q.close?col(q.close.net):'#627087';
   ring(0,0,213,rgba(c,i<s.n?.94:.2),i%6===0?10:7,a,a+.033)
 }
 for(let k=0;k<3;k++){
   let a=t*[1.32,-1.74,2.29][k]+2.094*k,c=[ice,peach,lav][k],d=k===1?-1:1;
   for(let j=0;j<44;j++){
     let b=a-d*j*.015;
     g.beginPath();g.moveTo(0,0);g.arc(0,0,203,b,b-d*.017,d>0);g.closePath();g.fillStyle=rgba(c,.29*(1-j/44)**1.8);g.fill()
   }
   let x=cos(a)*202,y=sin(a)*202;
   seg(0,0,x,y,c,1.6);dot(x,y,3.7,white);light(x,y,29,c,.89);
   ring(0,0,178+k*6,rgba(c,.74),1.2,a+.32,a+.99);dot(cos(a+.32)*(178+k*6),sin(a+.32)*(178+k*6),2.7,c)
 }
 for(let k=0;k<12;k++){
   let a=k*tau/12+t*.139,x=143*cos(a),y=143*sin(a),c=s.rank[0].tests[k]>.5?ice:hot;
   let on=[t*1.32,-t*1.74+2.094,t*2.29+4.188].some(b=>cos(b-a)>.962);
   if(on)light(x,y,46,c,.57);
   dot(x,y,on?24:19,on?'#172738':'#0b101c');ring(x,y,on?23:19,on?c:'#344052',1.3);
   icon(k,x,y,on?white:rgba(c,.9))
 }
 dot(0,0,86,'#0d1623');ring(0,0,86,'#415a78',1.2);
 for(let b=0;b<3;b++)ring(0,0,79,[ice,lav,peach][b],2,t*.7+b*tau/3,t*.7+b*tau/3+1.34);
 dot(0,0,67,'#060a13');ring(0,0,67,'#334663',1.3);light(0,0,80,peach,.21);star(0,0,54,.06*sin(t*2));
 for(let j=0;j<9;j++){
   const a=-1.48+j*tau/9+t*.203,x=243*cos(a),y=243*sin(a),select=j===agent%9,c=colors[j];
   if(select){light(x,y,51,c,.88);ring(x,y,26+2*sin(t*9),c,1.5);seg(218*cos(a),218*sin(a),x,y,c,2)}
   dot(x,y,19,c);icon(j,x,y,black);dot(x+15,y-14,4.4,'#070912');dot(x+15,y-14,3,select?white:col(focus.tests[j]-.5));
   let tx=clamp(x*1.1,-264,264),ty=y+(y<0?-49:32);
   m(roles[j],tx,ty,14,snow,'center',700);m(focus.tests[j].toFixed(2),tx,ty+17,14,col(focus.tests[j]-.5),'center',600)
 }
 g.restore()
}
