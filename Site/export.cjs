const fs=require('node:fs'),vm=require('node:vm')
const read=f=>fs.readFileSync(f,'utf8')
function render(){
 const image=(key,name)=>`<img src="assets/${key}.webp" alt="${name}">`
 function forms(o){
  const art=illustrations(o)
  if(!art.length)return ''
  return `<div class="forms">${art.map(v=>`<button class="study" data-file="${v.key}">${image(v.key,o.name+' · '+v.label)}<span>${v.label}</span></button>`).join('')}</div>`
 }
 function cards(o){
  if(!o.cards.length)return ''
  return `<section class="cards"><div class="bar"><h2>Cards <small>· ${o.cards.length}</small></h2>${o.cards.length>1?'<div class="enhanced"><button data-step="-1" aria-label="Previous card">←</button><button data-step="1" aria-label="Next card">→</button></div>':''}</div>
  <div class="rail" role="region" tabindex="0" aria-label="${o.name} card carousel">${o.cards.map(c=>`<button class="card" data-file="${c.file}">${image(c.file,o.name+' · '+c.type+(c.file.endsWith('-2')?' II':''))}<span>${c.type}${c.file.endsWith('-2')?' II':''}</span></button>`).join('')}</div>
  ${o.cards.some(c=>c.type==='Prototype')?'<p class="note">Prototype stats are retired.</p>':''}</section>`
 }
 function facts(o){
  const date=dateOf(o.id)
  return `<div class="facts"><div><small>Type</small>${types(o)}</div><div><small>First Thought</small><b>${date.label}</b><span class="note">Draft · ${date.source}</span></div></div>`
 }
 function bio(o){
  const [a,b]=o.power.split(' • '),origin=origins.find(x=>x.id===o.id)
  return `<div class="bio"><h2>Abilities</h2><p>${b?'<strong>'+a+'</strong> · '+b:a}</p>
  ${records(o.id).map(([kind,title,description])=>`<p><small>${kind} · ${title}</small><br>${description}</p>`).join('')}
  <h2>Story</h2><p>${o.bio}</p>${o.seed?'<blockquote>'+o.seed+'</blockquote>':''}
  <p><small>Origin</small> &nbsp; ${origin?.dream||o.dream}</p><p><small>Aura</small> &nbsp; ${o.fuel}</p></div>`
 }
 const roster=leads.map(o=>`<a class="member" href="#somni/${o.id}"><span class="sprite">${image(o.id,'')}</span><span><b>${o.name}</b><span>${o.title}</span></span><i>›</i></a>`).join('')
 const profiles=leads.map(o=>`<article class="page profile" id="somni/${o.id}"><a class="back" href="#somni">← Back to Somni</a><div class="heading"><h1>${o.name}</h1><em>${o.title}</em></div>${forms(o)}${facts(o)}${bio(o)}${cards(o)}</article>`)
 const notes=reserve.map(o=>`<details class="idea" data-group="Character sketches"><summary><b>${o.name}</b><span>${o.dream}</span></summary><div class="detail"><small>Character sketch · ${o.title}</small>${forms(o)}${facts(o)}${bio(o)}${cards(o)}</div></details>`).join('')
 const groups=[...new Set(origins.map(o=>o.group))]
 const sheet=groups.map(group=>`<section class="group"><h2>${group}</h2>${origins.filter(o=>o.group===group).map(o=>`<details class="idea" data-group="${group}"><summary><b>${o.name}</b><span>${o.dream}</span></summary><div class="detail">${types(o)}${originBody(o)}${mainIds.includes(o.id)?'<p><a href="#somni/'+o.id+'">Meet '+o.name+' →</a></p>':''}</div></details>`).join('')}</section>`).join('')
 const ideas=`<section id="ideas" class="page"><small>Inspiration sheet</small><h1>Somni Ideas</h1><p>100 dream tropes and human experiences, plus ${reserve.length} character sketches outside the main cast.</p><div class="filters enhanced"><input type="search" placeholder="Search dreams, names, triggers…" aria-label="Search ideas"><select aria-label="Idea group"><option value="">All ideas</option>${[...groups,'Character sketches'].map(k=>'<option>'+k+'</option>').join('')}</select></div><p id="empty" hidden>No matching ideas.</p>${sheet}<section class="group"><h2>Character sketches</h2>${notes}</section></section>`
 const lore=`<section id="lore" class="page">${world}</section><section id="game" class="page">${game}</section><section id="brand" class="page">${brandPage}</section>`
 const home=`<section class="page" id="somni"><div class="bar"><h1>Somni</h1><small>Story cast &nbsp; / &nbsp; ${leads.length}</small></div><div class="roster">${roster}</div></section>`
 const parts={somni:home,ideas,...Object.fromEntries(leads.map((o,i)=>['somni/'+o.id,profiles[i]])),lore:'<section id="lore" class="page">'+world+'</section>',game:'<section id="game" class="page">'+game+'</section>',brand:'<section id="brand" class="page">'+brandPage+'</section>'}
 return {parts,content:profiles.join('')+ideas+lore+home,album:leads.map(o=>`<article><h2>${o.name}</h2>${forms(o).replaceAll('<button','<div').replaceAll('</button>','</div>')}${facts(o)}</article>`).join('')}
}
const {content,album,parts}=vm.runInNewContext(['cast','roster','chronology','atlas','forms','timeline','lore','game','brand'].map(k=>read(k+'.js')).join('\n')+'\n;('+render.toString()+')()',{palette:JSON.parse(read('brand/palette.json'))})
const html=read('template.html').replace('<!--content-->',()=>content)
function embed(s){
 const mime={webp:'image/webp',png:'image/png',svg:'image/svg+xml',json:'application/json'}
 return s.replace(/(src|href)="((?:assets|brand)\/[^"]+\.(webp|png|svg|json))"/g,(_,attr,file,ext)=>attr+'="data:'+mime[ext]+';base64,'+fs.readFileSync(file).toString('base64')+'"')
}
const pathFor=id=>id==='somni'?'index.html':id.replace('/','-')+'.html'
for(const [id,part] of Object.entries(parts)){
 const nav=id.split('/')[0]
 const page=read('template.html').replace('<!--content-->',()=>part)
  .replace('</nav>', ['somni','brand'].includes(id)?'<a href="studio.html" target="_blank">STUDIO ↗</a></nav>':'</nav>')
  .replace('<body>','<body class="individual">')
  .replace('<title>INSOMNIA • Five-tab edition</title>','<title>'+part.match(/<h1>(.*?)<\/h1>/)[1]+' · INSOMNIA</title>')
  .replace('<a href="#'+nav+'">','<a aria-current="page" href="#'+nav+'">')
  .replace(/href="#([^"]+)"/g,(_,key)=>{
   if(!parts[key])throw Error('Unknown page '+key)
   return 'href="'+pathFor(key)+'"'
  })
 fs.writeFileSync(pathFor(id),page)
}
fs.writeFileSync('Insomnia-Reader.html',embed(html.replace('<link rel="stylesheet" href="style.css">',()=>'<style>'+read('style.css')+'</style>').replace('<script src="app.js"></script>',()=>'<script>'+read('app.js')+'</script>')))
fs.writeFileSync('Somni-Forms.html',embed(`<!doctype html><html lang="en"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Insomnia · Story cast</title><style>${read('style.css')}article{break-inside:avoid;margin:40px 0}.study{cursor:default}</style><main><small>Insomnia / Character studies</small><h1>Story cast</h1>${album}</main></html>`))
