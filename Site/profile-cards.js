// Cards carousel at the bottom of a Somni page. Draws each card from cards.js with the shared engine, the way the Cards tab shows it framed.
(()=>{
 const E=CardEngine,cv=document.createElement('canvas'),viewer=document.querySelector('dialog'),btns=[...document.querySelectorAll('.deck [data-card]')]
 if(!btns.length)return
 async function job(btn){
  const o=cardSet.find(x=>x.id===btn.dataset.card),full=o.template==='distorted',own=o.template==='genesis'&&o.poster
  const {fit,art:painting,title,...crop}=own?{fit:'cover',art:own,yearBehind:true}:full?o.crop||{}:{fit:o.crop?.fit,...(o.window||(o.fullArt?{}:o.crop))}
  return [E.index(o.template),{v:E.values(title?{...o,title}:o),mode:fit,framed:!full,holo:false,sub:btn.dataset.sub,dice:o.dice,power:o.power,flat:o.character&&!own,float:o.float,era:btn.dataset.tag,realm:btn.dataset.place,special:o.template==='distorted'?'distorted':o.special,from:o.from,through:btn.dataset.through,scene:o.scene?await E.picture(o.scene):null,lineArt:o.lineArt,...crop},o.art?await E.picture(painting||o.art):null,'Insomnia-'+o.id]}
 let queue=E.fonts()
 const render=btn=>queue=queue.then(async()=>{
  if(btn.dataset.url)return
  const [i,d,art,file]=await job(btn);E.draw(cv,i,d,art)
  const blob=await new Promise(r=>cv.toBlob(r));btn.querySelector('img').src=btn.dataset.url=URL.createObjectURL(blob);btn.dataset.name=file+'.png'
 }).catch(e=>console.error('Card failed to draw',btn.dataset.card,e))
 const seen=new IntersectionObserver(list=>list.forEach(x=>{if(x.isIntersecting){seen.unobserve(x.target);render(x.target)}}),{rootMargin:'400px'})
 btns.forEach(b=>{seen.observe(b);b.addEventListener('click',async()=>{
  if(!b.dataset.url){seen.unobserve(b);await render(b);if(!b.dataset.url)return}
  const large=viewer.querySelector('img'),link=viewer.querySelector('a'),label=b.querySelector('img').alt
  large.src=link.href=b.dataset.url;large.alt=label;large.className='';link.download=b.dataset.name
  viewer.querySelector('strong').textContent=label;viewer.showModal();HiRes.link(link,()=>job(b),b.dataset.url,large)})})
})()
