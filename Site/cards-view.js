// Draws the Cards tab with the shared engine. One canvas is reused, so long card lists stay light on phones.
(()=>{
 const E=CardEngine,cv=document.createElement('canvas'),choice={type:'Daydream',era:'Ancient',realm:'Both',length:'Standard'}
 const words={
  Short:['Moves like water.',''],
  Standard:['One or two lines explain what this ability does in a battle.','A second line covers the origin, trigger or extra attack.'],
  Long:['A longer ability takes up more lines here. The label and panel rise together to make room, and the footer stays exactly where it was on every other card.','The second paragraph can grow as well, so a detailed trigger or origin story still fits inside the same frame without smaller lettering.']}
 const labels={basic:['Attack','The Epithet','BA  ·  000'],'genesis':['Origin','Year','GN  ·  000'],zeitgeist:['Trigger','','ZG  ·  000'],distorted:['Event','Year','DS  ·  000']}
 function sampleArt(){ // plain stand-in art, so the frame is easy to read
  const a=document.createElement('canvas');a.width=1000;a.height=1400;const c=a.getContext('2d'),g=c.createLinearGradient(0,0,0,1400)
  g.addColorStop(0,'#26365c');g.addColorStop(.7,'#5c7199');g.addColorStop(1,'#8393b0');c.fillStyle=g;c.fillRect(0,0,1000,1400)
  c.strokeStyle='#ffffff3a';c.lineWidth=3;for(let r=90;r<1000;r+=90){c.beginPath();c.arc(500,560,r,0,7);c.stroke()}
  c.fillStyle='#ffffffcc';c.font='bold 44px Lora';c.textAlign='center';c.fillText('Card art',500,575);return a}
 function sampleFigure(){ // stand-in character on a clear background
  const a=document.createElement('canvas');a.width=952;a.height=932;const c=a.getContext('2d')
  c.fillStyle='#1b1620';c.beginPath();c.arc(476,400,130,0,7);c.fill();c.beginPath();c.ellipse(476,790,250,250,0,Math.PI,0);c.fill()
  c.fillStyle='#ffffffd0';c.font='bold 40px Lora';c.textAlign='center';c.fillText('Character',476,700);return a}
 let blank,figure
 async function job(btn){
  if(btn.dataset.card){
   const o=cardSet.find(x=>x.id===btn.dataset.card),{fit,...crop}=o.crop||{}
   return [E.index(o.template),{v:E.values(o),mode:fit,framed:!o.fullArt,flat:o.character,era:btn.dataset.tag,realm:btn.dataset.place,special:o.template==='distorted'?'distorted':o.special,from:o.from,through:btn.dataset.through,scene:o.scene?await E.picture(o.scene):null,low:o.low,ink:o.ink,...crop},await E.picture(o.art),'Insomnia-'+o.id]}
  const [,id,variant]=btn.dataset.template.match(/^(.*?)(?:-(full|novelty|mythic))?$/),framed=variant!=='full'&&id!=='distorted',[second,title,serial]=labels[id],[text,text2]=words[choice.length]
  return [E.index(id),{v:['Name',choice.type,title,'Ability',text,text2,text2?second:'','10',serial],mode:'cover',framed,flat:id==='basic',era:choice.era,realm:choice.realm,special:id==='distorted'?id:variant,from:choice.type==='Wonder'?'Daydream':'Wonder'},id==='basic'?figure||=sampleFigure():blank||=sampleArt(),'Insomnia-template-'+btn.dataset.template]}
 let queue=E.fonts()
 const waiting=new Set()
 function render(btn){
  if(waiting.has(btn))return queue // a queued redraw already picks up the latest choice
  waiting.add(btn)
  queue=queue.then(async()=>{
   waiting.delete(btn)
   const [i,d,art,file]=await job(btn),ok=E.draw(cv,i,d,art)
   const blob=await new Promise(r=>cv.toBlob(r)),img=btn.querySelector('img')
   if(btn.dataset.url)URL.revokeObjectURL(btn.dataset.url)
   img.src=btn.dataset.url=URL.createObjectURL(blob);btn.dataset.name=file+'.png'
   const warn=btn.parentNode.querySelector('.warn');if(warn)warn.hidden=ok
  }).catch(e=>console.error('Card failed to draw',btn.dataset,e))
  return queue}
 const seen=new IntersectionObserver(list=>list.forEach(x=>{if(x.isIntersecting){seen.unobserve(x.target);render(x.target)}}),{rootMargin:'600px'})
 all('.shot').forEach(b=>{seen.observe(b);b.onclick=async()=>{
  if(!b.dataset.url){seen.unobserve(b);await render(b);if(!b.dataset.url)return} // tapped before it was drawn
  const large=viewer.querySelector('img'),link=viewer.querySelector('a'),label=b.querySelector('img').alt
  large.src=link.href=b.dataset.url;large.alt=label;large.className='';large.style.background='';link.download=b.dataset.name
  viewer.querySelector('strong').textContent=label;viewer.showModal()}})
 const tabs=[...all('[role=tab]')],panel=t=>document.getElementById(t.getAttribute('aria-controls'))
 const pick=(t,focus)=>{tabs.forEach(x=>{const on=x===t;x.setAttribute('aria-selected',on);x.tabIndex=on?0:-1;panel(x).hidden=!on});if(focus)t.focus();try{sessionStorage.setItem('edition',t.id)}catch{}}
 tabs.forEach((t,n)=>{t.onclick=()=>pick(t);t.onkeydown=e=>{const step={ArrowRight:1,ArrowLeft:-1}[e.key];if(step)pick(tabs[(n+step+tabs.length)%tabs.length],true)}})
 try{const last=document.getElementById(sessionStorage.getItem('edition'));if(last)pick(last)}catch{}
 for(const key of ['type','era','realm','length'])all('[data-'+key+']').forEach(b=>b.onclick=()=>{
  choice[key]=b.dataset[key]
  all('[data-'+key+']').forEach(x=>x.setAttribute('aria-pressed',x===b))
  all('[data-template]').forEach(t=>{seen.unobserve(t);render(t)})})
})()
