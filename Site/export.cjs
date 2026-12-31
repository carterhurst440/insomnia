const fs=require('node:fs'),vm=require('node:vm')
const read=f=>fs.readFileSync(f,'utf8')
function render(){
 const image=(key,name)=>`<img src="assets/${key}.webp" alt="${name}">`
 function forms(o){
  const art=illustrations(o)
  if(!art.length)return ''
  return `<section class="roots"><h2>Root Designs</h2><div class="forms">${art.map(v=>`<button class="study" data-file="${v.key}">${image(v.key,o.name+' · '+v.label)}<span>${v.label}</span></button>`).join('')}</div></section>`
 }
 function sprites(o){ // 64 x 64 pixel sprites: assets/sprites/id.png and id-z.png
  const list=[['','Basic form'],['-z','Zeitgeist']].filter(([z])=>spriteFiles.includes(`${o.id}${z}.png`))
  return list.length?`<section class="roots"><h2>Sprites</h2><div class="forms">${list.map(([z,label])=>`<figure class="pixel"><img src="assets/sprites/${o.id}${z}.png" width="64" height="64" alt="${o.name} · ${label} sprite"><figcaption>${label}</figcaption></figure>`).join('')}</div></section>`:''
 }
 function cards(o){
  if(!o.cards.length)return ''
  return `<section class="cards"><div class="bar"><h2>Card archive <small>· ${o.cards.length}</small></h2>${o.cards.length>1?'<div class="enhanced"><button data-step="-1" aria-label="Previous card">←</button><button data-step="1" aria-label="Next card">→</button></div>':''}</div>
  <div class="rail" role="region" tabindex="0" aria-label="${o.name} card carousel">${o.cards.map(c=>`<button class="card" data-file="${c.file}">${image(c.file,o.name+' · '+c.type+(c.file.endsWith('-2')?' II':''))}<span>${c.type}${c.file.endsWith('-2')?' II':''}</span></button>`).join('')}</div>
  ${o.cards.some(c=>c.type==='Prototype')?'<p class="note">Prototype stats are retired.</p>':''}</section>`
 }
 function deck(o){ // every printed card this Somni appears on, drawn in the browser from cards.js
  const order=['genesis','basic','zeitgeist','distorted'],list=cardSet.filter(x=>somniCard(x)&&cardOwner(x)===o).sort((a,b)=>(a.alternate-b.alternate)||order.indexOf(a.template)-order.indexOf(b.template))
  if(!list.length)return ''
  return `<section class="cards deck"><div class="bar"><h2>Cards <small>· ${list.length}</small></h2>${list.length>1?'<div class="enhanced"><button data-step="-1" aria-label="Previous card">←</button><button data-step="1" aria-label="Next card">→</button></div>':''}</div>
  <div class="rail" role="region" tabindex="0" aria-label="${o.name} cards">${list.map(x=>{const label=x.name+' · '+kindOf(x)+(x.alternate?' · Alternate art':'');return `<button class="card" data-card="${x.id}" data-tag="${eraFor(x)}" data-place="${realmFor(x)}" data-through="${throughFor(x)}" data-sub="${epithetFor(x)}" aria-label="Enlarge ${label}"><img alt="${label}" width="500" height="700"><span>${kindOf(x)}${x.alternate?' · Alt':''}${x.status==='draft'?' <em>draft</em>':''}</span></button>`}).join('')}</div>
  <noscript><p class="note">Cards are drawn in the browser. Turn on JavaScript to see them.</p></noscript></section>`
 }
 function facts(o){
  const date=dateOf(o.id)
  return `<div class="facts"><div><small>Type</small>${types(o)}</div><div><small>Genesis</small><b>${date.label}</b><span class="era">${eraOf(o.id).name}</span>${realms[o.id]?`<span class="era">${realms[o.id]==='Both'?'Somnia and Earth':realms[o.id]+' only'}</span>`:''}<span class="note">Draft · ${date.source}</span></div>${relations(o)}</div>`
 }
 function bio(o){
  const [a,b]=o.power.split(' • '),origin=origins.find(x=>x.id===o.id)
  return `<div class="bio"><h2>Abilities</h2>${(o.abilities||[[a,b]]).map(([a,b])=>`<p>${b?'<strong>'+a+'</strong> · '+b:a}</p>`).join('')}
  ${records(o.id).map(([kind,,description])=>`<p><small>${kind}</small><br>${description}</p>`).join('')}
  ${o.traits?'<h2>Personality</h2><ul>'+o.traits.map(t=>'<li>'+t+'</li>').join('')+'</ul>':''}
  <h2>Story</h2>${o.bio.split('\n').map(t=>t.startsWith('# ')?'<p><small>'+t.slice(2)+'</small></p>':'<p>'+t+'</p>').join('')}${o.seed?'<blockquote>'+o.seed+'</blockquote>':''}
  <p><small>Origin</small> &nbsp; ${origin?.dream||o.dream}</p><p><small>Aura</small> &nbsp; ${o.fuel}</p></div>${fullRecord(o)}`
 }
 const fine=['spore','spore-z','lapse','lapse-z','atom-d'] // drawn on a 96 x 96 canvas, all others on 64 x 64
 const face=(o,z='')=>spriteFiles.includes(o.id+z+'.png')?`<img class="px${fine.includes(o.id+z)?' fine':''}" src="assets/sprites/${o.id}${z}.png" alt="">`:o.noArt?`<img class="typemark" src="brand/${natures[o.nature]}.svg" alt="">`:`<img src="assets/${o.id}.webp" alt="">`
 const roster=leads.map(o=>`<a class="member" href="#somni/${o.id}"><span class="sprite">${face(o)}</span><b>${o.name}</b><small>${o.title}</small></a>`+(spriteFiles.includes(o.id+'-z.png')?`<a class="member z" href="#somni/${o.id}"><span class="sprite">${face(o,'-z')}</span><b>${o.name} Z</b><small>Zeitgeist</small></a>`:'')).join('')
 const profiles=leads.map(o=>`<article class="page profile" id="somni/${o.id}"><a class="back" href="#somni">← Back to Somni</a><div class="heading"><h1>${o.name}</h1><em>${o.title}</em></div>${forms(o)}${sprites(o)}${facts(o)}${bio(o)}${cards(o)}${deck(o)}</article>`)
 const notes=reserve.map(o=>`<details class="idea" data-group="Character sketches"><summary><b>${o.name}</b><span>${o.dream}</span></summary><div class="detail"><small>Character sketch · ${o.title}</small>${forms(o)}${sprites(o)}${facts(o)}${bio(o)}${cards(o)}</div></details>`).join('')
 const groups=[...new Set(origins.map(o=>o.group))]
 const sheet=groups.map(group=>`<section class="group"><h2>${group}</h2>${origins.filter(o=>o.group===group).map(o=>`<details class="idea" data-group="${group}"><summary><b>${o.name}</b><span>${o.dream}</span></summary><div class="detail">${types(o)}${originBody(o)}${mainIds.includes(o.id)?'<p><a href="#somni/'+o.id+'">Meet '+o.name+' →</a></p>':''}</div></details>`).join('')}</section>`).join('')
 const ideas=`<section id="ideas" class="page"><div class="intro"><small>Story and inspiration</small><h1>Ideas</h1></div><nav class="chips" aria-label="Ideas sections"><a href="#lore">Lore</a><a href="#dreams">Dream ideas</a></nav><section id="lore">${world}</section><section id="dreams"><h2>Dream ideas</h2><p>100 dream tropes and human experiences, plus ${reserve.length} character sketches outside the main cast.</p><div class="filters enhanced"><input type="search" placeholder="Search dreams, names, triggers…" aria-label="Search ideas"><select aria-label="Idea group"><option value="">All ideas</option>${[...groups,'Character sketches'].map(k=>'<option>'+k+'</option>').join('')}</select></div><p id="empty" hidden>No matching ideas.</p>${sheet}<section class="group"><h2>Character sketches</h2>${notes}</section></section></section>`
 // Character sheets: the browser draws them from these lists (sheets.js)
 const sheetOf=(kind,title,file,list)=>`<figure data-kind="${kind}" data-sheet='${JSON.stringify(list)}'><button data-preview="${file}" aria-label="Enlarge ${title}"><img alt="${title}"></button><figcaption><b>${title}</b><a class="download" download="${file}" hidden>Download PNG</a></figcaption></figure>`
 const sheets=`<section class="sheets" id="sheets"><h2>Character sheets</h2><div>${sheetOf('art','All characters','Insomnia-Characters.png',leads.filter(o=>illustrations(o).length).map(o=>({name:o.name,art:illustrations(o).map(v=>`assets/${v.key}.webp`)})))}${sheetOf('pixel','All pixel sprites','Insomnia-Sprites.png',leads.map(o=>({name:o.name,art:[o.id,o.id+'-z'].filter(k=>spriteFiles.includes(k+'.png')).map(k=>`assets/sprites/${k}.png`)})).filter(o=>o.art.length).sort((a,b)=>b.art.length-a.art.length))}</div><noscript><p class="note">The sheets are drawn in the browser. Turn on JavaScript to see them.</p></noscript></section>`
 const home=`<section class="page" id="somni"><div class="bar"><h1>Somni</h1><small>Story cast &nbsp; / &nbsp; ${leads.length}</small></div><div class="roster">${roster}</div>${sheets}</section>`
 const page=(id,html)=>'<section id="'+id+'" class="page">'+html+'</section>'
 return {somni:home,ideas,...Object.fromEntries(leads.map((o,i)=>['somni/'+o.id,profiles[i]])),game:page('game',game),brand:page('brand',brandPage),cards:page('cards',cardsPage)}
}
const palette=JSON.parse(read('brand/palette.json'))
const engine=require('./card-engine.js'),cardSet=require('./cards.js')

// Guard the locked design. A bad card or a color mismatch stops the build before it goes live.
const fail=m=>{throw Error('Card check: '+m)}
for(const [name,color] of Object.entries(palette.natures))if(engine.TYPES[name]?.color!==color)fail(name+' color differs between palette.json and card-engine.js')
if(Object.keys(engine.TYPES).length!==Object.keys(palette.natures).length)fail('dream type lists differ')
const ids=new Set()
for(const o of cardSet){
 const at=o.id||o.name||'unnamed card'
 if(!o.id||ids.has(o.id))fail(at+' needs a unique id')
 ids.add(o.id)
 if(!Object.keys(engine.ERA).includes(o.set))fail(at+' set must be Ancient, Primitive or Modern')
 if(!['locked','draft'].includes(o.status))fail(at+' needs status locked or draft')
 const other={human:null,catalyst:null,era:Object.keys(engine.ERA),region:['Somnia','Earth']}
 if(o.template in other){ // not a Somni
  for(const k of ['name','type','title','serial',...(o.template==='human'?['ability','text','art']:[])])if(!o[k])fail(at+' is missing '+k)
  if(other[o.template]&&!other[o.template].includes(o.type))fail(at+' type must be '+other[o.template].join(', '))
  if(o.art&&!fs.existsSync(o.art))fail(at+' art not found: '+o.art)
  continue}
 if(!['basic','genesis','zeitgeist','distorted'].includes(o.template))fail(at+' has unknown template '+o.template)
 if(o.fullArt&&o.template==='basic')fail(at+': only Zeitgeists use fullArt')
 if(!['basic','genesis'].includes(o.template)&&o.character||o.template!=='basic'&&o.alternate)fail(at+': character is for Basic and Genesis cards, alternate for Basics only')
 if(o.special&&(o.template!=='zeitgeist'||!engine.SPECIAL[o.special]))fail(at+': special must be novelty or mythic on a zeitgeist card')
 if(o.template==='distorted'&&(!o.fullArt||!engine.TYPES[o.from]||o.from===o.type||!o.somni))fail(at+': a Distorted card is full art, and needs somni plus an old type (from) that is not its new type')
 if(o.scene&&(!o.character||!fs.existsSync(o.scene)))fail(at+': scene is background art for a character Basic, and the file must exist')
 if(o.power&&!(Array.isArray(o.power)&&o.power.length===2&&o.power[1]<=12&&o.power.every(n=>Number.isInteger(n)&&n>=0&&n<100)))fail(at+': power must be [attack, Resolve] in whole numbers, Resolve up to 12')
 if(o.dice&&!(Array.isArray(o.dice)&&o.dice.every(n=>Number.isInteger(n)&&n>0&&n<7)))fail(at+': dice must be a list of whole numbers from 1 to 6')
 if(o.template==='genesis'&&(!o.character||o.fullArt))fail(at+': a Genesis needs a cut-out character (character: true). A painted scene goes in painted')
 if(o.poster&&(o.template!=='genesis'||!fs.existsSync(o.poster)))fail(at+': poster is for Genesis cards, and its art must exist')
 if(o.painted&&(o.template!=='genesis'||!fs.existsSync(o.painted.art)))fail(at+': painted is for Genesis cards, and its art must exist')
 if(o.window&&!(o.fullArt&&o.template==='zeitgeist'))fail(at+': window is for Zeitgeists that also have full art. Use crop')
 if(!engine.TYPES[o.type])fail(at+' needs exactly one dream type')
 for(const k of ['name','serial','ability','text',...(o.template==='zeitgeist'?[]:['title'])])if(!o[k])fail(at+' is missing '+k)
 if(o.template==='zeitgeist'&&o.title)fail(at+' has a title. A Zeitgeist keeps the Somni’s own name')
 if(!o.art||!fs.existsSync(o.art))fail(at+' art not found: '+o.art)
}

const parts=vm.runInNewContext(['cast','roster','chronology','atlas','forms','timeline','types','canon','lore','game','brand','cards-page'].map(k=>read(k+'.js')).join('\n')+'\n;('+render.toString()+')()',{palette,cardSet,spriteFiles:fs.readdirSync('assets/sprites')})
const pathFor=id=>id==='somni'?'index.html':id.replace('/','-')+'.html'
const sections={lore:'ideas.html#lore'}
const scripts={somni:'<script src="sheets.js"></script>',cards:'<script src="card-engine.js"></script>\n<script src="hires.js"></script>\n<script src="cards.js"></script>\n<script src="cards-view.js"></script>'}
for(const [id,part] of Object.entries(parts)){
 const nav=id.split('/')[0],deckPage=id.startsWith('somni/')&&part.includes('class="cards deck"')
 if(deckPage)scripts[id]='<script src="card-engine.js"></script>\n<script src="hires.js"></script>\n<script src="cards.js"></script>\n<script src="profile-cards.js"></script>'
 const page=read('template.html').replace('<!--content-->',()=>part.replace(/<a href="#(somni\/[^"]+)">(.*?)<\/a>/g,(m,key,text)=>parts[key]?m:text)) // no link to a Somni outside the main cast
  .replace('<!--scripts-->',()=>scripts[id]||'')
  .replace('<link rel="stylesheet" href="style.css">',m=>id==='cards'||deckPage?m+'\n<link rel="stylesheet" href="fonts.css">':m)
  .replace('<title>INSOMNIA</title>','<title>'+part.match(/<h1>(.*?)<\/h1>/)[1]+' · INSOMNIA</title>')
  .replace('<a href="#'+nav+'">','<a aria-current="page" href="#'+nav+'">')
  .replace(/href="#([^"]+)"/g,(m,key)=>{
   if(part.includes('id="'+key+'"')&&key!==id)return m
   if(sections[key])return 'href="'+sections[key]+'"'
   if(!parts[key])throw Error('Unknown page '+key)
   return 'href="'+pathFor(key)+'"'
  })
 fs.writeFileSync(pathFor(id),page)
}
// Old address of the Lore tab.
fs.writeFileSync('lore.html','<!doctype html><meta charset="utf-8"><title>Lore · INSOMNIA</title><meta http-equiv="refresh" content="0;url=ideas.html#lore"><a href="ideas.html#lore">Lore is now in Ideas</a>\n')
// Somni that left the main cast live in Ideas. Their old pages point there.
for(const id of ['banner','dimple','grudge','hitch','mirage','murrow','ovation','plumb','vesper'])if(!parts['somni/'+id])fs.writeFileSync('somni-'+id+'.html','<!doctype html><meta charset="utf-8"><title>Ideas · INSOMNIA</title><meta http-equiv="refresh" content="0;url=ideas.html#dreams"><a href="ideas.html#dreams">This Somni is now in Ideas</a>\n')
// Old address from before Lurch was renamed.
fs.writeFileSync('somni-plummet.html','<!doctype html><meta charset="utf-8"><title>Lurch · INSOMNIA</title><meta http-equiv="refresh" content="0;url=somni-lurch.html"><a href="somni-lurch.html">This Somni is now called Lurch</a>\n')
