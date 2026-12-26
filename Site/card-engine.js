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

const kinds=['Genesis','Zeitgeist','Basic','Human','Century','Realm']
const colors=['#754c73','#eeb967','#275689','#b43e29','#99531e','#14655b']

// Bundled fonts only. Device fonts such as Arial would change the card from phone to phone.
const FONT=lock({display:'Fraunces,Georgia,serif',body:'Lora,Georgia,serif'})

// Locked geometry in pixels on the 1000 x 1400 card.
const FRAME=lock({
 width:1000,height:1400,
 text:{x:70,width:858,size:39,min:33,leading:10,lines:2,maxGrow:196},
 label:{y:1018,size:30},
 rim:{width:31,radius:46,corner:70},
 first:{art:[0,0,1000,1400]},
 // Shared by Basic, Genesis and Zeitgeist, so name and type never move.
 plate:{left:212,name:118,size:76,room:540,type:170,year:58,title:1068,text:1124,origin:1096,end:1290,footer:1343},
 window:{left:70,top:206,right:930,bottom:1006,line:9,room:[800,740]},
 zeit:{art:[24,146,952,864],panel:1002,rules:[1094,1211],footer:1296},
 tall:{art:[24,24,952,1352],panel:1002,rules:[1094,1211],footer:1296},
 dark:{art:[0,146,1000,864],panel:1002,rules:[1094,1211],footer:1310}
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
// Pale card color around the window on a Basic.
const tint=a=>'#'+[[1,255],[3,250],[5,240]].map(([n,k])=>Math.round(parseInt(a.slice(n,n+2),16)*.26+k*.74).toString(16).padStart(2,'0')).join('')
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

/* i: template index in kinds. d: {v:[name,type,meta,move,effect,more,second,aura,serial],mode,zoom,x,y,framed}
   framed: true gives the standard card, false gives full art. A Basic is always standard. If it is missing, a Genesis is full art and a Zeitgeist is standard.
   holo: true gives the art on a standard card a holo finish.
   flat: true when the art is a cut-out character. It stands on scene, or the type pattern. Basic only.
   era: Ancient, Primitive or Modern. realm: Somnia, Earth or Both.
   special: novelty or mythic, Zeitgeist only. distorted draws the Distorted card: from is the old type, title is the year.
   through: the year this identity ended in a Distortion.
   art: decoded image or null. frame: true draws only the frame and type tab.
   Returns false when the text cannot fit. */
function draw(cv,i,d,art,frame=false){
 const W=FRAME.width,H=FRAME.height,T=FRAME.text
 cv.width=W;cv.height=H
 const c=cv.getContext('2d'),p=Math.PI,z=i===1,basic=i===2
 const std=basic||i===0&&!!d.framed||z&&d.framed!==false&&!d.special // the standard card: art held inside a square window
 const first=i===0&&!std,tall=z&&d.framed===false,inked=d.ink&&!std
 const F=first?FRAME.first:tall?FRAME.tall:z?FRAME.zeit:FRAME.dark
 const v=frame?['',d.v[1]||'']:d.v
 let [name='',typed='',meta='',move='',effect='',more='',second='',stake='',serial='']=v
 const broken=z&&d.special==='distorted'&&!!typeOf(d.from),BONE='#f6efe2'
 const origin=(i===0&&/^origin$/i.test(second))||(broken&&/^event$/i.test(second))
 if(origin)[move,effect,second,more]=['',more,move,effect]
 if(i===0&&d.through&&meta)meta+=' – '+d.through // a Genesis shows the whole lifespan
 const nature=i<3?typed.split('/')[0].trim():typed // canon: one type per Somni
 const type=i<3?typeOf(nature):undefined
 const flat=std?type?FLAT[type]:'#ddd3c0':null,figure=basic&&d.flat // figure: the art is a cut-out character, so the window needs a background
 const extra=z?SPECIAL[d.special]:null,was0=broken?typeOf(d.from):null,oldC=was0?TYPES[was0].color:'#888',oldL=was0?FLAT[was0]:'#ccc',newC=type?TYPES[type].color:'#888',newL=type?FLAT[type]:'#ccc'
 const blend=list=>{const g=c.createLinearGradient(60,0,940,0);list.forEach((k,n)=>g.addColorStop(n/(list.length-1),k));return g}
 const paper=extra?extra.paper:z?'#0b0a0d':'#fff0d7'
 const ink=std?'#17131c':first?GOLD:z?'#fff0d7':'#211d22'
 const accent=first?GOLD:extra?blend(extra.accent):std||tall?ink:colors[i] // full-art Zeitgeist is ivory, so gold lettering means Genesis
 const rim=basic?RIM.white:z?RIM[extra?d.special:'gold']:RIM.silver

 function rect(x,y,w,h,f){c.fillStyle=f;c.fillRect(x,y,w,h)}
 // Long words get a smaller size instead of being squeezed.
 // Full art has no tint. Each letter carries its own dark edge instead, so the art keeps its color.
 let edged=(first||tall)&&!inked // lettering sits straight on the art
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
 const lines=(h,t,style)=>first?balance(h,t,size,style,T.width):wrap(h,t,size,style)
 let size=T.size,one,two,grow,low,step
 for(;;size--){
  step=size+T.leading
  one=move||effect?lines(move,effect,origin?'italic':'normal'):[];two=second||more?lines(second,more,'normal'):[]
  low=Math.max(0,two.length-T.lines)*step
  grow=low+Math.max(0,one.length-(two.length?T.lines:T.lines*2))*step
  if(grow<=T.maxGrow||size<=T.min)break
 }
 const ok=grow<=T.maxGrow;grow=Math.min(grow,T.maxGrow)
 function paragraph(rows,y){rows.forEach((line,j)=>{let x=T.x;for(const [word,len,f,col] of line){c.font=f;c.fillStyle=col;c.textAlign='left';edge(word,x,y+j*step,size);c.fillText(word,x,y+j*step);x+=len+size*.26}})}
 function centered(rows,y){rows.forEach((line,j)=>{let x=500-(line.reduce((a,b)=>a+b[1],0)+(line.length-1)*size*.26)/2;for(const [word,len,f,col] of line){c.font=f;c.fillStyle=col;c.textAlign='left';edge(word,x,y+j*step,size);c.fillText(word,x,y+j*step);x+=len+size*.26}})}
 function editionLabel(){
  const tag=(extra?extra.label:kinds[i].toUpperCase()).split('').join(' '),y=FRAME.label.y-grow
  c.font='bold '+FRAME.label.size+'px '+FONT.display
  const gap=Math.min(445,c.measureText(tag).width)/2+54
  caps(tag,500,y,FRAME.label.size,445,accent,'center')
  for(const s of [-1,1]){star(500+s*(gap-21),y-11,12,accent);stroke([500+s*gap,y-11,500+s*433,y-11],accent,2.7)}
 }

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

 function realmTag(x,y){ // y is the bottom of the type tab
  const list=REALM[d.realm];if(!list||frame)return
  const r=42,cy=y+(ERA[d.era]?104:4)+r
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
  const k=(fit?Math.min(aw/w,(first||tall?ah:815)/h):Math.max(aw/w,ah/h))*(d.zoom||1),a=w*k,b=h*k
  const cy=first||tall?ay+ah/2:575
  c.drawImage(art,(W-a)/2+(.5-(d.x??.5))*Math.max(800,first?a-aw:Math.abs(aw-a)),cy-b/2+(.5-(d.y??.5))*Math.max(800,first?b-ah:Math.abs(ah-b)),a,b)
 }
 const show=art&&!frame

 // Inside edge of the border. The edition tag is part of this one line, so frame and tag are a single piece.
 const tagLabel=()=>extra?extra.label:kinds[i].toUpperCase()
 function tagHalf(){c.save();c.font='bold 36px '+FONT.display;c.letterSpacing='7px';const h=(c.measureText(tagLabel()).width-7)/2+30;c.restore();return h}
 function inside(t,r,h){
  const L=t,E=W-t,B=H-t,a=1311-(t-FRAME.rim.width),o=t-FRAME.rim.width,f=h+o*.6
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
   let sd=29;const R=()=>(sd=sd*16807%2147483647)/2147483647,gl=c.createLinearGradient(0,0,W,H);gl.addColorStop(0,oldL);gl.addColorStop(.42,oldC);gl.addColorStop(.58,newC);gl.addColorStop(1,newL)
   c.lineCap='round';c.lineJoin='round'
   const walk=(x,y,a,n,w)=>{const q=[[x,y]];for(let k=0;k<n;k++){a+=(R()-.5)*1.5;const l=8+R()*20;x+=Math.cos(a)*l;y+=Math.sin(a)*l;q.push([x,y]);if(w>2&&R()>.62)walk(x,y,a+(R()>.5?1:-1)*(.7+R()*.6),2+R()*4|0,w*.55)}
    const go=(k,l,b)=>{c.strokeStyle=k;c.lineWidth=l;c.shadowColor=b?gl0:'transparent';c.shadowBlur=b;c.beginPath();q.forEach(v=>c.lineTo(...v));c.stroke()},gl0=(q[0][0]/W+q[0][1]/H)<1?oldC:newC
    go(gl,w+3,14);go('#fffdf4',Math.max(1,w*.45),0)}
   for(let k=0;k<7;k++){walk(16,70+k*196+R()*70,p/2*(R()>.5?1:-1),9,4.6);walk(W-16,60+k*196+R()*70,p/2*(R()>.5?1:-1),9,4.6)}
   for(let k=0;k<5;k++)walk(110+k*190+R()*50,16,R()>.5?0:p,8,4.6)
   for(const x of [120,250,760,890])walk(x,H-16,R()>.5?0:p,7,4.6)
   c.restore()
  }else if(extra){ // jeweled border: a second inner line and star studs, inside the same border width
   c.lineWidth=2;c.strokeStyle=d.special==='mythic'?'#f0c765':'#ffffffcc';c.beginPath();inside(t+9,radius-9,h);c.stroke()
   const gem=d.special==='mythic'?'#ffe39a':'#ffffff'
   for(const x of [12,W-12])for(let n=1;n<8;n++)star(x,H*n/8,n===4?13:8,gem)
   for(const y of [12,H-12])for(let n=1;n<6;n++)star(W*n/6,y,n===3?13:8,gem)
  }
  c.beginPath();c.roundRect(0,0,W,H,corner);c.rect(0,0,W,H);c.clip('evenodd');c.clearRect(0,0,W,H);c.restore()
 }

 // Edition tag lettering. The tag itself is part of the border.
 function editionTag(){
  const deep=type?DEEP[type]:'#3b3340'
  c.save();c.font='bold 36px '+FONT.display;c.letterSpacing='7px';c.textAlign='center'
  c.fillStyle=basic?deep:broken?BONE:extra&&d.special==='mythic'?GOLD:z?'#2a1705':'#1b2026';if(i===0){c.shadowColor='#fff';c.shadowBlur=9;c.fillText(tagLabel(),503.5,1362)}c.fillText(tagLabel(),503.5,1362);c.restore()
 }

 // Two halves of the same lettering, slipped along a break. Upper half is the old identity, lower half the new.
 function fracture(y,slope,slip,paintIt,cx=500){
  for(const part of [0,1]){const o=document.createElement('canvas');o.width=W;o.height=H;paintIt(o.getContext('2d'),part)
   c.save();c.beginPath();const pts=[];for(let x=-20,n=0;x<=W+20;x+=26,n++)pts.push([x,y+(x-cx)*slope+(n%2?5:-5)]);pts.forEach(q=>c.lineTo(...q));if(part){c.lineTo(W+20,H);c.lineTo(-20,H)}else{c.lineTo(W+20,0);c.lineTo(-20,0)}c.closePath();c.clip()
   c.shadowColor='#000c';c.shadowBlur=10;c.shadowOffsetY=3;c.drawImage(o,part?slip:-slip,part?2.5:-2.5);c.restore()}
 }
 function brokenYear(y){
  const F='bold 128px '+FONT.display;c.font=F;const w=c.measureText(meta).width
  fracture(y-46,-.05,7,(q,part)=>{q.font=F;q.textAlign='center';q.lineJoin='round';q.strokeStyle='#0c0b10';q.lineWidth=12;q.strokeText(meta,500,y);q.fillStyle=part?newL:oldL;q.fillText(meta,500,y)})
  const m=y-44,e=w/2+36
  stroke([500-430,m,500-e,m],oldL,4);stroke([500+e,m,500+430,m],newL,4);star(500-e,m,12,oldL);star(500+e,m,12,newL)
 }

 // The year split into words and numbers with their sizes. A range has two large years.
 function yearParts(large,words,small){
  const [,pre,num,suf]=/^(\D*)([\d,]+)\s*(.*)$/.exec(meta)||[0,'',meta,''],big=/\d/.test(num)?large:words
  return [[pre.trim(),small],[num,big],...(/ – /.test(' '+suf+' ')?[[suf.split('–')[0].trim(),small],['–',big*.6],[suf.split('–')[1].trim(),big]]:[[suf,small]])].filter(q=>q[0]).map(([w,z])=>[w.toUpperCase(),z])
 }
 // Standard Genesis: the year on a gold-edged plaque across the bottom of the window.
 function yearPlaque(y,fill){
  let k=1,wide,parts=yearParts(62,50,27);const face=z=>'bold '+z*k+'px '+FONT.display
  for(;;k-=.03){wide=12*(parts.length-1);for(const [w,z] of parts){c.font=face(z);wide+=c.measureText(w).width}if(wide<=640||k<.4)break}
  const a=456-wide/2,b=544+wide/2,t=y-46,u=y+36,m=(t+u)/2
  c.save();c.shadowColor='#0008';c.shadowBlur=12;c.shadowOffsetY=4;c.fillStyle=fill;c.beginPath();[[a,t],[b,t],[b+30,m],[b,u],[a,u],[a-30,m]].forEach(q=>c.lineTo(...q));c.closePath();c.fill()
  c.shadowColor='transparent';c.strokeStyle=GOLD;c.lineWidth=4;c.stroke();c.restore()
  let x=500-wide/2;c.textAlign='left';c.fillStyle=GOLD;for(const [w,z] of parts){c.font=face(z);c.fillText(w,x,y+16);x+=c.measureText(w).width+12}
 }

 // Genesis headline: the year in large gold numbers above the origin, with a fine line on each side. y is the baseline.
 function yearLine(y){
  const gap=13,parts=yearParts(92,74,37),face=z=>'bold '+z+'px '+FONT.display
  let k=1,wide
  for(;;k-=.02){wide=gap*k*(parts.length-1);for(const [w,z] of parts){c.font=face(z*k);wide+=c.measureText(w).width}if(wide<=740||k<.4)break}
  const run=f=>{let x=500-wide/2;c.textAlign='left';for(const [w,z] of parts){c.font=face(z*k);f(w,x);x+=c.measureText(w).width+gap*k}}
  c.save();c.lineJoin='round';c.strokeStyle=EDGE;c.lineWidth=8;c.shadowColor=EDGE;c.shadowBlur=14;c.shadowOffsetY=3;run((w,x)=>c.strokeText(w,x,y));c.restore()
  c.fillStyle=GOLD;run((w,x)=>c.fillText(w,x,y))
  const m=y-30,e=wide/2+30
  for(const q of [-1,1]){stroke([500+q*e,m,500+q*430,m],GOLD,3);star(500+q*e,m,11,GOLD)}
 }

 if(i<3){ // Basic, Genesis and Zeitgeist share everything except background, border and text color
  const B=FRAME.plate,strong=type?TYPES[type].color:'#651137',deep=type?DEEP[type]:'#651137'
  const head=std||inked?deep:first?GOLD:accent,body=inked?'#17131c':ink,soft=std||inked?'#17131cb0':ink // ink: dark lettering for full art with a pale lower third
  // Text shrinks a little to fit. Only very long text rises above its usual line.
  const titled=!broken&&!origin&&meta&&meta.trim()!==move.trim(),start=titled?B.text:B.origin+(origin?0:8); // a title that only repeats the ability name is left out
  let s=38,rows,need
  for(;;s--){
   rows=[[move,effect,origin?'italic':'normal'],[second,more,'normal']].filter(g=>g[0]||g[1]).map(g=>balance(g[0],g[1],s,g[2],T.width-30))
   need=start+(rows.flat().length-1)*(s+9)+(rows.length-1)*14-B.end
   if(need<=0||s<=31)break
  }
  const lift=Math.min(T.maxGrow,Math.max(d.low&&!std||broken?-70:0,need)) // low: short text sits lower, clear of the character's feet
  if(std){
   // The art stays inside a square window. A cut-out character stands in front of its own scene, or the type pattern until it has one.
   const {left:X,top:Y,right:X2,bottom,line,room}=FRAME.window,Y2=bottom-lift,w=X2-X,h=Y2-Y,pane=(o=0)=>{c.beginPath();c.roundRect(X-o,Y-o,w+2*o,h+2*o,5+Math.max(0,o)*.4)}
   const fill=(a,zoom=1,x=.5,y=.5,contain)=>{const k=Math[contain?'min':'max'](w/a.width,h/a.height)*zoom,aw=a.width*k,ah=a.height*k,run=n=>contain?Math.max(800,Math.abs(n)):Math.abs(n)
    c.drawImage(a,X+(w-aw)/2+(.5-x)*run(aw-w),Y+(h-ah)/2+(.5-y)*run(ah-h),aw,ah)}
   rect(0,0,W,H,tint(flat));edged=false
   c.save();c.shadowColor=deep+'66';c.shadowBlur=22;c.shadowOffsetY=7;c.fillStyle=strong;pane(line);c.fill();c.restore()
   c.save();pane();c.clip()
   if(!show&&!(figure&&!frame))c.clearRect(X,Y,w,h) // a frame or overlay export keeps the window open
   else{
    rect(X,Y,w,h,flat)
    if(figure&&d.scene)fill(d.scene)
    else if(type&&(figure||d.mode==='contain')){c.fillStyle=c.strokeStyle=shade(flat,deep);PATTERN[type](c)}
    if(show&&figure){const [sx,sy,sw,sh]=bounds(art),k=Math.min(room[0]/sw,(room[1]-lift)/sh)*(d.zoom||1),fw=sw*k,fh=sh*k
     c.shadowColor='#0006';c.shadowBlur=16;c.shadowOffsetY=8;c.drawImage(art,sx,sy,sw,sh,500-fw/2+(.5-(d.x??.5))*800,Y+h*.5-fh/2+(.5-(d.y??.5))*800,fw,fh);c.shadowColor='transparent'}
    else if(show)fill(art,d.zoom,d.x,d.y,d.mode==='contain')
    if(d.holo)foil(c,X,Y,w,h)}
   c.restore()
   c.save();pane(-5);c.strokeStyle='#ffffff90';c.lineWidth=2;c.stroke();c.restore()
   if(i===0&&meta)yearPlaque(Y2,deep)
  }else{
   if(show){rect(0,0,W,H,first?'#321532':paper);paint()}
   if(!first&&!tall){rect(0,0,W,146,paper);fade(146,96,'ff','00');fade(850-lift,120,'00','ff');rect(0,969-lift,W,H,paper)
    c.save();c.beginPath();c.rect(0,0,W,145);c.rect(0,969-lift,W,H);c.clip();c.drawImage(grain(true),0,0);c.restore();if(extra)dust()}
  }
  // Aura
  const light=inked?'#fff5dc':head,was=edged;if(inked)edged=true // dark lettering suits a pale lower third, but the number sits on the art at the top
  if(stake){txt(stake,869,110,66,128,light,'center');caps('Min Aura',869,150,24,151,light,'center')}
  edged=was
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
  if(titled)txt(meta,500,B.title-lift,33,800,std?body:head,'center',s=>'italic '+s+'px '+FONT.body)
  if(broken&&meta)brokenYear(start-lift-60)
  if(first&&meta)yearLine(start-lift-B.year)
  let y=start-lift
  for(const g of rows){for(const line of g){
   let x=500-(line.reduce((n,k)=>n+k[1],0)+(line.length-1)*s*.26)/2
   for(const [word,len,f] of line){c.font=f;c.textAlign='left';c.fillStyle=f.startsWith('bold')?head:body;edge(word,x,y,s);c.fillText(word,x,y);x+=len+s*.26}
   y+=s+9}y+=14}
  caps('I N S O M N I A',70,B.footer,22,225,soft);caps(serial,930,B.footer,22,190,soft,'right')
  edged=false
  border()
  editionTag()
  return need<=T.maxGrow
 }

 // Human, Century and Realm cards
 if(show){rect(0,0,W,H,paper);paint()}
 rect(0,0,W,146,paper);fade(146,96,'ff','00');fade(903-grow,99,'00','ff');rect(0,F.panel-grow,W,398+grow,paper)
 c.save();c.beginPath();c.rect(0,0,W,145);c.rect(0,1002-grow,W,H);c.clip();c.drawImage(grain(false),0,0);c.restore()
 c.fillStyle=type?TYPES[type].color:accent;c.beginPath();c.moveTo(60,0);c.lineTo(182,0);c.lineTo(182,108);c.arc(121,108,61,0,p);c.fill()
 if(type)icon(c,type,121,97);else{c.save();c.translate(121,97);c.lineCap='round';c.lineJoin='round'
  if(i===3){circle(0,-16,13,paper);stroke([-30,26,-25,14,-12,7,0,17,12,7,25,14,30,26,-30,26],paper,5)}
  if(i===4){for(const s of [-1,1]){stroke([-26,32*s,26,32*s],paper,5);stroke([-21,30*s,-18,16*s,0,0,18,16*s,21,30*s],paper,4)}star(0,20,8,paper)}
  if(i===5){circle(14,-18,9,paper);stroke([-35,18,-12,-15,10,15,21,0,35,18,-35,18],paper,5);stroke([-19,29,19,29],paper,4)}
  c.restore()}
 eraTag(121,169);realmTag(121,169)
 const st=i<3&&stake!=='',limit=st?548:660,top=ink,cool=accent
 txt(name,217,106,90,limit,top)
 caps(nature,221,157,31,limit,cool)
 if(st){txt(stake,869,100,62,128,cool,'center');caps('Min Aura',869,142,24,151,top,'center')}
 else{star(906,89,23,cool);star(935,66,8,cool)}
 editionLabel()
 paragraph(one,F.rules[0]-grow);paragraph(two,F.rules[1]-low)
  rect(0,F.footer,W,104,'#201e24')
 caps('I N S O M N I A',63,1365,24,225,'#fff0d7');caps(serial,937,1365,24,178,'#fff0d7','right')
 txt(meta,516,1366,29,415,'#fff0d7','center',s=>'italic '+s+'px '+FONT.body)
 return ok
}

const fonts=()=>Promise.all(['bold 40px Fraunces','bold 39px Lora','39px Lora','italic 39px Lora'].map(f=>document.fonts.load(f)))
const picture=async src=>{const a=new Image();a.src=src;await a.decode();return a}
// Card record from cards.js to the value list draw() expects.
const values=o=>[o.name,o.type,o.title,o.ability,o.text,o.text2,o.ability2,o.aura,o.serial].map(x=>String(x??''))
const index=t=>t==='distorted'?1:kinds.findIndex(k=>k.toLowerCase().replace(' ','-')===t)
return {TYPES,FRAME,FLAT,ERA,REALM,SPECIAL,kinds,colors,draw,icon,fonts,picture,values,index}
})()
if(typeof module!=='undefined')module.exports=CardEngine
