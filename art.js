// Original coastal prints. One seeded composition per frame.
function scenery(n) {
 let seed=1703+n, r=()=> (seed=seed*16807%2147483647)/2147483647
 const c=document.createElement('canvas'),x=c.getContext('2d'),w=c.width=n?960:2000,h=c.height=n?720:840
 function grad(y,a,b,end=h){let g=x.createLinearGradient(0,y,0,end);g.addColorStop(0,a);g.addColorStop(1,b);return g}
 function rect(a,b,d,e,f){x.fillStyle=f;x.fillRect(a,b,d,e)}
 function dot(a,b,d,f,z=d){x.fillStyle=f;x.beginPath();x.ellipse(a,b,d,z,0,0,7);x.fill()}
 function path(p,f){x.fillStyle=f;x.fill(new Path2D(p))}
 const Y=n?416:393, dusk=[2,5,8,10,11,12].includes(n), night=n===6, school=[1,4,7].includes(n)
 rect(0,0,w,Y,grad(0,night?'#152657':dusk?'#668ec7':'#52b8ec',night?'#a591bc':dusk?'#ffce9c':'#e1fbfe',Y))
 if(dusk)dot(680,336,44,'#fff6ca')
 for(let i=0;i<23;i++){
 let a=r()*w,b=70+r()*248
 for(let j=0;j<150;j++){let t=r()*2-1;dot(a+t*170,b-r()*(1-t*t)*48,10+r()*60,night?'#ffcaff06':'#fffefa0c',r()*16)}
 }
 for(let k=0;k<3;k++)for(let a=0;a<w;a++){
 let t=a/w,u=(Math.cos(t*7+k*.34)+1)*.5
 let b=(20+46*u+11*Math.sin(t*33+k*7)+7*Math.cos(t*67)+2*r())*u
 rect(a,Y-b-1,1,b+2,['#a3c9e0','#77afc7','#528daf'][k])}
 rect(0,Y,w,h,grad(Y,night?'#596194':dusk?'#ca8d87':'#41c7de',night?'#17214a':dusk?'#434f78':'#0064a7'))
 for(let i=0;i<37000;i++){
 let a=r()*w,t=r(),b=Y+(h-Y)*t,l=2+t*t*35
 rect(a,b,l*r()+1,1+t*2,r()<.5?'#0649831f':'#c1fffc30')
 }
 for(let i=0;i<4200;i++){
 let t=r(),a=w*.71+(r()+r()+r()-1.5)*(w*.12+t*w*.35),b=Y+(h-Y)*t
 dot(a,b,r()*(2+t*9),dusk?'#ffebba77':'#ffffff88',.5+r()*t*3)
 if(i%70===0){let d=3+r()*10; x.save();x.translate(a,b);x.scale(d,d);path('M0 -2 Q0 0 1.3 0 Q0 0 0 2 Q0 0 -1.3 0 Q0 0 0 -2','#fffffb');x.restore()}
 }
 if(!school&&!night){
 x.save();x.translate(w*.825,Y+55);x.scale(n?1.4:1,1)
 path('M-68 0H65L46 15H-48Z','#174d72');path('M-4 -154L-4 -6H-59Z','#fffef3');path('M2 -130Q40 -86 54 -8H2Z','#fffcdf');rect(-3,-161,3,165,'#496482');path('M0 -160L28 -153L0 -148Z','#fa7050');x.restore()
 }
 if(school){
 rect(0,260,848,460,'#bd7056');rect(0,236,872,27,'#fff6da')
 for(let j=0;j<3;j++)for(let i=0;i<8;i++){
 let a=25+i*104,b=300+j*145
 rect(a,b,64,87,'#ffe8c8');rect(a+4,b+4,56,79,grad(b,'#235484','#9fddee',b+82));rect(a+30,b,4,85,'#fff');rect(a,b+24,63,3,'#fff')
 }
 for(let i=0;i<1900;i++){let a=r()*w,b=r()*245-120*Math.sin(a/320)
 dot(a,b,r()*17,(n===1?['#ffd9e3','#eb91ac','#fff4ef']:n===7?['#df5622','#ffc742','#e29125']:['#75b73a','#297561','#aed351'])[i%3])}
 }
 if(n===4){rect(0,534,w,190,'#c87056');for(let i=0;i<4;i++)rect(0,560+i*47,w,4,'#fff')}
 if(n===6||n===4){for(let i=0;i<17;i++){x.save();x.translate(i*60,130+80*Math.sin(i/5));x.rotate(.2*Math.cos(i));rect(-30,0,62,3,'#253854');path('M-27 3H27L0 74Z',['#ffbb3d','#f96975','#bff8ff'][i%3]);x.restore()}}
 if(n===3||n===8)for(let i=0;i<14;i++){rect(i*76,521,8,200,'#28436a');rect(0,513,w,12,'#233c54')}
 if(n===5){for(let i=0;i<44;i++){let a=r()*w,b=300+r()*160;rect(a,b,42,550-b,'#323957');for(let j=0;j<14;j++)rect(a+5+r()*30,b+5+r()*80,4,5,'#ffcd7f')}}
 if(n===7||n===8)for(let i=0;i<1000;i++)dot(r()*w,r()*h,r()*4,'#ffffffbe')
 for(let i=0;i<7;i++){x.save();x.translate(w*.58+r()*w*.3,55+r()*154);let s=.24+r()*.5;x.scale(s,s);path('M-34 0Q-14 -6 0 6Q10 -9 35 -8Q10 -4 0 13Q-14 0 -34 0',n?'#365e84':'white');x.restore()}
 if(n>=9){
  const count=n===9?18:n===10?5:4
  for(let j=0;j<count;j++){
   const a=75+810*j/(count-1),b=440+Math.sin(j*41)*20,scale=n===9?.55:1.25
   x.save();x.translate(a,b);x.scale(scale,scale)
   const turn=n===11&&j===3,coat=['#243852','#35435d','#29344c'][j%3]
   path('M-66 260L-58 80Q-54 46 -21 42L20 42Q60 48 63 84L70 260Z',coat)
   rect(-14,15,28,38,'#d89873');dot(0,0,36,'#1d263c',43)
   if(turn){dot(-10,4,31,'#f7bb8e',36);dot(-22,1,3,'#34283a');dot(-39,1,2,'#34283a');rect(-28,19,8,2,'#9a6256');dot(0,-24,36,'#1d263c',20)}
   path('M-26 43L0 53L27 43L11 70L0 58L-13 70Z','#f9f8ef')
   if(n===9)rect(-65,158,130,400,coat)
   x.restore()
  }
 }
 let data=x.getImageData(0,0,w,h),p=data.data
 for(let i=0;i<p.length;i+=4){let t=(r()-.5)*13;p[i]+=t;p[i+1]+=t;p[i+2]+=t}
 x.putImageData(data,0,0);return c.toDataURL('image/jpeg',.91)
}
const cached={}
function art(i){return cached[i] ||= scenery(i)}
