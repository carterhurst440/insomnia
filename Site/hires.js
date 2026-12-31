// Print-size cards. Runs a second copy of the card engine on canvases that hold twice the pixels, so lettering, borders and art are redrawn sharp, not stretched.
// The engine itself does not know: it still thinks in 1000 x 1400.
const HiRes=(()=>{
 const S=2,P=CanvasRenderingContext2D.prototype,own=(o,k)=>Object.getOwnPropertyDescriptor(o,k),size={width:own(HTMLCanvasElement.prototype,'width'),height:own(HTMLCanvasElement.prototype,'height')}
 let made=[]
 function canvas(){
  const v=document.createElement('canvas'),dims={width:300,height:150};let c;made.push(v);v.hi=true
  const base=()=>c&&P.setTransform.call(c,S,0,0,S,0,0)
  for(const k in dims)Object.defineProperty(v,k,{get:()=>dims[k],set:n=>{dims[k]=Math.floor(n);size[k].set.call(v,dims[k]*S);base()}})
  v.free=()=>{size.width.set.call(v,0);size.height.set.call(v,0)}
  v.getContext=(type,o)=>{
   if(c)return c
   for(const k in dims)size[k].set.call(v,dims[k]*S)
   c=HTMLCanvasElement.prototype.getContext.call(v,type,o);base()
   const plain=(w,h)=>{const t=document.createElement('canvas');t.width=w;t.height=h;return t}
   c.setTransform=(...m)=>{P.setTransform.call(c,new DOMMatrix([S,0,0,S,0,0]).multiply(m.length>1?new DOMMatrix(m):new DOMMatrix(m[0]?[m[0].a,m[0].b,m[0].c,m[0].d,m[0].e,m[0].f]:[1,0,0,1,0,0])))}
   c.resetTransform=()=>base()
   c.getTransform=()=>new DOMMatrix([1/S,0,0,1/S,0,0]).multiply(P.getTransform.call(c))
   c.drawImage=(img,...a)=>{
    if(!img.hi)return P.drawImage.call(c,img,...a)
    if(a.length===2)a.push(img.width,img.height)
    else if(a.length===8)for(let i=0;i<4;i++)a[i]*=S
    P.drawImage.call(c,img,...a)}
   c.getImageData=(x,y,w,h)=>{const t=plain(w,h),q=t.getContext('2d',{willReadFrequently:true});q.drawImage(v,x*S,y*S,w*S,h*S,0,0,w,h);return q.getImageData(0,0,w,h)}
   c.putImageData=(d,x,y)=>{const t=plain(d.width,d.height);t.getContext('2d').putImageData(d,0,0);c.save();base();c.globalAlpha=1;c.globalCompositeOperation='source-over';c.clearRect(x,y,d.width,d.height);P.drawImage.call(c,t,x,y);c.restore()}
   c.createPattern=(img,r)=>{const p=P.createPattern.call(c,img,r);if(img.hi)p.setTransform(new DOMMatrix([1/S,0,0,1/S,0,0]));return p}
   for(const k of ['shadowBlur','shadowOffsetX','shadowOffsetY']){const d=own(P,k);Object.defineProperty(c,k,{get:()=>d.get.call(c)/S,set:n=>d.set.call(c,n*S)})}
   return c}
  return v}
 const page=new Proxy(document,{get:(d,k)=>k==='createElement'?t=>t==='canvas'?canvas():d.createElement(t):typeof d[k]==='function'?d[k].bind(d):d[k]})
 let source,line=Promise.resolve()
 // One card at a time. Each gets a fresh engine, and every canvas is emptied afterward, so a phone never runs out of room.
 const png=(i,d,art)=>line=line.catch(()=>{}).then(async()=>{
  source||=await(await fetch(document.querySelector('script[src^="card-engine.js"]').src)).text()
  const E=new Function('document',source+'\n;return CardEngine')(page),cv=canvas()
  try{await E.fonts();E.draw(cv,i,d,art);const b=await new Promise(r=>HTMLCanvasElement.prototype.toBlob.call(cv,r,'image/png'));if(!b)throw Error('Not enough memory');return b}
  finally{made.forEach(v=>v.free());made=[]}})
 // Viewer link: shows a wait note, then saves the print-size card. The picture on screen is swapped too, so press-and-hold saves the same file. Falls back to the screen version if a device cannot draw it.
 let turn=0
 async function link(a,job,screenUrl,view){
  const me=++turn;a.textContent='Preparing…';a.setAttribute('aria-disabled','true');a.removeAttribute('href')
  if(a.dataset.big){URL.revokeObjectURL(a.dataset.big);delete a.dataset.big}
  let url=screenUrl;try{const [i,d,art]=await job();if(me!==turn)return;url=URL.createObjectURL(await png(i,d,art));if(me!==turn)return URL.revokeObjectURL(url);a.dataset.big=url;if(view)view.src=url}catch(e){console.error(e)}
  if(me!==turn)return;a.href=url;a.textContent='Download';a.removeAttribute('aria-disabled')}
 const reset=a=>{turn++;a.textContent='Download';a.removeAttribute('aria-disabled')}
 // Plain ZIP without compression. PNGs are already compressed.
 const table=Array.from({length:256},(_,n)=>{for(let k=0;k<8;k++)n=n&1?0xEDB88320^n>>>1:n>>>1;return n>>>0})
 async function zip(files){
  const parts=[],index=[],text=new TextEncoder();let at=0,dir=0
  for(const [name,blob] of files){
   const b=new Uint8Array(await blob.arrayBuffer());let crc=~0;for(let i=0;i<b.length;i++)crc=table[(crc^b[i])&255]^crc>>>8;crc=~crc>>>0
   const n=text.encode(name),h=new DataView(new ArrayBuffer(30)),e=new DataView(new ArrayBuffer(46))
   h.setUint32(0,0x04034b50,true);h.setUint16(4,20,true);h.setUint16(12,0x21,true);h.setUint32(14,crc,true);h.setUint32(18,b.length,true);h.setUint32(22,b.length,true);h.setUint16(26,n.length,true)
   e.setUint32(0,0x02014b50,true);e.setUint16(4,20,true);e.setUint16(6,20,true);e.setUint16(14,0x21,true);e.setUint32(16,crc,true);e.setUint32(20,b.length,true);e.setUint32(24,b.length,true);e.setUint16(28,n.length,true);e.setUint32(42,at,true)
   parts.push(h.buffer,n,blob);index.push(e.buffer,n);at+=30+n.length+b.length;dir+=46+n.length}
  const z=new DataView(new ArrayBuffer(22));z.setUint32(0,0x06054b50,true);z.setUint16(8,files.length,true);z.setUint16(10,files.length,true);z.setUint32(12,dir,true);z.setUint32(16,at,true)
  return new Blob([...parts,...index,z.buffer],{type:'application/zip'})}
 return {png,link,reset,zip,scale:S}
})()
