
const kinds=['First Thought','Zeitgeist','Basic','Human','Century','Realm']
const colors=['#754c73','#eeb967','#275689','#b43e29','#99531e','#14655b']
function draw(cv,i,d,art,frame=false){
function editionLabel(){
let tag=kinds[i].toUpperCase().split('').join(' ');c.font='bold 30px Arial,sans-serif'
let tw=Math.min(445,c.measureText(tag).width),gap=tw/2+54
caps(tag,500,1018,30,445,accent,'center')
for(let s of [-1,1]){star(500+s*(gap-21),1007,12,accent);stroke([500+s*gap,1007,500+s*433,1007],accent,2.7)}
}
cv.width=1000;cv.height=1400;let c=cv.getContext('2d'),p=Math.PI,z=i===1,accent=colors[i],paper=z?'#0b0a0d':'#fff0d7',ink=z?'#fff0d7':'#211d22',v=frame?["",d.v[1]||""]:d.v
let [name='',nature='',meta='',move='',effect='',more='',second='',stake='',serial='']=v,ok=true
const palette={"Daydream":"#217ECC","Lucid":"#008C94","Hallucination":"#D33880","Nightmare":"#C32725","Fantasy":"#6527AD","Slumber":"#646CC7","Wonder":"#DE900D","Dread":"#443C19"}
const wing=i<3&&palette[Object.keys(palette).find(k=>k.toLowerCase()===nature.split('/')[0].trim().toLowerCase())]
function badge(x,y){
 c.save();c.translate(x,y);c.scale(.89,.89);c.translate(-50,-50)
 switch(wing){case '#217ECC':c.save();c.fillStyle='#FFFFFF';c.fill(new Path2D('M48 42 Q50 28 62 24 Q86 19 97 7 Q94 27 65 31 Q82 30 94 24 Q89 37 64 40 Q84 39 87 36 Q80 46 64 48 Q72 50 78 49 L69 57 Q55 42 48 42Z M23 79 C2 90 -4 59 21 57 C31 30 72 49 54 65 C45 72 36 60 45 57 C35 54 33 69 46 71 C60 74 70 52 78 63 C69 61 67 71 79 72 C97 75 91 48 73 56 C99 37 111 94 75 84 C60 94 56 75 68 76 C60 71 56 81 54 84 Q35 93 23 79Z'),'evenodd');c.restore();break;case '#008C94':c.save();c.fillStyle='#FFFFFF';c.fill(new Path2D('M50 3 Q56 41 98 50 Q57 59 50 97 Q43 59 2 50 Q44 41 50 3Z M15 50 C32 48 42 30 50 37 C60 31 68 48 85 50 C65 52 58 67 50 63 C40 68 35 53 15 50Z'),'evenodd');circle(50,50,8,"#ffffff",0);c.restore();break;case '#D33880':c.save();c.fillStyle='#FFFFFF';c.save();c.translate(50,50);c.rotate(0);c.translate(-50,-50);c.fill(new Path2D('M50 50 C40 28 77 15 97 57 C94 1 21 2 43 44 Q46 49 50 50Z'),'evenodd');c.restore();c.save();c.translate(50,50);c.rotate(1.5707963267948966);c.translate(-50,-50);c.fill(new Path2D('M50 50 C40 28 77 15 97 57 C94 1 21 2 43 44 Q46 49 50 50Z'),'evenodd');c.restore();c.save();c.translate(50,50);c.rotate(3.141592653589793);c.translate(-50,-50);c.fill(new Path2D('M50 50 C40 28 77 15 97 57 C94 1 21 2 43 44 Q46 49 50 50Z'),'evenodd');c.restore();c.save();c.translate(50,50);c.rotate(4.71238898038469);c.translate(-50,-50);c.fill(new Path2D('M50 50 C40 28 77 15 97 57 C94 1 21 2 43 44 Q46 49 50 50Z'),'evenodd');c.restore();c.restore();break;case '#C32725':c.save();c.fillStyle='#FFFFFF';c.fill(new Path2D('M4 34 Q23 9 36 17 Q50 24 64 17 Q77 9 96 34 L90 41 Q88 58 77 76 Q81 54 74 32 L67 45 L61 33 Q50 35 39 33 L33 45 L26 32 Q19 54 23 76 Q12 58 10 41Z M37 56 Q32 77 36 91 L24 82 Q26 66 37 56Z M63 56 Q68 77 64 91 L76 82 Q74 66 63 56Z'),'evenodd');c.restore();break;case '#6527AD':c.save();c.fillStyle='#FFFFFF';c.fill(new Path2D('M1 38 L14 46 C9 57 33 72 24 38 L28 27 L34 37 C29 62 54 48 41 28 Q48 19 50 8 Q52 19 59 28 C46 48 71 62 66 37 L72 27 L76 38 C67 72 91 57 86 46 L99 38 L86 72 Q51 59 14 72Z M14 74 Q50 61 86 74 L84 85 Q51 73 16 85Z'),'evenodd');c.save();c.fillStyle='#6527AD';c.save();c.translate(33,50);c.scale(.34,.34);c.fill(new Path2D('M50 27 C52 45 53 47 69 50 C53 52 52 55 50 73 C48 55 47 52 31 50 C47 47 48 45 50 27Z'),'evenodd');c.restore();c.restore();c.restore();break;case '#646CC7':c.save();c.fillStyle='#FFFFFF';c.fill(new Path2D('M60 8 A42 42 0 1 0 91 58 A33 33 0 1 1 60 8Z'),'evenodd');c.save();c.translate(43,10);c.scale(.65,.65);c.fill(new Path2D('M50 27 C52 45 53 47 69 50 C53 52 52 55 50 73 C48 55 47 52 31 50 C47 47 48 45 50 27Z'),'evenodd');c.restore();c.restore();break;case '#DE900D':c.save();c.fillStyle='#FFFFFF';circle(50,50,17,"#ffffff",6);c.save();c.translate(50,50);c.rotate(0);c.translate(-50,-50);c.fill(new Path2D('M46 33 C52 23 40 20 50 2 C48 17 58 22 54 33Z'),'evenodd');c.restore();c.save();c.translate(50,50);c.rotate(0.4487989505128276);c.translate(-50,-50);c.fill(new Path2D('M46 33 C52 23 40 20 50 2 C48 17 58 22 54 33Z'),'evenodd');c.restore();c.save();c.translate(50,50);c.rotate(0.8975979010256552);c.translate(-50,-50);c.fill(new Path2D('M46 33 C52 23 40 20 50 2 C48 17 58 22 54 33Z'),'evenodd');c.restore();c.save();c.translate(50,50);c.rotate(1.3463968515384828);c.translate(-50,-50);c.fill(new Path2D('M46 33 C52 23 40 20 50 2 C48 17 58 22 54 33Z'),'evenodd');c.restore();c.save();c.translate(50,50);c.rotate(1.7951958020513104);c.translate(-50,-50);c.fill(new Path2D('M46 33 C52 23 40 20 50 2 C48 17 58 22 54 33Z'),'evenodd');c.restore();c.save();c.translate(50,50);c.rotate(2.2439947525641384);c.translate(-50,-50);c.fill(new Path2D('M46 33 C52 23 40 20 50 2 C48 17 58 22 54 33Z'),'evenodd');c.restore();c.save();c.translate(50,50);c.rotate(2.6927937030769655);c.translate(-50,-50);c.fill(new Path2D('M46 33 C52 23 40 20 50 2 C48 17 58 22 54 33Z'),'evenodd');c.restore();c.save();c.translate(50,50);c.rotate(3.141592653589793);c.translate(-50,-50);c.fill(new Path2D('M46 33 C52 23 40 20 50 2 C48 17 58 22 54 33Z'),'evenodd');c.restore();c.save();c.translate(50,50);c.rotate(3.5903916041026207);c.translate(-50,-50);c.fill(new Path2D('M46 33 C52 23 40 20 50 2 C48 17 58 22 54 33Z'),'evenodd');c.restore();c.save();c.translate(50,50);c.rotate(4.039190554615448);c.translate(-50,-50);c.fill(new Path2D('M46 33 C52 23 40 20 50 2 C48 17 58 22 54 33Z'),'evenodd');c.restore();c.save();c.translate(50,50);c.rotate(4.487989505128277);c.translate(-50,-50);c.fill(new Path2D('M46 33 C52 23 40 20 50 2 C48 17 58 22 54 33Z'),'evenodd');c.restore();c.save();c.translate(50,50);c.rotate(4.9367884556411035);c.translate(-50,-50);c.fill(new Path2D('M46 33 C52 23 40 20 50 2 C48 17 58 22 54 33Z'),'evenodd');c.restore();c.save();c.translate(50,50);c.rotate(5.385587406153931);c.translate(-50,-50);c.fill(new Path2D('M46 33 C52 23 40 20 50 2 C48 17 58 22 54 33Z'),'evenodd');c.restore();c.save();c.translate(50,50);c.rotate(5.834386356666759);c.translate(-50,-50);c.fill(new Path2D('M46 33 C52 23 40 20 50 2 C48 17 58 22 54 33Z'),'evenodd');c.restore();c.restore();break;case '#443C19':c.save();c.fillStyle='#FFFFFF';c.fill(new Path2D('M23 5 H77 Q83 5 81 14 H77 C75 33 57 41 57 50 C57 59 75 67 77 86 H81 Q83 95 77 95 H23 Q17 95 19 86 H23 C25 67 43 59 43 50 C43 41 25 33 23 14 H19 Q17 5 23 5Z M29 14 C30 33 48 39 48 50 C48 61 30 67 29 86 H71 C70 67 52 61 52 50 C52 39 70 33 71 14Z M35 25 H65 Q50 45 50 47 Q48 43 35 25Z M34 81 Q36 70 50 62 Q64 70 66 81Z'),'evenodd');c.restore();break;}
 c.restore()
}
function rect(x,y,w,h,f){c.fillStyle=f;c.fillRect(x,y,w,h)}
function txt(t,x,y,s,w,k=ink,align='left',font='bold '+s+'px Fraunces,Georgia,serif'){c.textAlign=align;c.fillStyle=k;c.font=font;c.fillText(t,x,y,w)}
function caps(t,x,y,s,w,k=accent,align='left'){if(frame&&t===nature)return;txt(t.toUpperCase(),x,y,s,w,k,align,'bold '+s+'px Arial,sans-serif')}
function circle(x,y,r,k,l=0){c.beginPath();c.arc(x,y,r,0,2*p);if(l){c.strokeStyle=k;c.lineWidth=l;c.stroke()}else{c.fillStyle=k;c.fill()}}
function stroke(a,k,l=3){c.beginPath();for(let j=0;j<a.length;j+=2)c.lineTo(a[j],a[j+1]);c.strokeStyle=k;c.lineWidth=l;c.stroke()}
function star(x,y,s,k,m=4){c.beginPath();for(let j=0;j<m*2;j++){let r=j%2?s*.27:s;c.lineTo(x+r*Math.sin(p*j/m),y+r*Math.cos(p*j/m))}c.fillStyle=k;c.fill()}
function fade(y,h,a,b){let g=c.createLinearGradient(0,y,0,y+h);g.addColorStop(0,paper+a);g.addColorStop(1,paper+b);rect(0,y,1000,h,g)}
if(i===0){
if(!frame&&art){
rect(0,0,1000,1400,'#321532')
let w=art.width,h=art.height,k=(d.mode==='contain'?Math.min(1000/w,1400/h):Math.max(1000/w,1400/h))*(d.zoom||1)
c.drawImage(art,(1000-w*k)/2+(.5-(d.x??.5))*Math.max(800,w*k-1000),(1400-h*k)/2+(.5-(d.y??.5))*Math.max(800,h*k-1400),w*k,h*k)
}
function glow(y,h,stops){let g=c.createLinearGradient(0,y,0,y+h);for(let [pos,alpha] of stops)g.addColorStop(pos,'#220c32'+alpha);rect(0,y,1000,h,g)}
glow(0,214,[[0,'ef'],[.49,'aa'],[1,'00']])
glow(884,516,[[0,'00'],[.24,'d9'],[.53,'e9'],[1,'fc']])
ink='#fff5dc';accent='#ffda83'
c.strokeStyle=accent;c.lineWidth=3;c.beginPath();c.roundRect(18,18,964,1364,41);c.stroke()
c.fillStyle=wing?wing:'#651137';c.beginPath();c.moveTo(62,0);c.lineTo(174,0);c.lineTo(174,96);c.arc(118,96,56,0,p);c.fill()
if(wing)badge(118,89);
c.save();c.shadowColor='#200725';c.shadowBlur=11
txt(name,205,94,85,stake?550:725);caps(nature,209,142,30,555)
if(stake){txt(stake,864,95,61,136,accent,'center');caps('Min Aura',864,135,24,141,ink,'center')}
c.restore()
c.save();c.shadowColor='#160623';c.shadowBlur=6;c.shadowOffsetY=2;editionLabel();c.restore()
rule(move,effect,1087);rule(second,more,1213)
stroke([68,1306,932,1306],accent,2);star(500,1306,13,accent)
caps('I N S O M N I A',67,1354,24,242,ink);txt(meta,500,1356,34,341,accent,'center');caps(serial,932,1354,24,219,ink,'right')
return ok
}
if(i===2){
rect(0,0,1000,1400,paper);c.save();c.beginPath();c.rect(24,24,952,932);c.clip()
if(!art||frame)c.clearRect(0,0,1000,1400)
else{
let w=art.width,h=art.height,k=(d.mode==='contain'?Math.min(952/w,932/h):Math.max(952/w,932/h))*(d.zoom||1)
let a=w*k,b=h*k
c.drawImage(art,(1000-a)/2+(.5-(d.x??.5))*Math.max(800,Math.abs(952-a)),(980-b)/2+(.5-(d.y??.5))*Math.max(800,Math.abs(932-b)),a,b)
}
let sky=c.createLinearGradient(0,24,0,246);sky.addColorStop(0,'#10101ace');sky.addColorStop(.55,'#10101aa0');sky.addColorStop(1,'#10101a00');rect(24,24,952,222,sky);c.restore()
}else{
if(art&&!frame){
rect(0,0,1000,1400,paper)
let w=art.width,h=art.height,scale=(d.mode==='contain'?Math.min(1000/w,815/h):Math.max(1000/w,864/h))*(d.zoom||1)
let a=w*scale,b=h*scale
c.drawImage(art,(1000-a)/2+(.5-(d.x??.5))*Math.max(800,Math.abs(1000-a)),575-b/2+(.5-(d.y??.5))*Math.max(800,Math.abs(864-b)),a,b)
}
rect(0,0,1000,146,paper);fade(146,96,'ff','00');fade(903,99,'00','ff');rect(0,1002,1000,398,paper)
}
let seed=191;for(let j=0;j<17500;j++){seed=seed*16807%2147483647;let x=1000*seed/2147483647;seed=seed*16807%2147483647;let y=1400*seed/2147483647;if(y<145||y>1002)rect(x,y,1+j%3,1.4,z?'#fff2cc18':'#50260f10')}
c.fillStyle=wing?wing:accent;c.beginPath();c.moveTo(60,0);c.lineTo(182,0);c.lineTo(182,108);c.arc(121,108,61,0,p);c.fill()
if(wing)badge(121,97);else{c.save();c.translate(121,97);c.lineCap='round';c.lineJoin='round'
if(i===0){star(0,0,39,paper);circle(0,0,28,paper,2);circle(0,0,5,accent)}


if(i===3){circle(0,-16,13,paper);stroke([-30,26,-25,14,-12,7,0,17,12,7,25,14,30,26,-30,26],paper,5)}
if(i===4){for(let s of [-1,1]){stroke([-26,32*s,26,32*s],paper,5);stroke([-21,30*s,-18,16*s,0,0,18,16*s,21,30*s],paper,4)}star(0,20,8,paper)}
if(i===5){circle(14,-18,9,paper);stroke([-35,18,-12,-15,10,15,21,0,35,18,-35,18],paper,5);stroke([-19,29,19,29],paper,4)}
c.restore()}
let st=i<3&&stake!=='',limit=st?548:721
txt(name,217,i===2?111:106,i===2?80:90,limit,i===2?paper:ink)
caps(nature,221,157,31,limit,i===2?'#93d6e7':accent)
if(st){txt(stake,869,100,62,128,i===2?'#93d6e7':accent,'center');caps('Min Aura',869,142,24,151,i===2?paper:ink,'center')}
else{star(906,89,23,accent);star(935,66,8,accent)}
editionLabel()
function rule(h,t,y){
if(!h&&!t)return
let rows,size=39
for(;size>=24;size--){
rows=[[]];let w=0
for(let [words,weight,col] of [[h+(h&&t?'  ·':''),'bold',accent],[t,'normal',ink]]){
if(!words)continue
for(let word of words.split(/\s+/)){let f=weight+' '+size+'px Lora,Georgia,serif';c.font=f;let len=c.measureText(word).width
if(w+len>858&&w){rows.push([]);w=0}
rows.at(-1).push([word,len,f,col]);w+=len+size*.26}}
if(rows.length<=2)break}
if(size<24)ok=false
rows.slice(0,2).forEach((line,j)=>{let x=70;for(let [word,len,f,col] of line){txt(word,x,y+j*(size+10),size,858,col,'left',f);x+=len+size*.26}})}
rule(move,effect,1094);rule(second,more,1211)
rect(0,i===2?1296:1310,1000,104,z?accent:'#201e24')
let f=z?ink:'#fff0d7';if(z)f=paper
caps('I N S O M N I A',63,i===2?1346:1365,24,225,f)
caps(serial,937,i===2?1346:1365,24,178,f,'right')
txt(meta,516,i===2?1347:1366,29,415,f,'center','italic 29px Lora,Georgia,serif')
if(i===2){
c.save();c.beginPath();c.rect(0,0,1000,1400);c.roundRect(24,24,952,1352,46);c.fillStyle='#92979b';c.fill('evenodd')
c.beginPath();c.roundRect(24,24,952,1352,46);c.strokeStyle='#656b70';c.lineWidth=3;c.stroke()
c.beginPath();c.roundRect(0,0,1000,1400,70);c.rect(0,0,1000,1400);c.clip('evenodd');c.clearRect(0,0,1000,1400);c.restore()
}
return ok}
function guide(cv,i){let c=cv.getContext('2d');c.save();c.globalCompositeOperation='destination-over';c.fillStyle=i===1?'#15141d':'#fff0d7';c.fillRect(0,0,1000,1400);c.restore();c.fillStyle=colors[i];c.font='bold 32px Arial';c.textAlign='center';c.fillText('DROP ARTWORK',500,577)}
const fields=[
['Somni name','Dream type','First Thought year','Ability or attack','Effect','Origin or second effect','Origin or ability title'],
['Somni name','Dream type','Zeitgeist title','Ability or attack','Effect','Trigger or second effect','Condition or ability title'],
['Somni name','Dream type','Epithet or minimum stake','Attack or power','Effect','Second effect or lore','Second attack or label'],
['Character name','Affiliation','Role','Skill','Effect','Play condition or second effect','Condition or skill title'],
['Era name','Century','Year range','Era rule','Effect','Zeitgeist eligibility','Condition title'],
['Location','World','Region','Location rule','Effect','Second effect or condition','Condition title']]
const defaults=[['','','','Ability','','','Origin'],['','','','Ability','','','Trigger'],['','','','Attack','','','Ability'],['','','','Skill','','','Condition'],['','','','Era rule','','','Zeitgeist'],['','Somnia','','Realm effect','','','Condition']]
fields[2][2]='Epithet'
for(let v of defaults)v.push('','');for(let f of fields)f.push('Minimum Aura (optional)','Collector number')
const examples=[
['Skip','Daydream','Prehistory','Make Believe','As long as Skip believes it, the air carries him like water.','A ripple scattered the clouds on the lake. One fish stayed in the sky.','Origin','10','FT  ·  016'],
['Andor','Hallucination  /  Wonder','The Indivisible','One Wingbeat','Andor shields an ally and strikes across the arena in a single pass.','Both sides of the crowd chant different names in the same rhythm.','Trigger','30','ZG  ·  001'],
['Skip','Daydream','The Sky Swimmer','Make Believe','As long as Skip believes it, the air carries him like water.','Skip dives beneath a wave and rises out of a cloud.','Sky Dive','10','BA  ·  016'],
['Iris Vale','Tournament coach','North Pier Club','Read the Room','Iris hears a shift in the crowd before a Somni transforms.','“I stopped timing the fighters. Now I time the silence.”','','','HU  ·  001'],
['Electric Dawn','20th century','1901 – 2000 CE','Set the Year','Choose a year within this century for the next battle.','Check which Somni held the crowd’s attention that year.','Zeitgeist','','CE  ·  020'],
['Rising Falls','Somnia','Cloudwater Basin','Reverse Current','Water rises here. A paper boat can carry a dreamer into the sky.','A Somni that can swim can also fly while the falls are rising.','Updraft','','RE  ·  001']]

