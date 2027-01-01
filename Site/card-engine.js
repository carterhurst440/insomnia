/* INSOMNIA card engine. The only place card frames are drawn.
   Used by cards.html and studio.html. Everything in TYPES and FRAME is locked:
   change it here only when the design itself changes, and every card follows.
   A card supplies words, numbers, a dream type and art. It never supplies layout. */
const CardEngine=(()=>{
const lock=o=>{Object.values(o).forEach(v=>v&&typeof v==='object'&&lock(v));return Object.freeze(o)}

// Dream types: official color plus one white symbol on a 100 x 100 grid.
const TYPES=lock({
  Daydream: {color: '#1A80D2', d: 'M48 42 Q50 28 62 24 Q86 19 97 7 Q94 27 65 31 Q82 30 94 24 Q89 37 64 40 Q84 39 87 36 Q80 46 64 48 Q72 50 78 49 L69 57 Q55 42 48 42Z M23 79 C2 90 -4 59 21 57 C31 30 72 49 54 65 C45 72 36 60 45 57 C35 54 33 69 46 71 C60 74 70 52 78 63 C69 61 67 71 79 72 C97 75 91 48 73 56 C99 37 111 94 75 84 C60 94 56 75 68 76 C60 71 56 81 54 84 Q35 93 23 79Z'},
  Lucid: {color: '#0A8574', d: 'M50 3 Q56 41 98 50 Q57 59 50 97 Q43 59 2 50 Q44 41 50 3Z M15 50 C32 48 42 30 50 37 C60 31 68 48 85 50 C65 52 58 67 50 63 C40 68 35 53 15 50Z', dot: 8},
  Hallucination: {color: '#DB2F8B', d: 'M50 50 C40 28 77 15 97 57 C94 1 21 2 43 44 Q46 49 50 50Z', spin: 4},
  Nightmare: {color: '#CF2A2A', d: 'M4 34 Q23 9 36 17 Q50 24 64 17 Q77 9 96 34 L90 41 Q88 58 77 76 Q81 54 74 32 L67 45 L61 33 Q50 35 39 33 L33 45 L26 32 Q19 54 23 76 Q12 58 10 41Z M37 56 Q32 77 36 91 L24 82 Q26 66 37 56Z M63 56 Q68 77 64 91 L76 82 Q74 66 63 56Z'},
  Fantasy: {color: '#8238D8', d: 'M1 38 L14 46 C9 57 33 72 24 38 L28 27 L34 37 C29 62 54 48 41 28 Q48 19 50 8 Q52 19 59 28 C46 48 71 62 66 37 L72 27 L76 38 C67 72 91 57 86 46 L99 38 L86 72 Q51 59 14 72Z M14 74 Q50 61 86 74 L84 85 Q51 73 16 85Z', spark: [33, 50, 0.34], sparkOwn: true},
  Slumber: {color: '#3444A6', d: 'M60 8 A42 42 0 1 0 91 58 A33 33 0 1 1 60 8Z', spark: [43, 10, 0.65]},
  Wonder: {color: '#DE8A00', d: 'M46 33 C52 23 40 20 50 2 C48 17 58 22 54 33Z', spin: 14, ring: 17},
  Dread: {color: '#5B6B12', d: 'M23 5 H77 Q83 5 81 14 H77 C75 33 57 41 57 50 C57 59 75 67 77 86 H81 Q83 95 77 95 H23 Q17 95 19 86 H23 C25 67 43 59 43 50 C43 41 25 33 23 14 H19 Q17 5 23 5Z M29 14 C30 33 48 39 48 50 C48 61 30 67 29 86 H71 C70 67 52 61 52 50 C52 39 70 33 71 14Z M35 25 H65 Q50 45 50 47 Q48 43 35 25Z M34 81 Q36 70 50 62 Q64 70 66 81Z'}
})
const SPARK='M50 27 C52 45 53 47 69 50 C53 52 52 55 50 73 C48 55 47 52 31 50 C47 47 48 45 50 27Z'

// One flat color per dream type, behind the character on a Basic card, printed with the type's PATTERN. No gradient, no scene.
const FLAT=lock({Daydream:'#9AD8FF',Lucid:'#8FE6CF',Hallucination:'#FFA6D2',Nightmare:'#FFB199',Fantasy:'#D3B3FF',Slumber:'#A9B4F2',Wonder:'#FFD262',Dread:'#D3DE76'})

// Darker version of each type color, for lettering on the flat color.
const DEEP=lock({Daydream:'#0E5C99',Lucid:'#05665A',Hallucination:'#A3155F',Nightmare:'#9E1414',Fantasy:'#5C1FA6',Slumber:'#2A3588',Wonder:'#8A4F00',Dread:'#47540C'})

// Background of a framed Somni card: one bold color per type under the wash() paper texture. No pattern and no gradient. Ivory lettering sits on it.
const BODY=lock({Daydream:'#2b77b8',Lucid:'#12806f',Hallucination:'#b03a86',Nightmare:'#b53a35',Fantasy:'#7a48bd',Slumber:'#4453b0',Wonder:'#ab6612',Dread:'#66791f'})

const kinds=['Genesis','Zeitgeist','Basic','Human','Era','Region','Catalyst']
const colors=['#754c73','#eeb967','#275689','#b43e29','#99531e','#14655b','#a3166e']

// Bundled fonts only. Device fonts such as Arial would change the card from phone to phone.
const FONT=lock({year:'Archivo Year',display:'Fraunces,Georgia,serif',body:'Lora,Georgia,serif'})

// Locked geometry in pixels on the 1000 x 1400 card.
const FRAME=lock({
 width:1000,height:1400,
 text:{x:70,width:858,size:39,min:33,leading:10,lines:2,maxGrow:196},
 rim:{width:31,radius:46,corner:70},
 first:{art:[0,0,1000,1400]},
 // Used by Novelty, Mythic and Distorted.
 plate:{left:212,name:118,size:76,room:540,type:170,title:1068,text:1124,origin:1096,end:1290,footer:1343},
 picture:{left:146,right:854,top:234,edge:14}, // a Basic's framed picture: narrower than the words, so it hangs clear of the Resolve banner
 window:{left:84,top:222,right:916,bottom:872,box:1296}, // the window ends here on every framed card. It only rises further when the words need more room
 zeit:{art:[24,146,952,864],panel:1002,rules:[1094,1211],footer:1296},
 tall:{art:[24,24,952,1352],panel:1002,rules:[1094,1211],footer:1296}
})

// Where the character sits inside its transparent picture. Measured once per picture.
const boxes=new WeakMap()
function bounds(art){
 if(boxes.has(art))return boxes.get(art)
 const s=4,cv=document.createElement('canvas'),w=cv.width=Math.ceil(art.width/s),h=cv.height=Math.ceil(art.height/s),q=cv.getContext('2d');q.drawImage(art,0,0,w,h)
 const px=q.getImageData(0,0,w,h).data;let a=w,b=h,e=0,f=0
 for(let y=0;y<h;y++)for(let x=0;x<w;x++)if(px[(y*w+x)*4+3]>30){a=Math.min(a,x);e=Math.max(e,x);b=Math.min(b,y);f=Math.max(f,y)}
 const box=e<a?[0,0,art.width,art.height]:[a*s,b*s,(e-a+1)*s,(f-b+1)*s];boxes.set(art,box);return box
}
// One quiet pattern per dream type, printed in a single darker shade of the flat color.
const PATTERN={
 Daydream(c){ // long wisps of high cloud
  const wisp=(x,y,w,h)=>{c.beginPath();c.moveTo(x,y);c.bezierCurveTo(x+w*.25,y-h*.1,x+w*.3,y-h,x+w*.52,y-h*.8);c.bezierCurveTo(x+w*.7,y-h*.62,x+w*.74,y-h*.1,x+w,y-h*.25);c.bezierCurveTo(x+w*.8,y+h*.25,x+w*.62,y-h*.12,x+w*.5,y-h*.28);c.bezierCurveTo(x+w*.36,y-h*.42,x+w*.3,y+h*.3,x,y);c.closePath();c.fill()}
  for(let j=0,y=60;y<1500;y+=92,j++)for(let k=-1;k<3;k++)wisp(k*620+(j*233)%620,y+(k&1)*18,430+(j*71)%190,46+(j*37)%34)},
 Lucid(c){ // a fine grid, with a spark where some lines cross
  c.lineWidth=2.5;for(let x=50;x<1000;x+=75){c.beginPath();c.moveTo(x,0);c.lineTo(x,1400);c.stroke()}
  for(let y=25;y<1400;y+=75){c.beginPath();c.moveTo(0,y);c.lineTo(1000,y);c.stroke()}
  for(let j=0;j<19;j++)for(let k=0;k<13;k++)if((j+k*2)%4===0){c.save();c.translate(50+75*k,25+75*j);c.scale(1.05,1.05);c.translate(-50,-50);c.fill(new Path2D(SPARK));c.restore()}},
 Hallucination(c){ // rings that will not stay round
  c.lineWidth=20;for(let r=30;r<1250;r+=48){c.beginPath();for(let n=0;n<=240;n++){const q=2*Math.PI*n/240,k=r+Math.sin(q*3+r/130)*r*.09+Math.sin(q*5-r/90)*r*.045;c.lineTo(500+k*Math.cos(q),610+k*Math.sin(q))}c.closePath();c.stroke()}},
 Nightmare(c){ // the whole card is a mouth, closing
  const jaw=(y,s,L)=>{const w=1000/(L.length-1);c.beginPath();c.moveTo(-w/2,y);L.forEach((h,n)=>{const x=w*(n-.5),m=x+w/2+(500-x-w/2)*.05,g=y+s*(30+50*Math.abs(x+w/2-500)/500)
   c.lineTo(x,g);c.bezierCurveTo(x+w*.2,g+s*h*.12,m-w*.13,y+s*h*.6,m,y+s*h);c.bezierCurveTo(m+w*.13,y+s*h*.6,x+w*.8,g+s*h*.12,x+w,g)});c.lineTo(1000+w,y);c.closePath();c.fill()}
  jaw(0,1,[620,400,520,300,330,300,520,400,620]);jaw(1400,-1,[640,430,560,350,380,350,560,430,640])},
 Fantasy(c){ // heraldic diamonds
  for(let j=-1,y=0;y<1540;y+=70,j++)for(let x=(j%2?50:0);x<=1050;x+=100)if(j%2){c.beginPath();c.moveTo(x,y-70);c.lineTo(x+50,y);c.lineTo(x,y+70);c.lineTo(x-50,y);c.closePath();c.fill()}else{c.beginPath();c.moveTo(x,y-17);c.lineTo(x+12,y);c.lineTo(x,y+17);c.lineTo(x-12,y);c.closePath();c.fill()}},
 Slumber(c){ // a quilt: stitched seams with a moon in each square
  c.lineWidth=5;c.lineCap='round';c.setLineDash([17,15]);for(let k=-1400;k<2500;k+=200){c.beginPath();c.moveTo(k,0);c.lineTo(k+1400,1400);c.moveTo(k,0);c.lineTo(k-1400,1400);c.stroke()}c.setLineDash([])
  for(let j=0,y=0;y<1500;y+=100,j++)for(let x=(j%2?0:100);x<=1000;x+=200){c.save();c.translate(x,y);c.scale(.62,.62);c.translate(-52,-50);c.fill(new Path2D(TYPES.Slumber.d));c.restore()}},
 Wonder(c){ // one sunburst
  for(let n=0;n<20;n++){const q=2*Math.PI*n/20,w=Math.PI/40;c.beginPath();c.moveTo(500+150*Math.cos(q-w),610+150*Math.sin(q-w));c.lineTo(500+1300*Math.cos(q-w),610+1300*Math.sin(q-w));c.lineTo(500+1300*Math.cos(q+w),610+1300*Math.sin(q+w));c.lineTo(500+150*Math.cos(q+w),610+150*Math.sin(q+w));c.closePath();c.fill()}
  c.beginPath();c.arc(500,610,118,0,7);c.fill()},
 Dread(c){ // lines that sink in the middle
  c.lineWidth=13;for(let y=-420,j=0;y<1420;y+=44,j++){const s=60+j*11;c.beginPath();c.moveTo(-20,y);c.bezierCurveTo(330,y,390,y+s,500,y+s);c.bezierCurveTo(610,y+s,670,y,1020,y);c.stroke()}}
}
const mixed=(a,b,t)=>'#'+[1,3,5].map(n=>Math.round(parseInt(a.slice(n,n+2),16)*(1-t)+parseInt(b.slice(n,n+2),16)*t).toString(16).padStart(2,'0')).join('')
// Pattern shade: the flat color with a little of the deep color mixed in.
const shade=(a,b)=>'#'+[1,3,5].map(n=>Math.round(parseInt(a.slice(n,n+2),16)*.87+parseInt(b.slice(n,n+2),16)*.13).toString(16).padStart(2,'0')).join('')

function icon(c,name,x,y,scale=.89){
 const t=TYPES[name];if(!t)return
 const spin=t.spin||1
 c.save();c.translate(x,y);c.scale(scale,scale);c.translate(-50,-50);c.fillStyle='#fff'
 for(let n=0;n<spin;n++){c.save();c.translate(50,50);c.rotate(2*Math.PI*n/spin);c.translate(-50,-50);c.fill(new Path2D(t.d),'evenodd');c.restore()}
 if(t.dot){c.beginPath();c.arc(50,50,t.dot,0,7);c.fill()}
 if(t.ring){c.beginPath();c.arc(50,50,t.ring,0,7);c.strokeStyle='#fff';c.lineWidth=6;c.stroke()}
 if(t.spark){const [a,b,s]=t.spark;c.save();if(t.sparkOwn)c.fillStyle=t.color;c.translate(a,b);c.scale(s,s);c.fill(new Path2D(SPARK));c.restore()}
 c.restore()
}
// Paper grain is identical on every card, so it is drawn once and reused.
const grains={}
function grain(dark){
 if(grains[dark])return grains[dark]
 const g=document.createElement('canvas'),W=g.width=FRAME.width,H=g.height=FRAME.height,c=g.getContext('2d')
 c.fillStyle=dark?'#fff2cc18':'#50260f10'
 for(let j=0,seed=191;j<17500;j++){seed=seed*16807%2147483647;const x=W*seed/2147483647;seed=seed*16807%2147483647;c.fillRect(x,H*seed/2147483647,1+j%3,1.4)}
 return grains[dark]=g
}
// Mottled paper for the card behind the art: soft watercolor clouds, faint brush drag and fine tooth.
// Built from light and dark only, so it works over any color. The same on every card, so it is drawn once and reused.
let washSheet
function wash(){
 if(washSheet)return washSheet
 const W=FRAME.width,H=FRAME.height,w=250,h=350,small=document.createElement('canvas'),g=document.createElement('canvas'),q=small.getContext('2d'),c=g.getContext('2d')
 small.width=w;small.height=h;g.width=W;g.height=H
 let seed=4177;const R=()=>(seed=seed*16807%2147483647)/2147483647,ease=t=>t*t*(3-2*t)
 const field=(nx,ny)=>{const v=Array.from({length:(nx+2)*(ny+2)},R);return (x,y)=>{const a=x/w*nx,b=y/h*ny,i=a|0,j=b|0,u=ease(a-i),t=ease(b-j),k=j*(nx+2)+i;return ((v[k]*(1-u)+v[k+1]*u)*(1-t)+(v[k+nx+2]*(1-u)+v[k+nx+3]*u)*t)*2-1}}
 const big=field(3,4),mid=field(7,10),low=field(16,22),fine=field(42,58),speck=field(110,154),drag=field(9,120),warp=field(5,7)
 const px=q.createImageData(w,h)
 for(let y=0;y<h;y++)for(let x=0;x<w;x++){
  const X=Math.max(0,Math.min(w-1,x+warp(x,y)*16)),Y=Math.max(0,Math.min(h-1,y+warp(y*w/h,x*h/w)*16)),m=mid(X,Y)
  const v=big(x,y)*.34+m*.34+low(X,Y)*.24+fine(x,y)*.15+speck(x,y)*.09+drag(X,Y)*.12+Math.max(0,1-Math.abs(m-.12)*16)*.12
  const k=(y*w+x)*4;px.data[k]=px.data[k+1]=px.data[k+2]=v>0?255:0;px.data[k+3]=Math.min(255,Math.abs(v)*(v>0?74:88))}
 q.putImageData(px,0,0);c.imageSmoothingQuality='high';c.drawImage(small,0,0,W,H)
 for(let n=0;n<52000;n++){c.fillStyle=n%2?'#ffffff12':'#00000016';c.fillRect(W*R(),H*R(),1+2*R(),1+R())}
 return washSheet=g
}
// The standard Genesis picture: the core form in front of its year in giant letters, printed as one worn poster.
// Everything shares one ink and one paper, so black turns into a dark shade of the background and white into paper.
const POSTER=lock({Daydream:[134,158,176],Lucid:[132,164,152],Hallucination:[176,142,158],Nightmare:[186,140,124],Fantasy:[164,148,180],Slumber:[142,148,178],Wonder:[190,162,110],Dread:[145,154,136]})
let posterSheet
function posterPaper(){ // the paper grain, and a map of where ink wears off. Drawn once and reused
 if(posterSheet)return posterSheet
 const W=FRAME.width,H=FRAME.height,g=document.createElement('canvas'),q=g.getContext('2d');g.width=W;g.height=H
 let seed=77;const R=()=>(seed=seed*16807%2147483647)/2147483647
 const noise=(nx,ny)=>{const v=Array.from({length:(nx+2)*(ny+2)},R);return (x,y)=>{const a=x/W*nx,b=y/H*ny,i=a|0,j=b|0,k=j*(nx+2)+i;let u=a-i,t=b-j;u=u*u*(3-2*u);t=t*t*(3-2*t);return (v[k]*(1-u)+v[k+1]*u)*(1-t)+(v[k+nx+2]*(1-u)+v[k+nx+3]*u)*t}}
 const patch=noise(9,13),mid=noise(60,84),fibre=noise(60,560),fine=noise(420,588),px=q.createImageData(W,H),wear=new Uint8Array(W*H)
 for(let k=0,i=0;k<W*H;k++,i+=4){
  const x=k%W,y=k/W|0,f=fine(x,y),h=patch(x,y),v=(fibre(x,y)-.5)*.55+(f-.5)*.5+(R()-.5)*.55+(h-.5)*.35
  px.data[i]=px.data[i+1]=px.data[i+2]=v>0?255:0;px.data[i+3]=Math.min(255,Math.abs(v)*(v>0?36:46))
  wear[k]=mid(x,y)*.5+f*.62+h*.34>1.105?1:R()<.0012?2:0}
 q.putImageData(px,0,0)
 for(let n=0;n<1500;n++){q.strokeStyle=`rgba(255,252,240,${.1+R()*.3})`;q.lineWidth=.6+R();const x=R()*W,y=R()*H,a=R()*6.3,l=1+R()*R()*11;q.beginPath();q.moveTo(x,y);q.lineTo(x+Math.cos(a)*l,y+Math.sin(a)*l);q.stroke()}
 for(let n=0;n<350;n++){q.fillStyle=`rgba(20,20,10,${.1+R()*.25})`;q.fillRect(R()*W,R()*H,1+R()*1.6,1+R()*1.6)}
 return posterSheet={grain:g,wear}
}
function posterLines(year){ // '18,000 BCE' becomes 18000 over BCE
 const t=year.split(' – ')[0].replace(/^circa\s+/i,'').trim().toUpperCase(),m=/([\d,]+)\s*(.*)/.exec(t)
 return (m?[m[1].replace(/,/g,''),m[2]]:t==='PREHISTORY'?['PRE','HISTORY']:t.split(/\s+/)).filter(Boolean)
}
function poster(type,year,art,float,zoom=1){
 const W=FRAME.width,H=FRAME.height,mk=()=>{const a=document.createElement('canvas');a.width=W;a.height=H;return a},{grain,wear}=posterPaper()
 const bg=POSTER[type]||[150,146,138],ink=bg.map(v=>v*.2),pap=bg.map((v,j)=>v*.18+[222,219,213][j]*.82),rgb=k=>`rgb(${k.map(Math.round)})`
 const o=mk(),c=o.getContext('2d'),base=968;c.fillStyle=rgb(bg);c.fillRect(0,0,W,H)
 const face=n=>n+'px '+FONT.year,T=posterLines(year).map(t=>{c.font=face(400);let m=c.measureText(t);const f=400*880/(m.actualBoundingBoxRight+m.actualBoundingBoxLeft);c.font=face(f);m=c.measureText(t);return {t,f,h:m.actualBoundingBoxAscent+m.actualBoundingBoxDescent,d:m.actualBoundingBoxDescent,l:m.actualBoundingBoxLeft}})
 const tall=T.reduce((n,q)=>n+q.h,0)+16*Math.max(0,T.length-1),sq=Math.min(1,755/Math.max(1,tall))
 c.save();c.translate(0,base-tall*sq);c.scale(1,sq);c.fillStyle=yearGold(c,tall);let y=0;for(const q of T){y+=q.h;c.font=face(q.f);c.fillText(q.t,60+q.l,y-q.d);y+=16}c.restore()
 if(art){
  const a=mk(),u=a.getContext('2d',{willReadFrequently:true}),[sx,sy,sw,sh]=bounds(art),k=Math.min(870/sw,760/sh)*zoom,w=sw*k,h=sh*k
  const foot=!float?base+4:h<500?600+h/2:962 // a long flier hangs in the middle, a tall one ends where the others stand
  u.imageSmoothingQuality='high';u.drawImage(art,sx,sy,sw,sh,500-w/2,foot-h,w,h)
  const D=u.getImageData(0,0,W,H),p=D.data
  for(let i=0,m=0;i<p.length;i+=4,m++)if(p[i+3]){
   const lum=.3*p[i]+.59*p[i+1]+.11*p[i+2]
   for(let j=0;j<3;j++)p[i+j]=(ink[j]+(lum*.3+p[i+j]*.7)/255*(pap[j]+14-ink[j]))*(.9+bg[j]/1700)
   if(wear[m]===1&&lum<200)p[i+3]*=.5;else if(wear[m]===2)p[i+3]*=.3}
  u.putImageData(D,0,0);c.drawImage(a,0,0)}
 if(!float){ // a rough line of ink to stand on
  let seed=311;const R=()=>(seed=seed*16807%2147483647)/2147483647,x0=66,x1=934,at=x=>{const t=(x-x0)/(x1-x0);return Math.min(1,Math.min(t,1-t)*6)},b=base+4
  c.fillStyle=rgb(ink);c.beginPath();c.moveTo(x0,b);for(let x=x0;x<=x1;x+=3)c.lineTo(x,b-(2.2+R()*2.4)*at(x));for(let x=x1;x>=x0;x-=3)c.lineTo(x,b+(5+R()*3)*at(x));c.fill()
  for(let j=0;j<60;j++)c.fillRect(x0-14+R()*(x1-x0+28),b-4+R()*13,1+R()*4,1+R()*1.6)}
 c.drawImage(grain,0,0)
 return o
}
// How the stats at the top right are drawn. Two approved designs: 'numbers' is in use, 'corner' is saved for later.
const STATS='numbers'
// Gold foil for the giant year
function yearGold(c,h){const g=c.createLinearGradient(50,0,684,h);[[0,'#b9812f'],[.16,'#f0cd7c'],[.3,'#c98f38'],[.46,'#fbe6a6'],[.58,'#d9a448'],[.74,'#a86f26'],[.88,'#eec673'],[1,'#b57c2d']].forEach(q=>g.addColorStop(...q));return g}
// Small print at the bottom of every card. Fill in the company once and every card follows. It is left out while empty. The set name comes from each card.
const PRINT=lock({game:'INSOMNIA',mark:'™',year:2026,company:''})

// Textured silver holo for the Genesis border: brushed silver, a soft rainbow, then fine etched lines and glints.
// The same on every card, so it is drawn once and reused.
let holoSheet
function holoSilver(){
 if(holoSheet)return holoSheet
 const g=document.createElement('canvas'),W=g.width=FRAME.width,H=g.height=FRAME.height,c=g.getContext('2d')
 let f=c.createLinearGradient(0,0,W,H);for(let n=0;n<=12;n++)f.addColorStop(n/12,n%2?'#8d98a2':'#f7f9fa');c.fillStyle=f;c.fillRect(0,0,W,H)
 const hue=['#ff9ec4','#ffd79a','#fbf6a0','#a4f0c0','#9adcff','#b7b0ff','#f0a8f2']
 f=c.createLinearGradient(0,H*.1,W,H*.9);for(let n=0;n<=28;n++)f.addColorStop(n/28,hue[n%7]);c.globalCompositeOperation='multiply';c.globalAlpha=.25;c.fillStyle=f;c.fillRect(0,0,W,H)
 c.globalCompositeOperation='source-over'
 for(let r=8,n=0;r<1560;r+=4.5,n++){ // etched swirl, a light groove beside a dark one
  c.beginPath();for(let k=0;k<=220;k++){const q=2*Math.PI*k/220,d=r+Math.sin(q*7+r/46)*9+Math.sin(q*3-r/90)*16;c.lineTo(180+d*Math.cos(q),240+d*Math.sin(q))}
  c.globalAlpha=n%2?.5:.3;c.strokeStyle=n%2?'#ffffff':'#4a5563';c.lineWidth=1.7;c.stroke()}
 let seed=313;const R=()=>(seed=seed*16807%2147483647)/2147483647
 c.fillStyle='#fff';for(let n=0;n<1500;n++){c.globalAlpha=.45+.5*R();const x=W*R(),y=H*R(),q=1.2+2.6*R()*R();c.beginPath();c.moveTo(x,y-q*2);c.lineTo(x+q*.6,y);c.lineTo(x,y+q*2);c.lineTo(x-q*.6,y);c.fill()}
 return holoSheet=g
}
// Holo finish for the art window only: soft rainbow bands, a bright sweep, fine lines and glints.
function foil(c,X,Y,w,h){
 const hue=['#ff5fa8','#ffb347','#fff36b','#5dffa6','#53c8ff','#8f7dff','#ff6bf0']
 c.save();c.translate(X,Y)
 let g=c.createLinearGradient(0,0,w,h);for(let n=0;n<=21;n++)g.addColorStop(n/21,hue[n%7])
 c.globalCompositeOperation='overlay';c.globalAlpha=.34;c.fillStyle=g;c.fillRect(0,0,w,h)
 c.globalCompositeOperation='screen';c.globalAlpha=.14;c.fillRect(0,0,w,h)
 g=c.createLinearGradient(0,h*.1,w,h*.75);for(const [a,k] of [[0,'00'],[.2,'00'],[.29,'70'],[.35,'10'],[.42,'48'],[.5,'00'],[.72,'00'],[.8,'50'],[.88,'00'],[1,'00']])g.addColorStop(a,'#ffffff'+k)
 c.globalAlpha=1;c.globalCompositeOperation='soft-light';c.fillStyle=g;c.fillRect(0,0,w,h);c.globalCompositeOperation='screen';c.globalAlpha=.45;c.fillRect(0,0,w,h)
 c.globalCompositeOperation='overlay';c.globalAlpha=.3;c.strokeStyle='#fff';c.lineWidth=1.6;c.beginPath();for(let k=-h;k<w+h;k+=9){c.moveTo(k,0);c.lineTo(k+h*.55,h)}c.stroke()
 let seed=977;const R=()=>(seed=seed*16807%2147483647)/2147483647
 c.globalCompositeOperation='screen';for(let n=0;n<240;n++){const x=w*R(),y=h*R(),q=R(),s=2+13*q*q*q*q;c.globalAlpha=.35+.6*R();c.fillStyle=n%3?'#fff':hue[n%7];c.beginPath();for(let j=0;j<8;j++){const r=j%2?s*.2:s;c.lineTo(x+r*Math.sin(Math.PI*j/4),y+r*Math.cos(Math.PI*j/4))}c.fill()}
 c.restore()}
const EDGE='#0d0a10'
const GOLD='#ffd676' // names, and all lettering on a full-art Genesis

// Borders name the edition: white Basic, textured silver holo Genesis (holoSilver), gold Zeitgeist.
const RIM=lock({
 distorted:{stops:['#3a3842','#141318','#2c2a33','#0e0d12','#35333d'],line:'#000000'},
 silver:{stops:['#eef2f5','#8f9aa3','#dfe5e9','#7d8892','#c3ccd3'],line:'#4d5760'},
 gold:{stops:['#f9e4a6','#c8923a','#f6da90','#b57c28','#eec76f'],line:'#7c5316'},
 white:{stops:['#ffffff','#ffffff'],line:'#cfc9bd'},
 novelty:{stops:['#ffb3d9','#ffd9a0','#c6f5c4','#9fe3ff','#c9b3ff','#ffb3e6','#ffe3a8','#a8f0dc'],line:'#5b4a7d'},
 mythic:{stops:['#1c1850','#070619','#2a2168','#070619','#1c1850'],line:'#f0c765'}
})
// Special versions of the Zeitgeist template.
const SPECIAL=lock({
 distorted:{label:'DISTORTED',paper:'#0c0b10',accent:['#f3ece0','#f3ece0'],specks:['#ffffff']},
 novelty:{label:'NOVELTY',paper:'#120f1d',accent:['#ffb3d9','#ffd9a0','#b9f2c0','#9fe3ff','#cdb8ff'],specks:['#ffb3d9','#ffd9a0','#b9f2c0','#9fe3ff','#cdb8ff']},
 mythic:{label:'MYTHIC',paper:'#090820',accent:['#fff0bd','#e2ab48','#fff0bd'],specks:['#fff6da','#f0c765']}
})
// Realm badges, below the era badge: where a Somni can exist. Both is one badge split in two.
const REALM=lock({Somnia:['Somnia'],Earth:['Earth'],Both:['Somnia','Earth']})
const LAND='M22 12 C38 5 54 14 50 27 C47 38 37 36 35 46 C46 50 52 61 43 75 C38 88 31 86 29 72 C27 58 12 50 9 36 C9 24 13 16 22 12Z M62 16 C80 10 96 26 98 44 C94 54 86 51 84 61 C82 77 72 83 67 69 C65 58 54 57 56 44 C58 35 55 23 62 16Z'

// Era badges, just below the type tab. Each era has its own shape, symbol and letter. Symbols sit on a 100 x 100 grid.
const ERA=lock({
 Ancient:{shape:'stone',fill:['#f3e6c8','#c9ae80'],ink:'#4a2a16',line:'#6b4226', // flame
  d:'M52 4 C58 28 84 40 84 66 C84 87 68 97 50 97 C32 97 16 87 16 66 C16 51 26 43 31 30 C35 40 39 45 44 45 C50 35 46 18 52 4Z M50 89 C40 89 33 81 36 70 C39 61 48 60 50 48 C58 60 67 64 65 75 C63 84 58 89 50 89Z'},
 Primitive:{shape:'coin',fill:['#e9a95a','#8f5420'],ink:'#fff6e0',line:'#4f2c0c', // castle tower
  d:'M12 6 H28 V18 H42 V6 H58 V18 H72 V6 H88 V36 H80 V97 H60 V74 C60 60 40 60 40 74 V97 H20 V36 H12Z'},
 Modern:{shape:'square',fill:['#2b3c68','#0d1428'],ink:'#d9f1ff',line:'#7fc4e8', // lightning
  d:'M60 2 L16 57 H45 L36 98 L84 40 H54Z'}
})
const typeOf=nature=>{const n=(nature||'').split('/')[0].trim().toLowerCase();return Object.keys(TYPES).find(k=>k.toLowerCase()===n)}

// Era, Region and Catalyst: one giant symbol, one big word, no frame. The Era and Region symbols are the badges Somni cards carry.
const STAGE={
 ancient:{sky:['#2a0f1c','#8f2f1f','#f08a3c'],hill:['#b8472a','#7a2a22','#431820','#1d0c16'],line:'#ffd9a0',ray:'#ffcf8a'},
 primitive:{sky:['#122a2a','#2e6a55','#e6b85a'],hill:['#6c8f52','#3c6646','#1f4238','#0d2222'],line:'#ffe9b0',ray:'#fff0b0'},
 modern:{sky:['#070d2c','#1b3a8c','#4fc3e8'],hill:['#2f6fc0','#1f4796','#142a66','#080f30'],line:'#c5f0ff',ray:'#b8f0ff'},
 somnia:{sky:['#160a3a','#5a2ba8','#f0a0d8'],hill:['#a860d0','#6c38b0','#3d2080','#180c40'],line:'#ffe7b0',ray:'#ffd9f4'},
 earth:{sky:['#0b3558','#2a8fc0','#c9f0d0'],hill:['#7cc070','#3f9660','#1f6650','#0b3336'],line:'#f4ffd8',ray:'#ffffff'},
 catalyst:{sky:['#2a0640','#a3166e','#ffb347'],hill:['#7a1470','#540e5c','#330a46','#16052a'],line:'#ffe7a8',ray:'#fff0b8'},
}
const rnd=s=>()=>(s=s*16807%2147483647)/2147483647
const stageOf=(i,typed)=>i===6?'catalyst':(i===4?['ancient','primitive','modern']:['somnia','earth']).find(k=>k===(typed||'').trim().toLowerCase())||(i===4?'modern':'somnia')
function stage(c,i,v,art,frame){
 const [word='',typed='',sub='']=v,id=stageOf(i,typed),k=STAGE[id],R=rnd(id.length*977+id.charCodeAt(0)),h=k.hill,W=FRAME.width,H=FRAME.height,P=Math.PI,X=500,Y=540
 c.save();c.beginPath();c.roundRect(0,0,W,H,FRAME.rim.corner);c.clip()
 if(art){const q=Math.max(W/art.width,H/art.height);c.drawImage(art,(W-art.width*q)/2,(H-art.height*q)/2,art.width*q,art.height*q)}else{ // scenery stands in until a card has its own art
 let g=c.createLinearGradient(0,0,0,1000);k.sky.forEach((q,n)=>g.addColorStop([0,.5,1][n],q));c.fillStyle=g;c.fillRect(0,0,W,H)
 // rays from the emblem
 c.save();c.translate(X,Y);const N=id==='catalyst'?28:36;for(let n=0;n<N;n++){c.rotate(2*P/N);const f=c.createLinearGradient(0,0,0,1100);f.addColorStop(.2,k.ray+(id==='catalyst'?'70':'3c'));f.addColorStop(1,k.ray+'00');c.fillStyle=f;c.beginPath();const w=Math.tan(P/N/2)*1300;c.moveTo(0,0);c.lineTo(-w,1300);c.lineTo(w,1300);c.fill()}c.restore()
 if(['ancient','somnia','modern','catalyst'].includes(id))for(let n=0;n<150;n++){c.globalAlpha=.25+.7*R();c.fillStyle='#fff6dc';const s=1+3.4*R()*R();c.beginPath();c.arc(W*R(),760*R(),s,0,7);c.fill()}c.globalAlpha=1
 const poly=(p,f)=>{c.fillStyle=f;c.beginPath();p.forEach((q,n)=>n?c.lineTo(...q):c.moveTo(...q));c.closePath();c.fill()}
 const ridge=(y,a,f,seed,jag)=>{const r=rnd(seed),p=[[0,H],[0,y]];for(let x=0;x<=W;x+=jag?60+r()*70:14)p.push([x,jag?y-(r()-.35)*a:y-Math.sin(x/170+seed)*a*.5-Math.sin(x/67+seed*2)*a*.12]);p.push([W,y],[W,H]);poly(p,f)}
 if(id==='ancient'){ridge(850,190,h[0],7,1);ridge(930,130,h[1],19,1)
  const st=(x,y,w,t,q)=>poly([[x-w/2,y],[x-w/2+6*q,y-t],[x+w/2-8,y-t-10*q],[x+w/2,y]],h[2]);ridge(1010,36,h[2],3)
  st(110,1020,54,170,1);st(210,1020,50,160,-1);poly([[70,868],[250,850],[252,820],[68,834]],h[2]);st(300,1030,44,120,1);st(760,1020,50,130,1);st(850,1012,56,190,1);st(945,1012,50,184,1);poly([[806,838],[985,836],[982,800],[812,804]],h[2]);ridge(1090,30,h[3],5)}
 if(id==='primitive'){ridge(860,130,h[0],3);ridge(930,90,h[1],6)
  const tw=(x,b,w,t,f,roof)=>{c.fillStyle=f;c.fillRect(x,b-t,w,t+200);if(roof)poly([[x-10,b-t],[x+w/2,b-t-w*1.35],[x+w+10,b-t]],f);else for(let q=0;q<4;q++)c.fillRect(x-6+q*(w+12)/3.6,b-t-20,(w+12)/7,22)}
  tw(60,1000,80,190,h[2],1);tw(140,1000,150,95,h[2]);tw(275,1000,60,150,h[2],1);tw(680,1000,64,130,h[2],1);tw(735,1000,170,90,h[2]);tw(880,1000,86,230,h[2],1)
  c.fillStyle='#ffd676';for(const [x,y] of [[92,870],[92,920],[296,900],[704,915],[914,830],[914,890],[800,950],[200,950]]){c.beginPath();c.roundRect(x,y,14,26,7);c.fill()}ridge(1010,26,h[2],4);ridge(1085,34,h[3],8)}
 if(id==='modern'){for(const [n,y0,mn,mx,f,w0] of [[0,900,60,230,h[0],58],[1,960,60,250,h[1],70],[2,1030,40,210,h[2],84]]){let x=-20;while(x<W){const w=w0*(.7+R()*.7),edge=Math.abs(x+w/2-500)/500,t=mn+(mx-mn)*R()*(.35+edge);c.fillStyle=f;c.fillRect(x,y0-t,w,H);if(R()>.7)c.fillRect(x+w/2-3,y0-t-50,6,52)
    if(n){c.fillStyle=R()>.3?'#ffe08a':'#9fe8ff';for(let yy=y0-t+18;yy<y0+40;yy+=24)for(let xx=x+12;xx<x+w-14;xx+=20)if(R()>.55)c.fillRect(xx,yy,9,12)}x+=w+3}}ridge(1085,14,h[3],3)}
 if(id==='somnia'){ridge(980,120,h[0]+'aa',2)
  const isle=(x,y,s,f,t)=>{c.save();c.translate(x,y);c.scale(s,s);poly([[-130,0],[-96,46],[-62,58],[-34,128],[-6,92],[22,170],[46,84],[86,62],[128,0]],f);c.fillStyle=t;c.beginPath();c.ellipse(0,0,132,24,0,0,7);c.fill();c.fillStyle=f;for(const [a,b,r] of [[-60,-52,38],[-24,-72,46],[52,-44,34]]){c.fillRect(a-5,b,10,-b);c.beginPath();c.arc(a,b,r,0,7);c.fill()}
   const w=c.createLinearGradient(0,10,0,330);w.addColorStop(0,'#fff6');w.addColorStop(1,'#fff0');c.restore()}
  isle(140,800,1,h[2],h[0]);isle(870,740,.86,h[2],h[0]);isle(300,980,.5,h[1],h[0]);isle(725,960,.62,h[1],h[0])
  const cl=(y,f,s)=>{const r=rnd(s);c.fillStyle=f;for(let x=-40;x<W+60;x+=70){c.beginPath();c.arc(x,y+r()*26,58+r()*46,0,7);c.fill()}c.fillRect(0,y+20,W,H)};cl(1050,h[1],5);cl(1105,h[2],9);cl(1165,h[3],4)}
 if(id==='earth'){c.fillStyle='#e4f4f6';for(const [x,y,s] of [[150,300,1],[860,230,.9],[900,640,.7],[90,650,.8]]){for(const [a,b,r] of [[-60,8,34],[-14,-14,50],[44,2,38]]){c.beginPath();c.arc(x+a*s,y+b*s,r*s,0,7);c.fill()}c.beginPath();c.roundRect(x-96*s,y+2*s,178*s,42*s,21*s);c.fill()}
  ridge(860,150,'#5aa6b8',21,1);ridge(910,110,h[0],2);ridge(970,90,h[1],5);for(let n=0;n<34;n++){const x=n*31+R()*16,y=1035-Math.abs(x-500)*.09+R()*20,s=34+R()*40;poly([[x-s*.42,y],[x,y-s*2],[x+s*.42,y]],h[2])}ridge(1040,40,h[2],4);ridge(1095,30,h[3],8)}
 if(id==='catalyst'){ridge(1050,30,h[1],3);const r=rnd(77);for(const [y,f,s] of [[960,h[1],30],[1030,h[2],40],[1110,h[3],52]])for(let x=-10;x<W+40;x+=s*1.75){const q=x+r()*14,b=y+r()*22-Math.abs(q-500)*.1;c.fillStyle=f;c.beginPath();c.arc(q,b,s*.52,0,7);c.fill();c.beginPath();c.roundRect(q-s,b+s*.45,s*2,H,s*.8);c.fill();if(r()>.72){c.save();c.translate(q+(q<500?s*.75:-s*.75),b+s*.7);c.rotate((500-q)/900);c.beginPath();c.roundRect(-s*.2,-s*2.3,s*.4,s*2.5,s*.2);c.fill();c.restore()}}}
 }
 // giant emblem
 const glow=(r,col)=>{const f=c.createRadialGradient(X,Y,r*.6,X,Y,r*1.5);f.addColorStop(0,col+'b0');f.addColorStop(1,col+'00');c.fillStyle=f;c.fillRect(0,0,W,1100)}
 const icon=(d,s,f)=>{c.save();c.translate(X,Y);c.scale(s,s);c.translate(-50,-50);c.fillStyle=f;c.fill(new Path2D(d),'evenodd');c.restore()}
 const lit=(a,b)=>{const f=c.createLinearGradient(X-260,Y-290,X+260,Y+290);f.addColorStop(0,a);f.addColorStop(1,b);return f}
 const sh=on=>{c.shadowColor=on?'#0009':'transparent';c.shadowBlur=on?50:0;c.shadowOffsetY=on?16:0}
 const E=ERA
 if(id==='ancient'){glow(300,'#ffb45a');const cut=[1,.95,1.02,.94,1,.96,1.03,.95,1,.93,1.02,.96],ring=r=>{c.beginPath();cut.forEach((q,n)=>{const a=2*P*n/12-.2;c.lineTo(X+r*q*Math.cos(a),Y+r*q*Math.sin(a))});c.closePath()};sh(1);ring(300);c.fillStyle=lit('#fbeccb','#c49a62');c.fill();sh(0);c.strokeStyle='#4a2415';c.lineWidth=14;c.lineJoin='round';c.stroke();ring(262);c.lineWidth=5;c.strokeStyle='#8a5a35';c.stroke();icon(E.Ancient.d,4.1,'#a8321c')}
 if(id==='primitive'){glow(300,'#ffe08a');c.beginPath();c.arc(X,Y,300,0,7);sh(1);c.fillStyle=lit('#f4c06a','#8f5420');c.fill();sh(0);c.strokeStyle='#3d220a';c.lineWidth=14;c.stroke();c.fillStyle='#fff0c8';for(let n=0;n<48;n++){c.beginPath();c.arc(X+264*Math.cos(2*P*n/48),Y+264*Math.sin(2*P*n/48),8,0,7);c.fill()}c.beginPath();c.arc(X,Y,230,0,7);c.lineWidth=5;c.strokeStyle='#5d360f';c.stroke();icon(E.Primitive.d,3.5,'#3d220a')}
 if(id==='modern'){glow(310,'#7fe0ff');c.beginPath();c.roundRect(X-275,Y-275,550,550,92);sh(1);c.fillStyle=lit('#2b4a9c','#0a1130');c.fill();sh(0);c.strokeStyle='#bff0ff';c.lineWidth=14;c.stroke();c.beginPath();c.roundRect(X-238,Y-238,476,476,64);c.lineWidth=4;c.strokeStyle='#7fc4e8';c.stroke();c.shadowColor='#7fe8ff';c.shadowBlur=60;icon(E.Modern.d,4.4,'#e4fbff');sh(0)}
 if(id==='somnia'){glow(310,'#ffe0a0');{const m=document.createElement('canvas');m.width=W;m.height=H;const q=m.getContext('2d');q.fillStyle=lit('#fff8da','#ffc870');q.beginPath();q.arc(X-20,Y,300,0,7);q.fill();q.globalCompositeOperation='destination-out';q.beginPath();q.arc(X+100,Y-62,238,0,7);q.fill();sh(1);c.drawImage(m,0,0);sh(0)}c.fillStyle='#fffbe8';c.shadowColor='#fff';c.shadowBlur=30;c.beginPath();for(let j=0;j<8;j++){const r=j%2?26:112;c.lineTo(X+118+r*Math.sin(P*j/4),Y-52+r*Math.cos(P*j/4))}c.fill();sh(0)}
 if(id==='earth'){glow(310,'#ffffff');c.beginPath();c.arc(X,Y,300,0,7);sh(1);const f=c.createRadialGradient(X-110,Y-120,20,X,Y,320);f.addColorStop(0,'#8fdcff');f.addColorStop(1,'#1565b0');c.fillStyle=f;c.fill();sh(0);c.save();c.clip();c.save();c.translate(X-300,Y-285);c.scale(5.9,5.9);c.fillStyle='#4fb35c';c.fill(new Path2D(LAND));c.restore();c.beginPath();c.rect(0,0,W,H);c.moveTo(X+275,Y-55);c.arc(X-50,Y-55,325,0,7);c.fillStyle='#06264a50';c.fill('evenodd');c.restore();c.beginPath();c.arc(X,Y,300,0,7);c.strokeStyle='#f4ffea';c.lineWidth=12;c.stroke()}
 if(id==='catalyst'){glow(330,'#fff0b0');const star=(r,t,f)=>{c.beginPath();for(let j=0;j<16;j++){const q=j%2?r*t:j%4?r*.62:r;c.lineTo(X+q*Math.sin(P*j/8),Y+q*Math.cos(P*j/8))}c.closePath();c.fillStyle=f;c.fill()};sh(1);star(400,.42,'#ffcf5a');sh(0);star(350,.42,'#fff6d6');c.font='italic bold 420px Fraunces';c.textAlign='center';c.lineJoin='round';const m=c.createLinearGradient(0,Y-150,0,Y+150);[[0,'#ffe08a'],[.46,'#f0a02c'],[.52,'#c4167a'],[1,'#5a0e78']].forEach(q=>m.addColorStop(...q));c.strokeStyle='#2a0640';c.lineWidth=26;c.strokeText('Z',X-8,Y+148);c.fillStyle=m;c.fillText('Z',X-8,Y+148)}
 // words
 {const f=c.createLinearGradient(0,1040,0,1180);f.addColorStop(0,h[3]+'00');f.addColorStop(1,h[3]);c.fillStyle=f;c.fillRect(0,1040,W,H)}
 c.textAlign='center';c.fillStyle=k.line
 if(!frame){let z=172;do c.font='bold '+(z-=4)+'px '+FONT.display;while(z>40&&c.measureText(word).width>820);c.shadowColor='#0008';c.shadowBlur=18;c.shadowOffsetY=5;c.fillText(word,X,1238);sh(0)
  z=41;do c.font='italic '+--z+'px '+FONT.body;while(z>20&&c.measureText(sub).width>820);c.fillText(sub,X,1303)}
 c.font='bold 34px '+FONT.display;c.letterSpacing='14px';c.fillText(kinds[i].toUpperCase(),X+7,100);c.letterSpacing='0px'
 const g2=rnd(5);for(let n=0;n<26000;n++){c.fillStyle=n%2?'#ffffff12':'#0000001c';c.fillRect(W*g2(),H*g2(),2,2)}
 c.fillStyle=k.line;c.globalAlpha=.85;c.textAlign='left';c.font='bold 25px '+FONT.display;c.fillText(PRINT.game,66,1322);{const w=c.measureText(PRINT.game).width;c.font='bold 15px '+FONT.display;c.fillText(PRINT.mark,68+w,1315)}
 c.font='bold 18px '+FONT.body;c.fillText(['©',PRINT.year,PRINT.company].filter(Boolean).join(' '),66,1346);c.textAlign='right';if(!frame&&v[8])c.fillText(v[8],934,1346)
 if(v[9]){c.font='bold 23px '+FONT.display;c.fillText(v[9],934,1322)}
 c.strokeStyle=k.line;c.globalAlpha=.75;c.lineWidth=4;c.beginPath();c.roundRect(30,30,W-60,H-60,46);c.stroke();c.restore()
 return true}

/* i: template index in kinds. d: {v:[name,type,meta,move,effect,more,second,aura,serial,set],mode,zoom,x,y,framed}
   framed: false gives a full-art Zeitgeist. A Basic is always framed.
   A Genesis fills the card: flat: true stands a cut-out character in front of its year, otherwise the art is a painted scene.
   yearBehind: true when a finished picture already has the year in it. The year under the name is then left out.
   float: true when that character flies, so it gets no ground line. backdrop: true draws the year without a character.
   holo: true gives a foil finish: the art on a framed card, the whole picture on full art.
   sub: the epithet, if title is something else. power: attack and defense, such as [3,4]. Leave it out until the numbers are set.
   dice: how many dice each attack throws, such as [2,1]. Leave it out until the counts are set.
   flat: true when the art is a cut-out character. On a Basic it stands on scene, or the type pattern.
   era: Ancient, Primitive or Modern. realm: Somnia, Earth or Both.
   special: novelty or mythic, Zeitgeist only. distorted draws the Distorted card: from is the old type, title is the year.
   through: the year this identity ended in a Distortion.
   lineArt: true when a Human's art is a drawing on plain paper.
   Era, Region and Catalyst use only name, type (Ancient, Somnia and so on) and title, the small line. Art, if any, replaces the scenery.
   art: decoded image or null. frame: true draws only the frame and type tab.
   Returns false when the text cannot fit. */
function draw(cv,i,d,art,frame=false){
 const W=FRAME.width,H=FRAME.height,T=FRAME.text
 cv.width=W;cv.height=H
 if(i>3)return stage(cv.getContext('2d'),i,d.v,art,frame)
 const c=cv.getContext('2d'),p=Math.PI,z=i===1,basic=i===2
 const somni=i<3&&!d.special,tall=z&&d.framed===false
 const F=somni?FRAME.first:tall?FRAME.tall:FRAME.zeit
 const v=frame?['',d.v[1]||'']:d.v
 let [name='',typed='',meta='',move='',effect='',more='',second='',stake='',serial='',set='']=v
 const broken=z&&d.special==='distorted'&&!!typeOf(d.from),BONE='#f6efe2'
 const origin=(i===0&&/^origin$/i.test(second))||(broken&&/^event$/i.test(second))
 if(origin)[move,effect,second,more]=['',more,move,effect]
 if(i===0&&d.through&&meta)meta+=' – '+d.through // a Genesis shows the whole lifespan
 const nature=i<3?typed.split('/')[0].trim():typed // canon: one type per Somni
 const type=i<3?typeOf(nature):undefined
 const extra=z?SPECIAL[d.special]:null,was0=broken?typeOf(d.from):null,oldC=was0?TYPES[was0].color:'#888',oldL=was0?FLAT[was0]:'#ccc',newC=type?TYPES[type].color:'#888',newL=type?FLAT[type]:'#ccc'
 const blend=list=>{const g=c.createLinearGradient(60,0,940,0);list.forEach((k,n)=>g.addColorStop(n/(list.length-1),k));return g}
 const paper=extra?extra.paper:z?'#0b0a0d':'#fff0d7'
 const ink=i===3?'#17131c':z?'#fff0d7':'#211d22'
 const accent=extra?blend(extra.accent):colors[i]
 const rim=basic||i===3?RIM.white:z?RIM[extra?d.special:'gold']:RIM.silver

 function rect(x,y,w,h,f){c.fillStyle=f;c.fillRect(x,y,w,h)}
 // Long words get a smaller size instead of being squeezed.
 // Full art has no tint. Each letter carries its own dark edge instead, so the art keeps its color.
 let edged=tall // lettering sits straight on the art
 function edge(t,x,y,s){
  if(!edged)return
  c.save();c.lineJoin='round';c.strokeStyle=EDGE;c.lineWidth=Math.max(5,s*.085);c.shadowColor=EDGE;c.shadowBlur=10;c.shadowOffsetX=0;c.shadowOffsetY=2
  c.strokeText(t,x,y);c.restore()
 }
 function txt(t,x,y,s,w,k=ink,align='left',font=s=>'bold '+s+'px '+FONT.display){
  c.textAlign=align;c.fillStyle=k;c.font=font(s)
  while(c.measureText(t).width>w&&s>14)c.font=font(--s)
  edge(t,x,y,s);c.fillText(t,x,y)
 }
 function caps(t,x,y,s,w,k=accent,align='left'){if(!(frame&&t===nature))txt(t.toUpperCase(),x,y,s,w,k,align)}
 function circle(x,y,r,k,l=0){c.beginPath();c.arc(x,y,r,0,2*p);if(l){c.strokeStyle=k;c.lineWidth=l;c.stroke()}else{c.fillStyle=k;c.fill()}}
 function stroke(a,k,l=3){c.beginPath();for(let j=0;j<a.length;j+=2)c.lineTo(a[j],a[j+1]);if(edged){c.strokeStyle=EDGE;c.lineWidth=l+3;c.stroke()}c.strokeStyle=k;c.lineWidth=l;c.stroke()}
 function star(x,y,s,k){c.beginPath();for(let j=0;j<8;j++){const r=j%2?s*.27:s;c.lineTo(x+r*Math.sin(p*j/4),y+r*Math.cos(p*j/4))}c.closePath();if(edged){c.strokeStyle=EDGE;c.lineWidth=4;c.lineJoin='round';c.stroke()}c.fillStyle=k;c.fill()}
 function fade(y,h,a,b){const g=c.createLinearGradient(0,y,0,y+h);g.addColorStop(0,paper+a);g.addColorStop(1,paper+b);rect(0,y,W,h,g)}

 // Text block. The footer never moves. Extra lines push the panel up over the art.
 function wrap(h,t,size,style='normal',room=T.width){
  const rows=[[]];let w=0
  for(const [words,weight,col] of [[h+(h&&t?'  ·':''),'bold',accent],[t,style,ink]]){
   if(!words)continue
   for(const word of words.split(/\s+/)){
    const f=weight+' '+size+'px '+FONT.body;c.font=f;const len=c.measureText(word).width
    if(w+len>room&&w){rows.push([]);w=0}
    rows.at(-1).push([word,len,f,col]);w+=len+size*.26
   }
  }
  return rows
 }
 // Centered text gets lines of similar length, so no word is left alone.
 function balance(h,t,s,style,room){
  let rows=wrap(h,t,s,style,room)
  for(room-=20;room>420;room-=20){const next=wrap(h,t,s,style,room);if(next.length>rows.length)break;rows=next}
  return rows
 }
 const lines=(h,t,style)=>wrap(h,t,size,style)
 let size=T.size,one,two,grow,low,step
 for(;;size--){
  step=size+T.leading
  one=move||effect?lines(move,effect,origin?'italic':'normal'):[];two=second||more?lines(second,more,'normal'):[]
  low=Math.max(0,two.length-T.lines)*step
  grow=low+Math.max(0,one.length-(two.length?T.lines:T.lines*2))*step
  if(grow<=T.maxGrow||size<=T.min)break
 }
 const ok=grow<=T.maxGrow;grow=Math.min(grow,T.maxGrow)

 function eraTag(x,y){ // y is the bottom of the type tab
  const e=ERA[d.era];if(!e||frame)return
  const r=46,cy=y+r+4
  c.save();c.translate(x,cy)
  c.beginPath()
  if(e.shape==='square')c.roundRect(-r+3,-r+3,2*r-6,2*r-6,15)
  else if(e.shape==='coin')c.arc(0,0,r,0,2*p)
  else{const cut=[1,.95,1.02,.94,1,.96,1.03,.95,1,.93,1.02,.96];cut.forEach((k,n)=>{const q=2*p*n/12-.2;c.lineTo(r*k*Math.cos(q),r*k*Math.sin(q))});c.closePath();c.lineJoin='round'}
  const g=c.createLinearGradient(-r,-r,r,r);g.addColorStop(0,e.fill[0]);g.addColorStop(1,e.fill[1])
  c.shadowColor='#000a';c.shadowBlur=12;c.shadowOffsetY=3;c.fillStyle=g;c.fill();c.shadowColor='transparent'
  c.strokeStyle=e.line;c.lineWidth=5;c.stroke()
  if(e.shape==='coin'){c.fillStyle=e.ink+'b0';for(let n=0;n<28;n++){c.beginPath();c.arc(38*Math.cos(2*p*n/28),38*Math.sin(2*p*n/28),1.7,0,7);c.fill()}}
  if(e.shape==='square'){c.strokeStyle=e.line+'80';c.lineWidth=1.6;c.beginPath();c.roundRect(-r+10,-r+10,2*r-20,2*r-20,10);c.stroke()}
  c.fillStyle=e.ink;c.save();c.translate(-15,-32);c.scale(.3,.3);c.fill(new Path2D(e.d),'evenodd');c.restore()
  c.textAlign='center';c.font='bold 34px '+FONT.display;c.fillText(d.era[0],0,26);c.restore()
 }

 function realmTag(x,y,below=!!ERA[d.era]){ // y is the bottom of the type tab. below: leave room for an era badge above it
  const list=REALM[d.realm];if(!list||frame)return
  const r=42,cy=y+(below?104:4)+r
  c.save();c.translate(x,cy)
  c.beginPath();c.arc(0,0,r,0,2*p);c.shadowColor='#000a';c.shadowBlur=12;c.shadowOffsetY=3;c.fillStyle='#140c33';c.fill();c.shadowColor='transparent'
  c.save();c.beginPath();c.arc(0,0,r,0,2*p);c.clip()
  list.forEach((side,n)=>{
   c.save()
   const half=list.length>1
   if(half){c.beginPath();c.moveTo(r,-r);c.lineTo(n?r:-r,n?r:-r);c.lineTo(-r,r);c.closePath();c.clip()}
   const g=c.createRadialGradient(-12,-14,4,0,0,r+6)
   if(side==='Earth'){
    g.addColorStop(0,'#6cc4f2');g.addColorStop(1,'#125a9e');c.fillStyle=g;c.fillRect(-r,-r,2*r,2*r)
    c.fillStyle='#4fae5b';c.translate(-43,-41);c.scale(.86,.86);c.fill(new Path2D(LAND))
   }else{
    g.addColorStop(0,'#6a45c4');g.addColorStop(1,'#170d3d');c.fillStyle=g;c.fillRect(-r,-r,2*r,2*r)
    const [mx,my,m]=half?[-13,-13,16]:[-3,0,25]
    c.fillStyle='#ffe7a8';c.beginPath();c.arc(mx,my,m,.25*p,1.62*p);c.arc(mx+m*.42,my-m*.16,m*.8,1.5*p,.38*p,true);c.closePath();c.fill()
    const [sx,sy,q]=half?[-3,-20,.3]:[13,-6,.5];c.translate(sx,sy);c.scale(q,q);c.translate(-50,-50);c.fill(new Path2D(SPARK))
   }
   c.restore()
  })
  if(list.length>1){c.strokeStyle='#ffe7a8';c.lineWidth=3;c.beginPath();c.moveTo(r,-r);c.lineTo(-r,r);c.stroke()}
  c.restore()
  c.strokeStyle='#ffe7a8';c.lineWidth=4.5;c.beginPath();c.arc(0,0,r,0,2*p);c.stroke();c.restore()
 }

 // Star dust for special cards. Kept behind the lettering and off the art.
 function dust(){
  for(let j=0,seed=77;j<64;j++){
   seed=seed*16807%2147483647;const x=40+920*seed/2147483647;seed=seed*16807%2147483647;const y=(j%4?1000-grow+(370+grow)*seed/2147483647:30+110*seed/2147483647)
   seed=seed*16807%2147483647;const s=3+7*seed/2147483647
   c.globalAlpha=.16+.3*(j%5)/5;star(x,y,s,extra.specks[j%extra.specks.length])
  }
  c.globalAlpha=1
 }

 // Art goes down first and is never touched by the template.
 function paint(){
  const [ax,ay,aw,ah]=F.art,w=art.width,h=art.height,fit=d.mode==='contain'
  const k=(fit?Math.min(aw/w,(somni||tall?ah:815)/h):Math.max(aw/w,ah/h))*(d.zoom||1),a=w*k,b=h*k
  const cy=somni||tall?ay+ah/2:575
  c.drawImage(art,(W-a)/2+(.5-(d.x??.5))*Math.max(800,somni?a-aw:Math.abs(aw-a)),cy-b/2+(.5-(d.y??.5))*Math.max(800,somni?b-ah:Math.abs(ah-b)),a,b)
 }
 const show=art&&!frame

 const TAG_TOP=1311 // top edge of the edition tag
 // Inside edge of the border. The edition tag is part of this one line, so frame and tag are a single piece.
 const tagLabel=()=>extra?extra.label:kinds[i].toUpperCase()
 function tagHalf(){c.save();c.font='bold 36px '+FONT.display;c.letterSpacing='7px';const h=(c.measureText(tagLabel()).width-7)/2+30;c.restore();return h}
 function inside(t,r,h){
  const L=t,E=W-t,B=H-t,a=TAG_TOP-(t-FRAME.rim.width),o=t-FRAME.rim.width,f=h+o*.6
  c.moveTo(L+r,L);c.arcTo(E,L,E,L+r,r);c.arcTo(E,B,E-r,B,r)
  c.arcTo(500+f+34,B,500+f,a,14);c.arcTo(500+f,a,500,a,10);c.arcTo(500-f,a,500-f-34,B,10);c.arcTo(500-f-34,B,L+r,B,14)
  c.arcTo(L,B,L,B-r,r);c.arcTo(L,L,L+r,L,r);c.closePath()
 }
 function border(){
  const {width:t,radius,corner}=FRAME.rim,g=c.createLinearGradient(0,0,W,H),h=tagHalf()
  rim.stops.forEach((k,n)=>g.addColorStop(n/(rim.stops.length-1),k))
  c.save();c.beginPath();c.rect(0,0,W,H);inside(t,radius,h);c.fillStyle=g;c.fill('evenodd')
  if(i===0){c.save();c.clip('evenodd');c.drawImage(holoSilver(),0,0);c.restore()}
  c.strokeStyle=rim.line;c.lineWidth=3;c.beginPath();inside(t,radius,h);c.stroke()
  c.lineWidth=4;c.beginPath();c.roundRect(1,1,W-2,H-2,corner);c.stroke()
  if(broken){
   c.save();c.beginPath();c.rect(0,0,W,H);inside(t,radius,h);c.clip('evenodd')
   {// obsidian: black volcanic glass, chipped into facets, with a cold gloss
    let s3=71;const Q=()=>(s3=s3*16807%2147483647)/2147483647
    c.fillStyle='#07060b';c.fillRect(0,0,W,H)
    const tri=(A,B,C)=>{const v=Q(),k=v>.93?['#a9b0d0','#0d0c14']:v>.74?['#34344a','#08070c']:v>.4?['#17161f','#050408']:['#0b0a10','#020203'],g=c.createLinearGradient(A[0],A[1],(B[0]+C[0])/2,(B[1]+C[1])/2);g.addColorStop(0,k[0]);g.addColorStop(1,k[1]);c.beginPath();[A,B,C].forEach(q=>c.lineTo(...q));c.closePath();c.fillStyle=g;c.fill();c.strokeStyle=v>.74?'#c9cef070':'#4a486440';c.lineWidth=1;c.stroke()}
    const side=(at,len,deep)=>{let u=-20,O=at(u,0),I=at(u,deep);while(u<len+20){const n=u+26+Q()*62,o=at(n,Q()*5),q=at(n+(Q()-.5)*34,deep*(.72+Q()*.5));if(Q()>.5){tri(O,o,I);tri(o,q,I)}else{tri(O,o,q);tri(O,q,I)}O=o;I=q;u=n}}
    side((u,v)=>[u,v],W,58);side((u,v)=>[W-v,u],H,46);side((u,v)=>[u,H-v],W,h?120:58);side((u,v)=>[v,u],H,46)
    // shell-shaped ripples, the way glass chips
    c.lineWidth=1.2;for(let k=0;k<26;k++){const e=k%4,X=e===0?Q()*W:e===1?W-8:e===2?Q()*W:8,Y=e===0?8:e===1?Q()*H:e===2?H-10:Q()*H;for(let r2=8;r2<40;r2+=7){c.strokeStyle='#c4c8f0'+(r2<20?'26':'12');c.beginPath();const st=Q()*6;c.arc(X,Y,r2,st,st+1.7);c.stroke()}}
    // one long shine across the whole card
    c.globalCompositeOperation='screen';const g=c.createLinearGradient(0,0,W,H);for(const [u,k] of [[0,'#00000000'],[.035,'#5a5e9040'],[.05,'#ffffffd0'],[.056,'#2a2c5020'],[.1,'#00000000'],[.2,'#00000000'],[.235,'#4a4c8038'],[.25,'#ffffffe0'],[.262,'#ffffffb0'],[.27,'#30285820'],[.33,'#00000000'],[.56,'#00000000'],[.6,'#3c5a8030'],[.62,'#ffffffd0'],[.627,'#2a2c5020'],[.68,'#00000000'],[.86,'#00000000'],[.905,'#4a3c8038'],[.92,'#ffffffe0'],[.932,'#30285820'],[1,'#00000000']])g.addColorStop(u,k);c.fillStyle=g;c.fillRect(0,0,W,H);c.globalCompositeOperation='source-over'
    // a bright bevel on the inner edge
    c.strokeStyle='#9aa0c8b0';c.lineWidth=4;c.beginPath();inside(t,radius,h);c.stroke();c.strokeStyle='#050408';c.lineWidth=2.5;c.beginPath();inside(t-1,radius,h);c.stroke()
   }
   c.restore()
  }else if(extra){ // jeweled border: a second inner line and star studs, inside the same border width
   c.lineWidth=2;c.strokeStyle=d.special==='mythic'?'#f0c765':'#ffffffcc';c.beginPath();inside(t+9,radius-9,h);c.stroke()
   const gem=d.special==='mythic'?'#ffe39a':'#ffffff'
   for(const x of [12,W-12])for(let n=1;n<8;n++)star(x,H*n/8,n===4?13:8,gem)
   for(const y of [12,H-12])for(let n=1;n<6;n++)star(W*n/6,y,n===3?13:8,gem)
  }
  c.beginPath();c.roundRect(0,0,W,H,corner);c.rect(0,0,W,H);c.clip('evenodd');c.clearRect(0,0,W,H);c.restore()
 }

 // Small print: game and copyright on the left, set and collector number on the right. Each side has room for about 20 letters.
 function smallPrint(put){
  const Y=FRAME.plate.footer-9,big='bold 25px '+FONT.display,small='bold 18px '+FONT.body
  put(PRINT.game,70,Y,big,'left');c.font=big;put(PRINT.mark,72+c.measureText(PRINT.game).width,Y-7,'bold 15px '+FONT.display,'left')
  put(['©',PRINT.year,PRINT.company].filter(Boolean).join(' '),70,Y+22,small,'left')
  if(set&&!frame)put(set,930,Y,'bold 23px '+FONT.display,'right')
  if(serial&&!frame)put(serial,930,Y+22,small,'right')
 }

 // Edition tag lettering. The tag itself is part of the border.
 function editionTag(){
  const deep=type?DEEP[type]:'#3b3340'
  c.save();c.font='bold 36px '+FONT.display;c.letterSpacing='7px';c.textAlign='center'
  c.fillStyle=basic||i===3?deep:broken?BONE:extra&&d.special==='mythic'?GOLD:z?'#2a1705':'#1b2026';if(i===0){c.shadowColor='#fff';c.shadowBlur=9;c.fillText(tagLabel(),503.5,1362)}c.fillText(tagLabel(),503.5,1362);c.restore()
 }

 // Two halves of the same lettering, slipped along a break. Upper half is the old identity, lower half the new.
 function fracture(y,slope,slip,paintIt,cx=500,jag=5,step=26){
  for(const part of [0,1]){const o=document.createElement('canvas');o.width=W;o.height=H;paintIt(o.getContext('2d'),part)
   c.save();c.beginPath();const pts=[];for(let x=-20,n=0;x<=W+20;x+=step,n++)pts.push([x,y+(x-cx)*slope+(n%2?jag:-jag)]);pts.forEach(q=>c.lineTo(...q));if(part){c.lineTo(W+20,H);c.lineTo(-20,H)}else{c.lineTo(W+20,0);c.lineTo(-20,0)}c.closePath();c.clip()
   c.shadowColor='#000c';c.shadowBlur=10;c.shadowOffsetY=3;c.drawImage(o,part?slip:-slip,(part?1:-1)*Math.min(2.5,slip*.75));c.restore()}
 }
 // The year split into words and numbers with their sizes. A range has two large years.
 function yearParts(large,words,small){
  const [,pre,num,suf]=/^(\D*)([\d,]+)\s*(.*)$/.exec(meta)||[0,'',meta,''],big=/\d/.test(num)?large:words
  return [[pre.trim(),small],[num,big],...(/ – /.test(' '+suf+' ')?[[suf.split('–')[0].trim(),small],['–',big*.6],[suf.split('–')[1].trim(),big]]:[[suf,small]])].filter(q=>q[0]).map(([w,z])=>[w.toUpperCase(),z])
 }
 // Type power: every Somni of a type shares one, and it wakes only as a Zeitgeist (a Distorted Somni keeps its own for good). It sits right under the art, above the attacks: symbol and name on a stroke of paint in the type's color, rule in italics beside it. A framed card sets it in a gold bar that joins the border; full art keeps only the gold-edged label. The full wording is on the Game tab (game.js), so change both.
 const POWER={Nightmare:['Paralysis','Its rival cannot block.'],Hallucination:['Trade Places','Your turn: swap for a Hallucination in hand.'],Dread:['It’s Getting Closer','One more die each turn, up to three.'],
  Slumber:['Deep Sleep','Each block brings back two moons.'],Lucid:['Take Control','Turn one die up or down by one.'],Wonder:['And Then Some','Every 6 adds another die.'],
  Daydream:['Head in the Clouds','The first two strikes miss.'],Fantasy:['Make Believe','Use any attack you have on deck.']},POWER_H=54
 // Which moves are attacks and which are blocks, by title. Read from the story text, not final.
 const MOVE={attack:['Sky Dive','Sky Tide','Silent Strike','One Wingbeat','Instigate','Rift','Let Go','Bottomless','Keep Pace','Nowhere to Run','Devour','Hellmouth','Star Sight','Permeate','Critical Mass','Ink Blot','Deep Breath'],
  block:['Make Believe','Double Sight','Stay Awhile','Standstill','Rewind','Loose String','No Harm Done','Gentle Appetite','Tuck In','One Ear Up','Homeward','Fixed Star','Follow the Star','Disperse','Reconstitute','Doodle','Second Sight','Round Again']}
 // Resolve: a banner on the right, the twin of the suit banner. It is the suit's color from top to tip. One numbered moon per point, counted from the top,
 // so the lowest moon left is the Resolve left. The moons are the color of the card's border, so they also name the edition. On a Distorted card the banner is torn and shows the old type color below.
 // The places are the same on every card, so a longer banner always means more Resolve. The right side of the cloth is tucked under the border, so it hangs flush against it.
 const HANG={left:884,right:977,first:82,step:92,most:12,room:70},hangY=k=>HANG.first+k*HANG.step,
  // moons match the card's border: shine is the metal from top left to bottom right, ink the number, edge the outline
  MOON={white:{shine:['#ffffff','#fffaf0','#f3ead8'],ink:'#fff9ee'},silver:{shine:['#ffffff','#8996a3','#eef3f7','#6f7c89'],ink:'#cfd9e2'},gold:{shine:['#fff6c8','#f2bd3f','#ffe590','#c98817'],ink:'#ffd466'},
   distorted:{shine:['#7d82ab','#15141d','#3b3c53','#050408'],ink:'#0b0a10',edge:'#d5d9f5',halo:'#e6e9fb'},novelty:{shine:['#ff8fc7','#ffc46b','#fff08a','#8ff0a8','#7fd4ff','#b79bff'],ink:'#ffffff'},mythic:{shine:['#4a42ad','#100d38','#2a2168'],ink:'#ffe39a',edge:'#f0c765'}},
  hangEnd=N=>N?hangY(N-1)+74:0
 function resolveBanner(N){
  const L=HANG.left,R=HANG.right,X=(L+W-FRAME.rim.width)/2,e=hangY(N-1)+46,col=type?TYPES[type].color:'#7d7588'
  const sway=(Y,k)=>Math.sin(Y/74+k)*2.4*Math.min(1,Math.max(0,(Y-60)/300))
  const cloth=o=>{c.beginPath();c.moveTo(L+o,-20);for(let Y=0;Y<=e-o*.4;Y+=6)c.lineTo(L+o+sway(Y,0),Y);c.lineTo(X+sway(e,.3),e+30-o*1.5);for(let Y=e-o*.4;Y>=0;Y-=6)c.lineTo(R-o+sway(Y,.6),Y);c.lineTo(R-o,-20);c.closePath()}
  c.save();c.shadowColor='#000b';c.shadowBlur=16;c.shadowOffsetX=-3;c.shadowOffsetY=7;c.fillStyle='#fff6e6';cloth(0);c.fill();c.restore()
  c.save();cloth(5);c.clip()
  if(broken){c.fillStyle=oldC;c.fillRect(L-9,0,R-L+18,H)
   const ty=hangY(Math.max(1,Math.floor(N/2)))-57,tear=[[L-6,ty+6],[L+9,ty+20],[L+19,ty+4],[L+31,ty+26],[L+43,ty+7],[L+54,ty+17],[R+6,ty-6]],line=()=>tear.forEach(q=>c.lineTo(...q))
   c.save();c.beginPath();c.moveTo(L-6,-20);line();c.lineTo(R+6,-20);c.closePath();c.shadowColor='#000c';c.shadowBlur=9;c.shadowOffsetY=5;c.fillStyle=col;c.fill();c.shadowColor='transparent';c.beginPath();line();c.strokeStyle='#fff6e6';c.lineWidth=3;c.lineJoin='round';c.stroke();c.restore()
  }else{
   c.fillStyle=col;c.fillRect(L-9,0,R-L+18,H)}
  const f=c.createLinearGradient(L,0,R,0);[[0,'#0006'],[.12,'#fff2'],[.3,'#0000'],[.48,'#0003'],[.64,'#fff2'],[.82,'#0000'],[1,'#0005']].forEach(q=>f.addColorStop(...q));c.fillStyle=f;c.fillRect(L-9,0,R-L+18,H)
  const t=c.createLinearGradient(0,31,0,66);t.addColorStop(0,'#0008');t.addColorStop(1,'#0000');c.fillStyle=t;c.fillRect(L-9,31,R-L+18,35);c.restore()
  for(let k=0;k<N;k++){
   const n=String(k+1),dark=broken?mixed(col,'#000000',.5):'#05061c',{shine,ink,edge,halo}=MOON[basic?'white':i===0?'silver':broken?'distorted':extra?d.special:'gold']
   c.save();c.translate(X+sway(hangY(k),.3)+1,hangY(k));c.save();c.rotate(-.3);c.scale(1.22,1.22);c.beginPath();c.arc(0,0,25,p*.3,p*1.7);c.arc(8.9,0,21.3,p*1.62,p*.38,true);c.closePath()
   c.lineJoin='round';c.shadowColor='#000a';c.shadowBlur=6;c.shadowOffsetY=3;c.strokeStyle=dark;c.lineWidth=edge?6:3;c.stroke();c.shadowColor='transparent';if(edge){c.strokeStyle=edge;c.lineWidth=2.6;c.stroke()}
   const m=c.createLinearGradient(-20,-22,8,24);shine.forEach((q,n)=>m.addColorStop(n/(shine.length-1),q));c.fillStyle=m;c.fill();c.restore()
   c.font='bold '+(n.length>1?23:27)+'px '+FONT.display;c.textAlign='center';const q=c.measureText(n),y=(q.actualBoundingBoxAscent-q.actualBoundingBoxDescent)/2
   c.lineJoin='round';c.strokeStyle=halo||dark;c.lineWidth=halo?5:3.5;c.strokeText(n,8,y);c.fillStyle=ink;c.fillText(n,8,y);c.restore()
  }
 }

 // Basic, Genesis and Zeitgeist. Framed: art in a square window on the type's color, facts in rows, words in a box.
 // Full art: the same header, rows and box sit straight on the art. Lettering is dark on pale art and ivory on dark art.
 function somniCard(){
  const metal=(stops=RIM.gold.stops)=>{const g=c.createLinearGradient(0,0,W,H);stops.forEach((k,n)=>g.addColorStop(n/(stops.length-1),k));return g} // the same light as the border, so joined pieces read as one
  const EDGE_IN=FRAME.rim.width-2,joins=[] // joins: [top, height] of every bar that runs into the border
  const {left:x,top,right:r,bottom,row:rh,box}=FRAME.window,w=r-x,full=i===0||broken||z&&d.framed===false,NX=240,IV='#fff6e6',INK='#17131c'
  const fd=n=>'bold '+n+'px '+FONT.display,fb=(n,q='bold ')=>q+n+'px '+FONT.body,flat=type?FLAT[type]:'#ddd3c0',deep=type?DEEP[type]:'#3b3340',lab=full?null:mixed(flat,'#ffffff',.3)
  const trigger=z&&/^trigger$/i.test(second)
  const N=frame?0:Math.min(HANG.most,Math.max(0,Math.round(+(d.power||[])[1])||0)),aside=N?78:0 // moons on the Resolve banner, and how far the stats step aside for it
  // Panels below the art: attacks with the dice you throw, a Genesis origin in italics, a Zeitgeist's trigger.
  const D=d.dice||[],gap=10,most=full?460:520
  let L,LH,blocks,textH,hang=0,room=w-44
  const layOut=h=>{hang=h;room=w-44-h;L=full?30:33
  for(;;L--){
   LH=L+8;blocks=[];if(POWER[type]&&!frame&&z)blocks.push({kind:'power',lines:[],h:POWER_H+(full?2:0)})
   const attack=(title,text,n=0)=>{if(title||text){const lines=wrap('',text,L,full?'bold':'normal',room);blocks.push({title,n:Math.min(6,Math.max(0,n|0)),lines,h:(title?99:28)+lines.length*LH})}}
   const strip=(kind,lines)=>blocks.push({kind,lines,h:lines.length*LH+28})
   if(origin){if(effect)strip('story',balance('',effect,L,full?'italic bold':'italic',room));attack(second,more,D[0])}
   else{attack(move,effect,D[0]);if(trigger)strip('trigger',wrap('Trigger',more,L,full?'bold':'normal',room));else attack(second,more,D[1])}
   textH=blocks.reduce((n,q)=>n+q.h,0)+gap*Math.max(0,blocks.length-1)
   if(textH<=most||L<=25)break}
   return full?box-textH:Math.min(bottom+20,box-textH)}
  if(layOut(0)<hangEnd(N))layOut(HANG.room) // words only make room when the banner hangs that low
  const fits=textH<=most,rowTop=full?box-textH:Math.min(bottom+20,box-textH),bot=full?bottom:rowTop-20
  if(!full&&blocks.length){const grow=blocks.filter(q=>q.kind!=='power'),spare=(box-rowTop-textH)/grow.length;grow.forEach(q=>{q.h+=spare;q.pad=spare/2})}
  const print=i===0&&d.flat&&!frame&&(art||d.backdrop)
  const behind=print||i===0&&d.yearBehind // the giant year is in the picture, so it is not repeated under the name
  let head=IV,low=IV,side=IV // name, attacks, stats
  c.save()
  if(full){
   if(print){c.drawImage(poster(type,meta,art,d.float,d.zoom),0,0);head=low=side=INK;if(d.holo)foil(c,0,0,W,H)}
   else if(show){if((d.zoom||1)<1)c.drawImage(art,0,0,W,H);paint()
    const light=(X,Y,A,B,busy=46)=>{const px=c.getImageData(X,Y,A,B).data;let n=0,t=0,u=0;for(let k=0;k<px.length;k+=164){const v=.2126*px[k]+.7152*px[k+1]+.0722*px[k+2];t+=v;u+=v*v;n++}t/=n;return Math.sqrt(u/n-t*t)>busy?0:t} // busy art counts as dark, so it gets ivory letters
    if(light(210,60,500,130)>158)head=INK
    if(light(664,56,262,130,30)>158)side=INK
    if(light(80,rowTop-50,840,box-rowTop+50)>138||d.yearBehind&&light(80,rowTop-50,840,box-rowTop+50,999)>172)low=INK
    if(d.holo)foil(c,0,0,W,H)}
  }else{
   rect(0,0,W,H,type?BODY[type]:'#57505f');c.save();c.globalAlpha=.6;c.drawImage(wash(),0,0);c.restore()
   ;((x,w,top,bot)=>{ // a Zeitgeist's art runs from border to border; a Basic's sits in a picture frame. The rest of the card is one color, top to bottom
   if(z){c.fillStyle='#00000070';c.fillRect(x-7,top-7,w+14,bot-top+7)}else{ // a Basic's picture frame: molding in a deep shade of the type color with a dark line on both sides, lifted off the card
    const e=FRAME.picture.edge,dark=type?mixed(DEEP[type],'#000000',.3):'#241f2b',ring=(o,k)=>{c.fillStyle=k;c.fillRect(x-o,top-o,w+2*o,bot-top+2*o)}
    c.save();c.shadowColor='#000a';c.shadowBlur=20;c.shadowOffsetY=8;ring(e+3,dark);c.restore();ring(e,type?mixed(DEEP[type],BODY[type],.45):'#4a4352')
    c.fillStyle='#ffffff26';c.beginPath();c.moveTo(x-e,bot+e);c.lineTo(x-e,top-e);c.lineTo(x+w+e,top-e);c.lineTo(x+w,top);c.lineTo(x,top);c.lineTo(x,bot);c.closePath();c.fill() // lit sides
    c.fillStyle='#00000024';c.beginPath();c.moveTo(x-e,bot+e);c.lineTo(x+w+e,bot+e);c.lineTo(x+w+e,top-e);c.lineTo(x+w,top);c.lineTo(x+w,bot);c.lineTo(x,bot);c.closePath();c.fill() // shaded sides, so it reads as a beveled edge
    ring(4,dark)}
   c.save();c.beginPath();c.rect(x,top,w,bot-top);c.clip();const h=bot-top
   const fill=(a,zoom=1,X=.5,Y=.5,contain)=>{const k=Math[contain?'min':'max'](w/a.width,h/a.height)*zoom,aw=a.width*k,ah=a.height*k,run=n=>contain?Math.max(800,Math.abs(n)):Math.abs(n);c.drawImage(a,x+(w-aw)/2+(.5-X)*run(aw-w),top+(h-ah)/2+(.5-Y)*run(ah-h),aw,ah)}
   if(!show&&!(basic&&d.flat&&!frame))c.clearRect(x,top,w,h) // a frame or overlay export keeps the window open
   else{
    rect(x,top,w,h,flat)
    if(basic&&d.flat&&d.scene)fill(d.scene)
    else if(type&&(basic&&d.flat||d.mode==='contain')){c.fillStyle=c.strokeStyle=shade(flat,deep);PATTERN[type](c)}
    if(show&&basic&&d.flat){const [sx,sy,sw,sh]=bounds(art),k=Math.min((w-60)/sw,(h-30)/sh)*(d.zoom||1),fw=sw*k,fh=sh*k // a cut-out character
     c.shadowColor='#0007';c.shadowBlur=18;c.shadowOffsetY=8;c.drawImage(art,sx,sy,sw,sh,500-fw/2+(.5-(d.x??.5))*800,top+h/2-fh/2+(.5-(d.y??.5))*800,fw,fh);c.shadowColor='transparent'}
    else if(show)fill(art,d.zoom,d.x,d.y,d.mode==='contain')
    if(d.holo)foil(c,x,top,w,h)
    else if(z&&show){const t=document.createElement('canvas');t.width=W;t.height=H;const u=t.getContext('2d');u.drawImage(c.canvas,0,0);foil(u,x,top,w,h);c.save();c.globalAlpha=.6;c.drawImage(t,x,top,w,h,x,top,w,h);c.restore()}} // a Zeitgeist's art always has a light holo; the foil printing is stronger
   c.restore()
   })(...z?[FRAME.rim.width-3,W-2*FRAME.rim.width+6,top,bot]:[FRAME.picture.left,FRAME.picture.right-FRAME.picture.left,FRAME.picture.top,bot-FRAME.picture.edge])
   const rail=(Y,h2)=>{c.save();c.shadowColor='#0008';c.shadowBlur=8;c.shadowOffsetY=3;c.fillStyle=metal(rim.stops);c.fillRect(EDGE_IN,Y,W-2*EDGE_IN,h2);c.restore();if(z){c.fillStyle=rim.line;c.fillRect(EDGE_IN,Y,W-2*EDGE_IN,2.5);c.fillRect(EDGE_IN,Y+h2-2.5,W-2*EDGE_IN,2.5)}joins.push([Y+(z?2.5:.5),h2-(z?5:1)])}
   if(z)rail(top-7,13)
  }
  c.restore()
  // On full art each letter carries a thin edge of the opposite tone.
  const put=(t,X,Y,f,al,k,alpha=1)=>{c.font=f;c.textAlign=al
   if(full){c.save();c.lineJoin='round';const g=k===INK?'#ffffff':'#0b0812';c.shadowColor=g;c.shadowBlur=k===INK?8:5;c.strokeStyle=g+(k===INK?'70':'ee');c.lineWidth=k===INK?3.5:6;c.strokeText(t,X,Y);if(k!==INK)c.strokeText(t,X,Y);c.restore()}
   c.save();c.globalAlpha=full?1:alpha;c.fillStyle=k;c.fillText(t,X,Y);c.restore()}
  const gold=(t,X,Y,f)=>{c.save();c.font=f;c.textAlign='left';c.lineJoin='round';c.strokeStyle='#2a1705';c.lineWidth=7;c.shadowColor='#0009';c.shadowBlur=6;c.strokeText(t,X,Y);c.shadowColor='transparent';c.fillStyle='#ffce5c';c.fillText(t,X,Y);c.restore()}
  // suit banner: loose cloth hanging from the border, with the suit, the era and, once it is set, the realm
  {const col=type?TYPES[type].color:'#7d7588',L=80,R=202,marks=[ERA[d.era]&&'era',REALM[d.realm]&&'realm'].filter(Boolean),e=170+marks.length*78+(broken?12:0)
   // cloth: sides drift a little, the hem ripples
   const sway=(y,k)=>Math.sin(y/52+k)*2.6*Math.max(0,(y-60)/200),hem=x=>{const t=(x-L)/(R-L);return e+12+Math.sin(t*6.6+.5)*8}
   const cloth=o=>{c.beginPath();c.moveTo(L+o,-20);for(let y=0;y<=hem(L)-o;y+=6)c.lineTo(L+o+sway(y,0),y);for(let x=L+o;x<=R-o;x+=3)c.lineTo(x+sway(hem(x),0)*(1-(x-L)/(R-L))+sway(hem(x),.7)*((x-L)/(R-L)),hem(x)-o);for(let y=hem(R)-o;y>=0;y-=6)c.lineTo(R-o+sway(y,.7),y);c.lineTo(R-o,-20);c.closePath()}
   c.save();c.shadowColor='#000b';c.shadowBlur=16;c.shadowOffsetX=3;c.shadowOffsetY=7;c.fillStyle='#fff6e6';cloth(0);c.fill();c.shadowColor='transparent'
   c.fillStyle=broken?oldC:col;cloth(5.5);c.fill()
   if(broken){c.save();cloth(5.5);c.clip();const tear=[[L-4,150],[L+14,164],[L+26,155],[L+41,176],[L+58,160],[L+70,170],[L+88,148],[L+103,161],[R+4,142]],line=()=>tear.forEach(q=>c.lineTo(...q))
    c.beginPath();c.moveTo(L-10,-20);line();c.lineTo(R+10,-20);c.closePath();c.shadowColor='#000c';c.shadowBlur=9;c.shadowOffsetX=0;c.shadowOffsetY=5;c.fillStyle=col;c.fill();c.shadowColor='transparent';c.beginPath();line();c.strokeStyle='#fff6e6';c.lineWidth=3;c.lineJoin='round';c.stroke();c.restore()}
   cloth(0);c.clip()
   // folds, deeper toward the hem
   const f=document.createElement('canvas');f.width=W;f.height=420;const u=f.getContext('2d'),g=u.createLinearGradient(L,0,R,0);[[0,'#0005'],[.1,'#fff3'],[.24,'#0000'],[.38,'#0004'],[.52,'#fff3'],[.66,'#0000'],[.8,'#0005'],[.92,'#fff2'],[1,'#0004']].forEach(q=>g.addColorStop(...q));u.fillStyle=g;u.fillRect(0,0,W,420)
   u.globalCompositeOperation='destination-in';const m=u.createLinearGradient(0,30,0,e+20);m.addColorStop(0,'#0003');m.addColorStop(.6,'#0006');m.addColorStop(1,'#000');u.fillStyle=m;u.fillRect(0,0,W,420);c.drawImage(f,0,0)
   const t=c.createLinearGradient(0,31,0,66);t.addColorStop(0,'#0007');t.addColorStop(1,'#0000');c.fillStyle=t;c.fillRect(L-10,31,R-L+20,35)
   c.restore();icon(c,type,141,broken?92:100,broken?.88:.94)
   marks.forEach((m,k)=>{const Y=200+k*78+(broken?10:0);if(!broken||k){c.fillStyle='#fff6e690';c.fillRect(L+20,Y-42,R-L-40,2)}
    c.save();c.translate(141,Y);c.scale(.76,.76);if(m==='era'){c.translate(-121,-50);eraTag(121,0)}else{c.translate(-121,-46);realmTag(121,0,false)}c.restore()})}
  // Symbol: a die
  const die=(X,Y,z,n,tilt)=>{c.save();c.translate(X,Y);c.rotate(tilt);c.shadowColor='#000a';c.shadowBlur=7;c.shadowOffsetY=4;const g=c.createLinearGradient(-z/2,-z/2,z/2,z/2);g.addColorStop(0,'#fffdf5');g.addColorStop(1,'#dccdb0');c.fillStyle=g;c.beginPath();c.roundRect(-z/2,-z/2,z,z,z*.22);c.fill();c.shadowColor='transparent';c.strokeStyle='#00000055';c.lineWidth=1.5;c.stroke()
    c.fillStyle=type?DEEP[type]:'#222';const o=z*.25,P={1:[[0,0]],2:[[-1,-1],[1,1]],3:[[-1,-1],[0,0],[1,1]],4:[[-1,-1],[1,-1],[-1,1],[1,1]],5:[[-1,-1],[1,-1],[0,0],[-1,1],[1,1]],6:[[-1,-1],[1,-1],[-1,0],[1,0],[-1,1],[1,1]]}[n];for(const [u,v] of P){c.beginPath();c.arc(u*o,v*o,z*.095,0,7);c.fill()}c.restore()}
  const sword=(X,Y,k,f,e)=>{c.save();c.translate(X,Y);c.rotate(p/4);c.scale(k,k);const q=new Path2D('M0-26 5-19 5 8-5 8-5-19Z M-13 9H13V14H-13Z M-3 14H3V24H-3Z');if(e){c.lineJoin='round';c.strokeStyle=e;c.lineWidth=7/k;c.stroke(q)}c.fillStyle=f;c.fill(q);c.beginPath();c.arc(0,26,4.5,0,7);c.fill();c.restore()}
  const shield=(X,Y,k,f,e)=>{c.save();c.translate(X,Y);c.scale(k,k);const q=new Path2D('M0-24Q10-17 20-18 22 12 0 25-22 12-20-18-10-17 0-24Z');if(e){c.lineJoin='round';c.strokeStyle=e;c.lineWidth=7/k;c.stroke(q)}c.fillStyle=f;c.fill(q);c.restore()}
  // Dice and minimum Aura at the top right, beside the Resolve banner. d.power is [dice, Resolve]. Dread gains dice as a battle goes on, so its number carries a plus. STATS picks the design: numbers (straight on the card) or corner (a fold of the border).
  // One loose brush stroke of night sky behind the dice count. Bristles of different lengths are joined into one shape, then the sky is painted inside it.
  // A stroke of suit-colored paint behind a type power's name. R is half its height.
  function suitStroke(a,b,Y,R,k){
   let s=61;const rnd=()=>(s=s*16807%2147483647)/2147483647,bow=X=>Y+1.5-((X-a)/(b-a))*3,path=new Path2D()
   const hair=(v,x0,x1,t)=>{const up=[],low=[];for(let n=0;n<=14;n++){const u=n/14,X=x0+(x1-x0)*u,w=Math.min(1,u*7+.15,(1-u)*9+.12),q=bow(X)+v*R*(.9+.1*Math.sin(u*p))+Math.sin(X/33+v*6)*.9;up.push([X,q-t*w]);low.unshift([X,q+t*w])}
    const o=new Path2D();up.concat(low).forEach((q,n)=>n?o.lineTo(...q):o.moveTo(...q));o.closePath();path.addPath(o)}
   for(let n=0;n<36;n++){const v=-1+2*n/35,e=Math.abs(v)**2.4;hair(v,a+rnd()*9+e*9,b-rnd()*20-e*14,1.3+rnd()*1.1)}
   for(let n=0;n<7;n++){const v=(rnd()*2-1)*1.1;hair(v,a-9*rnd(),a+40+rnd()*60,.8);hair(v*.85,b-60-50*rnd(),b+9*rnd(),.8)}
   c.save();c.shadowColor='#000000b0';c.shadowBlur=6;c.shadowOffsetY=3;c.fillStyle=k;c.fill(path);c.restore()
   c.save();c.clip(path);const g=c.createLinearGradient(0,Y-R,0,Y+R);g.addColorStop(0,mixed(k,'#ffffff',.14));g.addColorStop(.45,k);g.addColorStop(1,mixed(k,'#000000',.24));c.fillStyle=g;c.fillRect(a-30,Y-R-12,b-a+70,2*R+24)
   for(let n=0;n<30;n++){const v=rnd()*2-1,x0=a+rnd()*(b-a)*.6,x1=x0+70+rnd()*150;c.beginPath();for(let X=x0;X<x1;X+=10)c.lineTo(X,bow(X)+v*R*.95);c.strokeStyle=n%2?'#000000':'#ffffff';c.globalAlpha=n%2?.17:.15;c.lineWidth=.9+rnd()*1.5;c.stroke()} // bristle marks in the wet paint
   c.restore()
  }
  function nightStroke(a,b,Y){
   let s=29;const rnd=()=>(s=s*16807%2147483647)/2147483647,mid=(a+b)/2,bow=X=>Y+6-((X-a)/(b-a))*13-Math.sin((X-a)/(b-a)*p)*5
   const path=new Path2D(),hair=(v,x0,x1,t)=>{const up=[],low=[];for(let n=0;n<=14;n++){const u=n/14,X=x0+(x1-x0)*u,k=Math.min(1,u*5+.12,(1-u)*6+.1),q=bow(X)+v*51*(.86+.14*Math.sin(u*p))+Math.sin(X/31+v*7)*1.3;up.push([X,q-t*k]);low.unshift([X,q+t*k])}
    const o=new Path2D();up.concat(low).forEach((q,n)=>n?o.lineTo(...q):o.moveTo(...q));o.closePath();path.addPath(o)}
   for(let k=0;k<46;k++){const v=-1+2*k/45,e=Math.abs(v)**2.2;hair(v,a+rnd()*30+e*34,b-rnd()*26-e*22,1.5+rnd()*1.5)}
   for(let k=0;k<9;k++){const v=(rnd()*2-1)*1.12;hair(v,a-20*rnd(),a+50+rnd()*70,.9);hair(v*.9,b-70*rnd()-30,b+22*rnd(),.9)} // stray bristles
   c.save();c.clip(path)
   const g=c.createLinearGradient(a,Y-50,b,Y+50);[[0,'#0a0c2a'],[.35,'#151449'],[.65,'#1b1147'],[1,'#070a24']].forEach(q=>g.addColorStop(...q));c.fillStyle=g;c.fillRect(a-40,Y-80,b-a+80,160)
   for(const [X,y,R,k] of [[a+46,Y+24,70,'#3f6fe0'],[mid+4,Y-26,80,'#8a3fd0'],[b-38,Y+22,66,'#c9479e'],[mid-34,Y+6,46,'#35b6d6']]){const q=c.createRadialGradient(X,y,0,X,y,R);q.addColorStop(0,k+'a8');q.addColorStop(.5,k+'40');q.addColorStop(1,k+'00');c.fillStyle=q;c.fillRect(a-40,Y-80,b-a+80,160)}
   for(let k=0;k<26;k++){const v=rnd()*2-1,x0=a+rnd()*(b-a)*.5;c.beginPath();for(let X=x0;X<x0+60+rnd()*90;X+=10)c.lineTo(X,bow(X)+v*48);c.strokeStyle=k%3?'#05061c':'#b9c4ff';c.globalAlpha=k%3?.35:.16;c.lineWidth=1+rnd()*1.6;c.stroke()} // bristle marks in the wet paint
   c.fillStyle='#fff';for(let k=0;k<70;k++){c.globalAlpha=.35+rnd()*.65;c.beginPath();c.arc(a+rnd()*(b-a),Y-52+rnd()*104,.6+rnd()**3*2.1,0,7);c.fill()}
   c.globalAlpha=1;for(const [X,y,z] of [[a+28,Y-24,9],[b-30,Y+32,8],[mid-4,Y+37,6]])star(X,y,z,'#fff8df')
   c.restore()
  }
  function stats(power,head){
   const fight=power[0]&&power[1]
   const wide=(t,n)=>{c.font=fd(n);return c.measureText(t).width}
   if(STATS==='numbers'){
    const was=head,e=full?head===INK?'#ffffff90':'#0b0812':null
    if(fight){let X=922-aside;const plus=type==='Dread'&&z&&!broken;nightStroke(X-wide(power[0],82)-(plus?wide('+',62)+1:0)-102,aside?HANG.left+14:X+30,104);head=IV;if(type==='Dread'&&z&&!broken){put('+',X,128,fd(62),'right',head);X-=wide('+',62)+1}put(power[0],X,132,fd(82),'right',head);X-=wide(power[0],82)+36;die(X,105,45,5,-.14)}
    if(stake){head=was;const y=fight?184:124,n=fight?34:64,a=wide(stake,n);gold(stake,921-aside-a,y,fd(n));put('MIN AURA',909-aside-a,y-1,fd(20),'right',head)}
    return}
   const g=c.createLinearGradient(0,0,W,H);rim.stops.forEach((k,n)=>g.addColorStop(n/(rim.stops.length-1),k))
   const t=FRAME.rim.width,x0=636,b=164,edge=()=>{c.moveTo(x0-34,t);c.arcTo(x0,t,x0+34,b,14);c.arcTo(x0+38,b,x0+90,b,16);c.lineTo(W-t-16,b);c.arcTo(W-t,b,W-t,b+16,14);c.lineTo(W-t,b+18)}
   c.save();c.beginPath();c.roundRect(4,4,W-8,H-8,FRAME.rim.corner-3);c.clip();c.beginPath();edge();c.lineTo(W,b+18);c.lineTo(W,0);c.lineTo(x0-34,0);c.closePath();c.clip();c.fillStyle=g;c.fillRect(500,0,500,220);if(i===0)c.drawImage(holoSilver(),0,0);c.restore()
   c.beginPath();edge();c.strokeStyle=rim.line;c.lineWidth=3;c.stroke()
   const k=basic?deep:z?'#2a1705':'#1b2026',Y=82,mid=(t,X,n,most)=>{while(n>14&&wide(t,n)>most)n--;c.font=fd(n);const m=c.measureText(t);c.textAlign='center';c.fillStyle=k;c.fillText(t,X,Y+(m.actualBoundingBoxAscent-m.actualBoundingBoxDescent)/2)}
   if(fight){sword(706,Y,.92,k);mid(power[0],757,64,56);shield(832,Y,.95,k);mid(power[1],885,64,60)}
   if(stake){c.fillStyle=k+'55';c.fillRect(690,116,230,2);c.fillStyle=k;const a=wide(stake,29);c.textAlign='left';c.fillText(stake,872-a/2+2,148);c.font=fd(19);c.letterSpacing='1.5px';c.textAlign='center';c.fillText('MIN AURA',806-a/2-4,146);c.letterSpacing='0px'}
  }
  if(!frame){
   const power=(d.power||[]).map(x=>String(x??'').trim()),fight=power[0]&&power[1],room2=fight?420:stake?490:676,nameRoom=room2-(z?92:0);let n=78;do c.font=fd(n--);while(n>30&&c.measureText(name).width>nameRoom);n++
   put(name,NX,128,fd(n),'left',head);c.font=fd(n);if(z&&name){const X=NX+c.measureText(name).width+16;if(!broken)gold('Z',X,129,'italic bold 84px '+FONT.display)
    else fracture(98,-.28,3.5,(q,part)=>{q.font='italic bold 84px '+FONT.display;q.textAlign='left';q.lineJoin='round';q.strokeStyle='#0c0b10';q.lineWidth=10;q.strokeText('D',X,129);q.fillStyle=part?newL:oldL;q.fillText('D',X,129)},X+32)}
   if(broken&&meta){ // the year it broke, split between the old color and the new, and what it used to be
    const F='bold 56px '+FONT.display;c.font=F;const w=c.measureText(meta).width
    fracture(174,-.09,1.4,(q,part)=>{q.font=F;q.textAlign='left';q.lineJoin='round';q.strokeStyle='#0c0b10';q.lineWidth=9;q.strokeText(meta,NX+2,192);q.fillStyle=part?newL:oldL;q.fillText(meta,NX+2,192)},NX+w/2,2.2,18)
    put('Once '+was0,NX+w+20,186,fb(29,'italic bold '),'left',oldL)}
   const epithet=[nature,d.sub||(i&&!broken?meta:''),d.through&&'through '+d.through].filter(Boolean).join('  ·  ')
   if(i===0&&meta&&!behind){let k=1,P=yearParts(50,44,27);for(;k>.5;k-=.03)if(P.reduce((m,[t,v])=>(c.font=fd(v*k),m+c.measureText(t).width+11),0)<=room2)break
    let X=NX+2;for(const [t,v] of P){gold(t,X,186,fd(v*k));c.font=fd(v*k);X+=c.measureText(t).width+11}}
   else if(epithet&&(!full||behind||z&&!broken)){let n=31;while(n>20&&(c.font=fb(n,full?'italic bold ':'italic '),c.measureText(epithet).width>room2))n--;put(epithet,NX+2,180,fb(n,full?'italic bold ':'italic '),'left',head)}
   if(STATS==='numbers')stats(power,side)
   if(full&&!frame){const up=rowTop-90,pal=low===INK,k=!pal?mixed(DEEP[type]||'#111111','#000000',.72):d.yearBehind?'#e4dac9':type?mixed(mixed(TYPES[type].color,'#b9b4b8',.62),'#ffffff',.35):'#f1e8da',g=c.createLinearGradient(0,up,0,H)
    for(const [u,o] of pal?[[0,'00'],[.24,'98'],[.6,'c4'],[1,'dc']]:[[0,'00'],[.24,'86'],[.6,'b0'],[1,'d0']])g.addColorStop(u,k+o);c.fillStyle=g;c.fillRect(0,up,W,H-up)} // full art melts softly behind the words
   if(full&&epithet&&!behind&&(!z||broken))put(epithet,x,rowTop-16,fb(31,'italic bold '),'left',low) // on full art it sits lower, clear of the character's face
   let y=rowTop
   blocks.forEach((q,j)=>{
    if(q.kind==='power'){
     const [name,rule]=POWER[type],own=TYPES[type].color,small=n=>'italic bold '+(n-3)+'px '+FONT.body,wide=(t,f)=>{c.font=f;return c.measureText(t).width},tip=24,L=full?x-4:x-7
     let n=36;while(n>21&&L+wide(name,fd(n))+134+wide(rule,small(n))>r-6-hang)n--
     const F=72+wide(name,fd(n))+tip,T=full?y:y-13,B=full?y+50:y+q.h-3,m=(T+B)/2,base=m+n*.34,words=(t,X,f,k)=>{c.save();c.font=f;c.textAlign='left';c.fillStyle=k;c.fillText(t,X,base);c.restore()}
     if(full){ // the name on a stroke of suit-colored paint, the rule loose beside it
      suitStroke(L-4,L+F-2,m,(B-T)/2+3,own)
      put(rule,L+F+12,base,small(n),'left',low)
     }else{ // a gold bar from border to border, lettered like the edition tag
      const T2=T-6;c.save();c.shadowColor='#0008';c.shadowBlur=8;c.shadowOffsetY=3;c.fillStyle=metal();c.fillRect(EDGE_IN,T2,W-2*EDGE_IN,B-T2);c.restore();c.fillStyle=RIM.gold.line;c.fillRect(EDGE_IN,T2,W-2*EDGE_IN,2.5);c.fillRect(EDGE_IN,B-2.5,W-2*EDGE_IN,2.5);joins.push([T2+2.5,B-T2-5])
      suitStroke(L-4,L+F-2,(T2+B)/2,(B-T2)/2-5,own);words(rule,L+F+13,small(n),'#2a1705')
     }
     icon(c,type,L+34,m,.38);words(name,L+59,fd(n),'#fff6e6')
     y+=q.h+gap;return}
    const what=q.kind||!q.title?'':MOVE.attack.includes(q.title)?'attack':MOVE.block.includes(q.title)?'block':''
    const y0=y;y+=q.pad||0;let ty=y+44
    if(!q.kind&&q.title){ // the move's name in gold for an attack or silver for a block, beside a sword or shield inside one loop of a paintbrush in the same metal
     const A=what==='attack',hh=62,X=x+14,Y=y+12,m=Y+hh/2,ic=what?97:4,wide=()=>{c.font=fd(n);return c.measureText(q.title).width};let n=44;while(n>26&&wide()+ic+10>w-40-q.n*56-(y<hangEnd(N||0)+20?hang:0))n--
     const W2=ic+wide()+30,ramp=(x0,y0,x1,y1,L)=>{const g=c.createLinearGradient(x0,y0,x1,y1);L.forEach(([u,k])=>g.addColorStop(u,k));return g}
     if(what){const K=2,D=130,o=D/2,cy=m-3,pot=document.createElement('canvas');pot.width=pot.height=D*K;const q3=pot.getContext('2d');q3.scale(K,K);q3.translate(o,o);q3.rotate(-.5+(j%2)*.35);q3.lineCap='round'
      let sd=j*97+q.title.length*31+7;const R=()=>(sd=sd*16807%2147483647)/2147483647,ph=sd%7,edge=t=>1+.035*Math.sin(t*3+ph)+.025*Math.sin(t*7+ph*2)+.012*Math.sin(t*17+ph)
      const loop=(r0,t0,t1,wd,al)=>{q3.globalAlpha=al;q3.lineWidth=wd;q3.beginPath();for(let t=t0;t<=t1;t+=.05){const k=r0*edge(t);q3.lineTo(k*Math.cos(t),k*Math.sin(t))}q3.stroke()}
      for(let n=0;n<11;n++)loop(33+n*.95,-2.6+n*.03+R()*.12,3+R()*.55-Math.abs(n-5)*.04,1.5,1) // one loop of the brush, left a little open
      q3.globalAlpha=1;q3.setTransform(K,0,0,K,0,0);q3.globalCompositeOperation='source-in';const ng=q3.createLinearGradient(14,10,D-14,D-10);(A?[[0,'#c4851b'],[.3,'#f3cf69'],[.52,'#d1962a'],[.75,'#f5d988'],[1,'#c98e22']]:[[0,'#8d9db0'],[.3,'#e6ecf2'],[.52,'#a8b5c6'],[.75,'#f0f4f8'],[1,'#9fadbf']]).forEach(([u,k])=>ng.addColorStop(u,k));q3.fillStyle=ng;q3.fillRect(0,0,D,D)
      q3.globalCompositeOperation='source-atop';q3.translate(o,o);for(let n=0;n<16;n++){const t0=R()*6.3;q3.strokeStyle=n%2?(A?'#fff0bd':'#ffffff'):(A?'#8a5610':'#64748a');loop(8+n*2.3,t0,t0+1+R()*2,1.4+R()*1.6,.16+R()*.2)} // bristle marks
      const g=c.createRadialGradient(X+38,cy,0,X+38,cy,38);g.addColorStop(0,'#0b0818a0');g.addColorStop(.8,'#0b081880');g.addColorStop(1,'#0b081800');c.fillStyle=g;c.fillRect(X-4,cy-42,84,84) // dark center
      c.save();c.shadowColor='#0007';c.shadowBlur=6;c.shadowOffsetY=2;c.drawImage(pot,X+38-o*.93,cy-o*.93,D*.93,D*.93);c.restore()}
     if(what){c.save();c.translate(X+38,m-3);c.scale(.88,.88);c.lineJoin=c.lineCap='round';const path=new Path2D(A?'M-5.5 8V-19L0-27 5.5-19V8Z M-14 8H14V13.5H-14Z M-3 13.5H3V23H-3Z M-5 22H5V27H-5Z':'M0-25C6-20 13-18.5 20-18.5 21.5 5 14 19 0 26-14 19-21.5 5-20-18.5-13-18.5-6-20 0-25Z')
      if(A){c.rotate(p/4);c.scale(.98,.98)}
      c.strokeStyle=A?'#2e1802':'#111c30';c.lineWidth=7;c.fillStyle=ramp(-14,-24,14,24,A?[[0,'#fffbe0'],[.45,'#ffd45e'],[1,'#ee9f1f']]:[[0,'#ffffff'],[.5,'#dfe9f4'],[1,'#9db4cf']]);c.stroke(path);c.fill(path)
      c.lineWidth=2.2;c.strokeStyle=A?'#a8650a':'#5f7a9a';c.beginPath();if(A){c.moveTo(0,-19);c.lineTo(0,6)}else{c.moveTo(0,-17);c.lineTo(0,17);c.moveTo(-13,-3);c.lineTo(13,-3)}c.stroke();c.restore()}
     const by=m+n*.32;c.save();c.font=fd(n);c.textAlign='left';c.lineJoin='round';{const k=A?'#2e1802':what?'#111c30':'#0b0818';c.shadowColor=k;c.shadowBlur=6;c.strokeStyle=k;c.lineWidth=6;c.strokeText(q.title,X+ic,by);c.strokeText(q.title,X+ic,by);c.shadowColor='transparent'}
     c.fillStyle=c.strokeStyle=what?ramp(0,by-n*.72,0,by+n*.12,A?[[0,'#fff8dc'],[.45,'#ffe07a'],[1,'#f7b844']]:[[0,'#ffffff'],[.5,'#eef3f9'],[1,'#c3d1e2']]):'#fff6e6';c.lineWidth=1.8;c.strokeText(q.title,X+ic,by);c.fillText(q.title,X+ic,by);c.restore()
     const z=46;for(let k=0;k<q.n;k++)die(r-14-z/2-(q.n-1-k)*56,y+37,z,[5,3,6,2,4,1][(k+j*2)%6],[-.13,.1,-.06,.16,-.1,.07][(k+j)%6]);ty=y+122}
    for(const line of q.lines){let X=q.kind==='story'?500-hang/2-(line.reduce((n,k)=>n+k[1],0)+(line.length-1)*L*.26)/2:x+14;for(const [word,len,f] of line){put(word,X,ty-3,f,'left',full?low:f.startsWith('bold')?lab:IV,q.kind?1:.92);X+=len+L*.26}ty+=LH}
    y=y0+q.h+gap})
  }
  if(N)resolveBanner(N)
  smallPrint((t,X,Y,f,al)=>put(t,X,Y,f,al,full?low:IV,.9))
  border();if(joins.length){c.save();c.fillStyle=metal(rim.stops);for(const [Y,h2] of joins)for(const X of [FRAME.rim.width-5,W-FRAME.rim.width-7])if(X<500||Y>hangEnd(N)-20)c.fillRect(X,Y,12,h2);c.restore()}
  editionTag();if(STATS==='corner'&&!frame)stats((d.power||[]).map(x=>String(x??'').trim()))
  return fits
 }
 if(somni||broken||z&&d.special==='distorted')return somniCard()
 if(i<3){ // Novelty and Mythic still use the earlier plate layout
  const B=FRAME.plate,strong=type?TYPES[type].color:'#651137',deep=type?DEEP[type]:'#651137'
  const head=accent,body=ink,soft=ink
  // Text shrinks a little to fit. Only very long text rises above its usual line.
  const titled=!broken&&!origin&&meta&&meta.trim()!==move.trim(),start=titled?B.text:B.origin+(origin?0:8); // a title that only repeats the ability name is left out
  let s=38,rows,need
  for(;;s--){
   rows=[[move,effect,origin?'italic':'normal'],[second,more,'normal']].filter(g=>g[0]||g[1]).map(g=>balance(g[0],g[1],s,g[2],T.width-30))
   need=start+(rows.flat().length-1)*(s+9)+(rows.length-1)*14-B.end
   if(need<=0||s<=31)break
  }
  const lift=Math.min(T.maxGrow,Math.max(broken?-70:0,need)) // a Distorted card's short text sits lower
  {
   if(show){rect(0,0,W,H,paper);paint()}
   if(!tall){rect(0,0,W,146,paper);fade(146,96,'ff','00');fade(850-lift,120,'00','ff');rect(0,969-lift,W,H,paper)
    c.save();c.beginPath();c.rect(0,0,W,145);c.rect(0,969-lift,W,H);c.clip();c.drawImage(grain(true),0,0);c.restore();if(extra)dust()}
  }
  // Aura
  if(stake){txt(stake,869,110,66,128,head,'center');caps('Min Aura',869,150,24,151,head,'center')}
  // name plate: a bar in the type color that comes out from behind the type tab and fades into the art after the name
  if(name||frame){
   const y=B.name;c.font='bold '+B.size+'px '+FONT.display
   // Zeitgeist names end in Z, Mythic in ZM, Novelty in ZN
   const mark=z&&name?(broken?'D':'Z'+(extra?{mythic:'M',novelty:'N'}[d.special]:'')):'',markFont='italic bold 96px '+FONT.display
   c.font=markFont;const markWide=mark?c.measureText(mark).width+22:0,room=B.room-markWide;c.font='bold '+B.size+'px '+FONT.display
   const named=Math.min(room,c.measureText(name).width),wide=named+markWide,r=B.left+Math.max(150,wide)+52,a=y-68,b=y+23
   const label=nature.toUpperCase().split('').join('\u200a'),keep=edged;edged=false
   const tint=nature==='Wonder'?deep:strong,x0=121,x1=Math.min(W,r+190),solid=(r-44-x0)/(x1-x0),fadeOut=c.createLinearGradient(x0,0,x1,0)
   for(const [at,alpha] of [[0,'ff'],[solid,'ff'],[(1+solid)/2,'77'],[1,'00']])fadeOut.addColorStop(at,tint+alpha)
   rect(x0,a,x1-x0,b-a,fadeOut)
   c.save();c.shadowColor='#0007';c.shadowOffsetY=3
   c.font='bold 27px '+FONT.display;const g=c.measureText(label).width,u=B.type,e=B.left+14
   c.shadowBlur=5;c.fillStyle='#fff3dc';c.beginPath();c.moveTo(e+1,u-29);c.lineTo(e+g+37,u-30);c.lineTo(e+g+34,u+11);c.lineTo(e-1,u+12);c.closePath();c.fill();c.restore()
   txt(name,B.left+20,y,B.size,room,broken?BONE:GOLD)
   const chip=(x,w,fill)=>{c.save();c.shadowColor='#0007';c.shadowOffsetY=3;c.shadowBlur=5;c.fillStyle=fill;c.beginPath();c.moveTo(x+1,B.type-30);c.lineTo(x+w,B.type-30);c.lineTo(x+w-3,B.type+11);c.lineTo(x-1,B.type+12);c.closePath();c.fill();c.restore()}
   c.font='bold 27px '+FONT.display;const cx0=B.left+14+c.measureText(label).width+46
   if(broken&&!frame){const ol=was0.toUpperCase().split('').join('\u200a'),ow=c.measureText(ol).width;chip(cx0,ow+36,'#1a181f');txt(ol,cx0+18,B.type,27,500,oldL);c.strokeStyle=BONE;c.lineWidth=4;c.beginPath();c.moveTo(cx0+8,B.type-6);c.lineTo(cx0+ow+28,B.type-13);c.stroke()}
   if(d.through&&i!==0&&!frame){ // this identity ended in a Distortion
    const tl='THROUGH '+d.through,tw=c.measureText(tl).width;chip(cx0,tw+36,'#1a181f');txt(tl,cx0+18,B.type,27,500,'#fff3dc')}
   if(mark){
    const x=B.left+20+named+16,g=c.createLinearGradient(0,y-68,0,y+4);[[0,'#ffffff'],[.42,'#ffe9a8'],[.5,'#e09a2c'],[.62,'#ffd35e'],[1,'#fff6d8']].forEach(q=>g.addColorStop(...q))
    if(broken)fracture(y-31,-.28,4,(q,part)=>{q.font=markFont;q.textAlign='left';q.lineJoin='round';q.strokeStyle='#0c0b10';q.lineWidth=11;q.strokeText(mark,x,y+2);q.fillStyle=part?newL:oldL;q.fillText(mark,x,y+2)},x+30)
    else{c.save();c.font=markFont;c.textAlign='left';c.lineJoin='round';c.strokeStyle='#2a1705';c.lineWidth=9;c.shadowColor='#0009';c.shadowBlur=8;c.shadowOffsetY=3;c.strokeText(mark,x,y+2);c.shadowColor='transparent';c.fillStyle=g;c.fillText(mark,x,y+2);c.restore()}
   }
   if(!frame)txt(label,e+18,u,27,500,deep);edged=keep
  }
  // corner: type symbol, era and realm, in front of the name plate
  c.save();if(name||frame){c.shadowColor='#0008';c.shadowBlur=12}c.fillStyle=strong;c.beginPath();c.moveTo(60,0);c.lineTo(182,0);c.lineTo(182,108);c.arc(121,108,61,0,p);c.fill();c.restore()
  if(broken){c.save();c.beginPath();c.moveTo(60,0);c.lineTo(182,0);c.lineTo(182,108);c.arc(121,108,61,0,p);c.closePath();c.clip();const j=[[150,0],[128,34],[140,44],[100,92],[112,104],[60,166]];c.beginPath();c.moveTo(50,0);j.forEach(q=>c.lineTo(...q));c.lineTo(50,170);c.closePath();c.fillStyle=oldC;c.fill();c.beginPath();j.forEach(q=>c.lineTo(...q));c.strokeStyle='#0c0b10';c.lineWidth=7;c.stroke();c.strokeStyle=BONE;c.lineWidth=2.5;c.stroke();c.restore()}
  icon(c,type,121,97);eraTag(121,169);realmTag(121,169)
  if(titled)txt(meta,500,B.title-lift,33,800,head,'center',s=>'italic '+s+'px '+FONT.body)
  let y=start-lift
  for(const g of rows){for(const line of g){
   let x=500-(line.reduce((n,k)=>n+k[1],0)+(line.length-1)*s*.26)/2
   for(const [word,len,f] of line){c.font=f;c.textAlign='left';c.fillStyle=f.startsWith('bold')?head:body;edge(word,x,y,s);c.fillText(word,x,y);x+=len+s*.26}
   y+=s+9}y+=14}
  smallPrint((t,X,Y,f,al)=>{const z=+/(\d+)px/.exec(f)[1];txt(t,X,Y,z,240,soft,al,()=>f)})
  edged=false
  border()
  editionTag()
  return need<=T.maxGrow
 }

 // Human: a neutral printed sports card with the white Basic border. The person brings the color.
 const FR={x:70,y:68,right:930,name:852,bottom:992,edge:20},[x,y,w]=[FR.x+FR.edge,FR.y+FR.edge,FR.right-FR.x-2*FR.edge],h=FR.name-y
 rect(0,0,W,H,'#efeae0');c.drawImage(grain(false),0,0)
 c.fillStyle='#2b2926';c.beginPath();c.roundRect(FR.x,FR.y,FR.right-FR.x,FR.bottom-FR.y,26);c.fill()
 c.save();c.beginPath();c.roundRect(x,y,w,h,12);c.clip()
 if(frame||!art)c.clearRect(x,y,w,h)
 else{
  rect(x,y,w,h,'#d9d0c0');c.save();c.translate(500,960);c.fillStyle='#c2b7a480';for(let n=0;n<40;n++){c.rotate(p/20);c.beginPath();c.moveTo(0,0);c.lineTo(-59,1500);c.lineTo(59,1500);c.fill()}c.restore()
  if(d.lineArt)c.globalCompositeOperation='multiply' // drawings on plain paper pick up the sunburst behind them
  const k=Math[d.mode==='contain'?'min':'max'](w/art.width,h/art.height)*(d.zoom||1),aw=art.width*k,ah=art.height*k
  c.drawImage(art,x+(w-aw)/2+(.5-(d.x??.5))*Math.max(800,Math.abs(aw-w)),y+(h-ah)/2+(.5-(d.y??.5))*Math.max(800,Math.abs(ah-h)),aw,ah)}
 c.restore()
 {let z=112;do c.font='bold '+z+'px '+FONT.display;while(c.measureText(name).width>780&&--z>40);txt(name,500,922+z*.35,z,780,'#f7f2e7','center')}
 if(typed&&!frame){const role=typed.toUpperCase().split('').join('\u200a\u200a');let z=34;do c.font='bold '+--z+'px '+FONT.display;while(z>16&&c.measureText(role).width>560);const rw=c.measureText(role).width+56
  rect(FR.x,FR.y+30,rw,68,'#2b2926');txt(role,FR.x+rw/2,FR.y+76,z,560,'#f3ede0','center')}
 if(meta)txt(meta,500,1052,36,780,'#6b6359','center',s=>'italic '+s+'px '+FONT.body)
 let q=38,rows,end
 for(;;q--){rows=[[move,effect,'normal'],[second,more,second?'normal':'italic']].filter(g=>g[0]||g[1]).map(g=>balance(g[0],g[1],q,g[2],T.width-60));end=(meta?1112:1070)+(rows.flat().length-1)*(q+10)+(rows.length-1)*16;if(end<=1268||q<=26)break}
 let ty=meta?1112:1070
 for(const g of rows){for(const line of g){let tx=500-(line.reduce((n,k)=>n+k[1],0)+(line.length-1)*q*.26)/2
   for(const [word,len,f] of line){c.font=f;c.textAlign='left';c.fillStyle=f.startsWith('bold')?'#5b4f41':f.startsWith('italic')?'#6b6359':'#24211e';c.fillText(word,tx,ty);tx+=len+q*.26}ty+=q+10}ty+=16}
 smallPrint((t,X,Y,f,al)=>{c.font=f;c.textAlign=al;c.fillStyle='#776e62';c.fillText(t,X,Y)})
 border();editionTag()
 return end<=1290
}

const fonts=()=>Promise.all(['bold 40px Fraunces','bold 39px Lora','39px Lora','italic 39px Lora','40px '+FONT.year].map(f=>document.fonts.load(f)))
const picture=async src=>{const a=new Image();a.src=src;await a.decode();return a}
// Card record from cards.js to the value list draw() expects.
const values=o=>[o.name,o.type,o.title,o.ability,o.text,o.text2,o.ability2,o.aura,o.serial,o.set&&o.set+' Base Set'].map(x=>String(x??''))
const index=t=>t==='distorted'?1:kinds.findIndex(k=>k.toLowerCase().replace(' ','-')===t)
return {TYPES,FRAME,FLAT,ERA,REALM,SPECIAL,kinds,colors,draw,icon,fonts,picture,values,index}
})()
if(typeof module!=='undefined')module.exports=CardEngine
