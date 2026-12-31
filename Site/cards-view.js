// Draws the Cards tab with the shared engine. One canvas is reused, so long card lists stay light on phones.
(()=>{
 const E=CardEngine,cv=document.createElement('canvas'),choice={type:'Daydream',era:'Ancient',realm:'Both',length:'Standard',finish:'Framed'}
 // Basics are always framed. A Genesis has its year behind it, or a painted scene as the rare full art. Zeitgeists come both ways.
 const FINISHES={basic:['Framed','Foil'],genesis:['Framed','Foil','Full art','Full-art foil'],zeitgeist:['Framed','Foil','Full art','Full-art foil']}
 const finishOf=id=>{const has=FINISHES[id];return !has?'':has.includes(choice.finish)?choice.finish:has[/foil/i.test(choice.finish)?1:0]}
 const words={
  Short:['Moves like water.',''],
  Standard:['One or two lines explain what this ability does in a battle.','A second line covers the origin, trigger or extra attack.'],
  Long:['A longer ability takes up more lines here. The label and panel rise together to make room, and the footer stays exactly where it was on every other card.','The second paragraph can grow as well, so a detailed trigger or origin story still fits inside the same frame without smaller lettering.']}
 const labels={basic:['Attack','The Epithet','000 / 000'],'genesis':['Origin','1,500 BCE','000 / 000'],zeitgeist:['Trigger','','000 / 000'],distorted:['Event','Year','000 / 000'],human:['','Club','000 / 000']}
 // Era and Region follow the choices above. Both realms shows Somnia.
 const world={era:()=>[choice.era,choice.era,'Years'],region:()=>{const r=choice.realm==='Earth'?'Earth':'Somnia';return [r,r,'What it is']},catalyst:()=>['Name','Event','Who becomes Z']}
 function sampleArt(){ // plain stand-in art, so the frame is easy to read
  const a=document.createElement('canvas');a.width=1000;a.height=1400;const c=a.getContext('2d'),g=c.createLinearGradient(0,0,0,1400)
  g.addColorStop(0,'#26365c');g.addColorStop(.7,'#5c7199');g.addColorStop(1,'#8393b0');c.fillStyle=g;c.fillRect(0,0,1000,1400)
  c.strokeStyle='#ffffff3a';c.lineWidth=3;for(let r=90;r<1000;r+=90){c.beginPath();c.arc(500,560,r,0,7);c.stroke()}
  c.fillStyle='#ffffffcc';c.font='bold 44px Lora';c.textAlign='center';c.fillText('Card art',500,575);return a}
 let blank
 async function job(btn){
  if(btn.dataset.card){
   const o=cardSet.find(x=>x.id===btn.dataset.card),somni=E.index(o.template)<3,finish=finishOf(o.template),foil=/foil/i.test(finish),full=o.template==='distorted'||/^Full/.test(finish)&&!!(o.fullArt||o.painted),scene=full&&o.painted,own=!scene&&o.poster,{fit,art:painting,title,...crop}=own?{fit:'cover',art:own,yearBehind:true}:scene?{fit:'cover',...o.painted}:full?o.crop||{}:{fit:o.crop?.fit,...(o.window||(o.fullArt?{}:o.crop))}
   return [E.index(o.template),{v:E.values(title?{...o,title}:o),mode:fit,framed:!full,holo:somni&&foil,sub:btn.dataset.sub,dice:o.dice,power:o.power,flat:o.character&&!scene&&!own,float:o.float,era:btn.dataset.tag,realm:btn.dataset.place,special:o.template==='distorted'?'distorted':o.special,from:o.from,through:btn.dataset.through,scene:o.scene?await E.picture(o.scene):null,lineArt:o.lineArt,...crop},o.art?await E.picture(painting||o.art):null,'Insomnia-'+o.id+(full?'-full-art':'')+(somni&&foil?'-foil':'')]}
  if(world[btn.dataset.template])return [E.index(btn.dataset.template),{v:[...world[btn.dataset.template](),'','','','','','000 / 000',choice.era+' Base Set']},null,'Insomnia-template-'+btn.dataset.template]
  const [,id,variant]=btn.dataset.template.match(/^(.*?)(?:-(full|holo|novelty|mythic))?$/),framed=variant!=='full'&&id!=='distorted',[second,title,serial]=labels[id],[text,text2]=words[choice.length]
  return [E.index(id),{v:['Name',id==='human'?'Role':choice.type,title,'Ability',text,text2,text2?second:'','10',serial,choice.era+' Base Set'],mode:'cover',framed,holo:variant==='holo',sub:'The Epithet',power:[3,4],era:choice.era,realm:choice.realm,lineArt:false,special:id==='distorted'?id:E.SPECIAL[variant]?variant:'',from:choice.type==='Wonder'?'Daydream':'Wonder',flat:id==='genesis',backdrop:true},id==='genesis'?null:blank||=sampleArt(),'Insomnia-template-'+btn.dataset.template]}
 let queue=E.fonts()
 const waiting=new Set()
 function render(btn){
  if(waiting.has(btn))return queue // a queued redraw already picks up the latest choice
  waiting.add(btn)
  queue=queue.then(async()=>{
   waiting.delete(btn)
   if(!btn.offsetParent){seen.unobserve(btn);seen.observe(btn);return} // on a tab you left: draw it when you come back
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
  viewer.querySelector('strong').textContent=label;viewer.showModal();HiRes.link(link,()=>job(b),b.dataset.url,large)}})
 const tabs=[...all('[role=tab]')],panel=t=>document.getElementById(t.getAttribute('aria-controls'))
 const finishBar=document.querySelector('[data-finish]').parentNode
 const syncFinish=t=>{const id=t.id.slice(4),has=FINISHES[id];finishBar.hidden=!has;if(has)all('[data-finish]').forEach(b=>{b.hidden=!has.includes(b.dataset.finish);if(b.dataset.finish==='Framed')b.textContent=id==='genesis'?'Standard':'Framed';b.setAttribute('aria-pressed',b.dataset.finish===finishOf(id))})}
 const pick=(t,focus)=>{tabs.forEach(x=>{const on=x===t;x.setAttribute('aria-selected',on);x.tabIndex=on?0:-1;panel(x).hidden=!on});syncFinish(t);if(focus)t.focus();try{sessionStorage.setItem('edition',t.id)}catch{}}
 tabs.forEach((t,n)=>{t.onclick=()=>pick(t);t.onkeydown=e=>{const step={ArrowRight:1,ArrowLeft:-1}[e.key];if(step)pick(tabs[(n+step+tabs.length)%tabs.length],true)}})
 try{const last=document.getElementById(sessionStorage.getItem('edition'));if(last)pick(last)}catch{}
 // Finish switch. Each edition offers only the finishes it is printed in. Full art shows only the cards that have it.
 all('[data-finish]').forEach(b=>b.onclick=()=>{
  choice.finish=b.dataset.finish
  syncFinish(tabs.find(t=>t.getAttribute('aria-selected')==='true'))
  const open=f=>!f.hidden
  all('#set-zeitgeist figure,#set-genesis figure').forEach(f=>f.hidden=/^Full/.test(choice.finish)&&!f.hasAttribute('data-full'))
  all('#library .chapter').forEach(d=>d.hidden=![...d.querySelectorAll('figure')].some(open))
  tabs.forEach(t=>{const n=[...panel(t).querySelectorAll('figure')].filter(f=>open(f)&&!f.closest('.chapter')).length;t.querySelector('small').textContent=n;panel(t).querySelector('.none').hidden=n>0})
  all('[data-card]').forEach(t=>{seen.unobserve(t);seen.observe(t)})}) // redraws each card as it comes into view
 // Packs print-size cards into one ZIP: the open edition, or every card. Uses the finish picked above.
 const pack=document.querySelector('.pack'),status=pack.querySelector('p'),save=pack.querySelector('a'),packers=[...pack.querySelectorAll('button')]
 let packed
 packers.forEach(b=>b.onclick=async()=>{
  const tab=tabs.find(t=>t.getAttribute('aria-selected')==='true'),one=b.dataset.pack==='edition',finish=choice.finish
  const cards=[...(one?panel(tab):document.getElementById('library')).querySelectorAll('[data-card]')].filter(c=>!one||!c.closest('figure').hidden)
  if(!cards.length){status.textContent='No cards in this edition have that finish.';return}
  const files=[],failed=[];packers.forEach(x=>x.disabled=true);save.hidden=true;if(packed)URL.revokeObjectURL(packed)
  for(const [n,c] of cards.entries()){
   status.textContent=`Drawing card ${n+1} of ${cards.length}. Keep this page open.`
   try{const now=choice.finish;choice.finish=finish;const ready=job(c);choice.finish=now;const [i,d,art,name]=await ready;files.push([name+'.png',await HiRes.png(i,d,art)])}catch(e){console.error(e);failed.push(c.querySelector('img').alt)}}
  try{const z=await HiRes.zip(files);save.href=packed=URL.createObjectURL(z);save.download=`Insomnia-${one?tab.id.slice(4):'all'}-cards.zip`;save.textContent=`Save ZIP · ${Math.max(1,Math.round(z.size/1e6))} MB`;save.hidden=false
   status.textContent=`${files.length} cards ready.`+(failed.length?` Could not draw: ${failed.join(', ')}.`:'')}
  catch(e){console.error(e);status.textContent='This device ran out of room. Try one edition at a time.'}
  packers.forEach(x=>x.disabled=false)})
 for(const key of ['type','era','realm','length'])all('[data-'+key+']').forEach(b=>b.onclick=()=>{
  choice[key]=b.dataset[key]
  all('[data-'+key+']').forEach(x=>x.setAttribute('aria-pressed',x===b))
  all('[data-template]').forEach(t=>{seen.unobserve(t);render(t)})})
})()
