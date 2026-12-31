// Character sheets on the Somni page. Drawn here from the live cast, so a new or changed character shows up by itself.
(()=>{
 const load=src=>new Promise((ok,no)=>{const i=new Image();i.onload=()=>ok(i);i.onerror=()=>no(Error('Missing '+src));i.src=src})
 // Trims the empty space around a cut-out
 function trim(img){
  const k=Math.min(1,700/Math.max(img.width,img.height)),v=document.createElement('canvas');v.width=Math.ceil(img.width*k);v.height=Math.ceil(img.height*k)
  const c=v.getContext('2d',{willReadFrequently:true});c.drawImage(img,0,0,v.width,v.height)
  const d=c.getImageData(0,0,v.width,v.height).data;let l=v.width,t=v.height,r=0,b=0
  for(let y=0;y<v.height;y++)for(let x=0;x<v.width;x++)if(d[(y*v.width+x)*4+3]>16){if(x<l)l=x;if(x>r)r=x;if(y<t)t=y;if(y>b)b=y}
  return [l/k,t/k,(r-l+1)/k,(b-t+1)/k]
 }
 // Every Somni is one column: Basic on top, Zeitgeist below. Picks the row length that leaves the fewest gaps.
 const columns=n=>[5,6,7].reduce((a,b)=>Math.ceil(n/b)*b-n<Math.ceil(n/a)*a-n?b:a)
 async function draw(fig){
  const list=JSON.parse(fig.dataset.sheet),pixel=fig.dataset.kind==='pixel',n=columns(list.length),rows=Math.ceil(list.length/n)
  const C=pixel?384:520,L=pixel?0:58,G=pixel?36:20,v=document.createElement('canvas');v.width=n*(C+G)+G;v.height=rows*2*(C+L+G)+G
  const c=v.getContext('2d');c.fillStyle='#fff';c.fillRect(0,0,v.width,v.height)
  if(!pixel){try{const f=new FontFace('Sheet Name','url(fonts/Archivo-Year.ttf)');document.fonts.add(await f.load())}catch{}}
  for(const [i,o] of list.entries())for(const [z,src] of o.art.entries()){
   const img=await load(src),x=G+i%n*(C+G),y=G+(Math.floor(i/n)*2+z)*(C+L+G)
   if(pixel){c.imageSmoothingEnabled=false;const k=Math.floor(C/img.width);c.drawImage(img,x+(C-img.width*k)/2,y+(C-img.height*k)/2,img.width*k,img.height*k);continue}
   c.fillStyle='#e8e8e8';c.fillRect(x,y,C,C+L);c.imageSmoothingQuality='high'
   const [sx,sy,sw,sh]=trim(img),k=Math.min((C-32)/sw,(C-32)/sh);c.drawImage(img,sx,sy,sw,sh,x+(C-sw*k)/2,y+(C-sh*k)/2,sw*k,sh*k)
   c.fillStyle='#111';c.font='30px "Sheet Name",Arial Black,sans-serif';c.textAlign='center';c.textBaseline='middle';c.fillText(o.name.toUpperCase()+(z?' Z':''),x+C/2,y+C+L*.36)
  }
  const blob=await new Promise(ok=>v.toBlob(ok,'image/png')),url=URL.createObjectURL(blob),save=fig.querySelector('a')
  v.width=v.height=0
  fig.querySelector('img').src=save.href=url;save.hidden=false;fig.classList.add('done')
 }
 const go=async figs=>{for(const f of figs)await draw(f).catch(e=>{console.error(e);f.classList.add('failed')})} // one at a time, easy on a phone
 const box=document.querySelector('.sheets');if(!box)return
 const figs=[...box.querySelectorAll('[data-sheet]')]
 new IntersectionObserver((e,o)=>{if(e.some(x=>x.isIntersecting)){o.disconnect();go(figs)}},{rootMargin:'600px'}).observe(box)
})()
