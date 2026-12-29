// Canon revision 1.0. CANON.md in the repository root is the full text and always wins.
// Relationships and conditions for Somni records. Use ids from cast.js.
const twins=[['pursuit','mire']] // born from the same dream at the same moment. Always Kindred too.
const kindred=[['pursuit','pursuit-kindred']] // different readings of one idea, at any time apart
const opposites=[['tuck','lurch']] // two answers to the same human feeling
// {from:'id',to:'id',year:1914,event:'What changed'}. from ends when to begins. The only way a type can change.
const distortions=[{from:'atom',to:'atom-d',year:1945,event:'The dawn of the nuclear age'}]
const crownHistory={
 plumb:'Former champion. Won the Crown without moving from the center of the arena.',
 dimple:'Former champion. Gave up the Crown when winning began to disturb the peace.',
 gullet:'Former champion.',
 banner:'Has never held the Crown.'
}
const person=id=>{const o=cast.find(x=>x.id===id);if(!o)throw Error('Canon check: unknown Somni '+id);return o}
const somniCard=o=>['basic','genesis','zeitgeist','distorted'].includes(o.template)
const cardOwner=o=>cast.find(x=>o.somni?x.id===o.somni:x.name===o.name) // somni: only needed when two identities share a name
const related=(list,id)=>list.filter(p=>p.includes(id)).map(p=>p.find(x=>x!==id))
const personLink=id=>mainIds.includes(id)?`<a href="#somni/${id}">${person(id).name}</a>`:person(id).name

// Rules the build enforces. A record that breaks canon stops the site from publishing.
;(()=>{
 const fail=m=>{throw Error('Canon check: '+m)}
 const numbers=new Set()
 for(const o of cast){
  if(!natures[o.nature])fail(o.name+' must have exactly one type')
  if(!Number.isInteger(o.number)||numbers.has(o.number))fail(o.name+' needs a unique Somni ID')
  numbers.add(o.number)
  records(o.id) // two-form rule
 }
 for(const o of origins){
  if(!natures[o.nature])fail('idea '+o.name+' must have exactly one type')
  const c=cast.find(x=>x.id===o.id)
  if(c&&c.nature!==o.nature)fail(o.name+' has different types in cast.js and atlas.js')
 }
 for(const [a,b] of [...twins,...kindred,...opposites]){person(a);person(b)}
 for(const [a,b] of twins)if(dateOf(a).year!==dateOf(b).year)fail(person(a).name+' and '+person(b).name+' are twins and must share a Genesis')
 for(const d of distortions){
  person(d.from);person(d.to)
  if(d.year!==dateOf(d.to).year)fail(person(d.to).name+' must begin the year its predecessor ends')
  if(!d.event||!Number.isInteger(d.year))fail('a Distortion needs a year and an event')
  if(distortions.filter(x=>x.from===d.from).length>1)fail(person(d.from).name+' can have only one successor')
 }
 for(const o of cardSet){
  if(!somniCard(o))continue
  const s=cardOwner(o)
  if(!s)fail('card '+o.id+' has no character')
  if(eraOf(s.id).name!==o.set)fail('card '+o.id+' must be in the '+eraOf(s.id).name+' set, the era of '+s.name)
  if(natures[s.nature]!==o.type)fail('card '+o.id+' must be '+natures[s.nature]+', the type of '+s.name)
  if(o.template==='distorted'){
   const d=distortions.find(d=>d.to===s.id)
   if(!d)fail('card '+o.id+' needs a Distortion recorded for '+s.id)
   if(natures[person(d.from).nature]!==o.from)fail('card '+o.id+' must come from '+natures[person(d.from).nature])
   if(String(d.year)!==o.title)fail('card '+o.id+' must show '+d.year)
  }
  if(o.special&&!classifications[s.id]?.[o.special])fail('card '+o.id+' is '+o.special+' but '+s.name+' is not')
 }
})()

const somniId=o=>'SOM-'+String(o.number).padStart(3,'0')
function relations(o){
 const t=related(twins,o.id),k=related(kindred,o.id),x=related(opposites,o.id)
 return (t.length?`<div><small>Twin</small><b>${t.map(personLink).join(', ')}</b></div>`:'')+(k.length?`<div><small>Kindred</small><b>${k.map(personLink).join(', ')}</b></div>`:'')+(x.length?`<div><small>Opposite</small><b>${x.map(personLink).join(', ')}</b></div>`:'')
}
function fullRecord(o){
 const c=classifications[o.id]||{},forms=records(o.id),draft=c.proposal?' (proposed)':'',none='None recorded'
 const before=distortions.find(d=>d.to===o.id),after=distortions.find(d=>d.from===o.id),event=before||after
 const adapted=cardSet.filter(x=>somniCard(x)&&cardOwner(x)===o).length+o.cards.length
 const rows=[
  ['Somni ID',somniId(o)],['Name',o.name],['Epithet',o.title],['Type',natures[o.nature]],
  ['Genesis',dateOf(o.id).label],['Origin',origins.find(x=>x.id===o.id)?.dream||o.dream],
  ['Temperament',o.traits?o.traits.join('. ')+'.':'Not written yet'],['Abilities',o.abilities?o.abilities.map(x=>x[0]).join(', '):o.power.replace(' • ',': ')],
  ['Basic form',illustrations(o).some(x=>x.label==='Basic form')?'Illustrated':'No art yet'],
  ['Zeitgeist form',forms.length?'Recorded'+draft:none],['Zeitgeist history',forms.length?c.zeitgeistYears||'Dates not set':none],
  ['Novelty',c.novelty?'Yes'+draft:'No'],['Mythic',c.mythic?'Yes'+draft:'No'],['Forsaken',c.forsaken?'Yes':'No'],
  ['Kindred',[...related(twins,o.id),...related(kindred,o.id)].map(personLink).join(', ')||none],
  ['Twins',related(twins,o.id).map(personLink).join(', ')||none],
  ['Predecessor',before?personLink(before.from):none],['Successor',after?personLink(after.to):none],
  ['Distortion event',event?event.event+', '+event.year:none],
  ['Crown history',crownHistory[o.id]||none],['Card adaptations',adapted||'None yet']]
 return `<details class="chapter record"><summary><b>Full record</b><span>${somniId(o)}</span></summary><div class="detail"><table><tbody>${rows.map(([k,v])=>`<tr><th scope="row">${k}</th><td>${v}</td></tr>`).join('')}</tbody></table></div></details>`
}

const canonRules=`<small>Canon revision 1.0</small>
<blockquote>A Somni is born from an idea, defined by its meaning, sustained by consciousness and empowered by its influence.</blockquote>
<p>A new meaning may create a new Somni.<br>An extraordinary influence may create a Zeitgeist.<br>An enduring influence may create a Mythic.<br>A replaced meaning may cause a Distortion.<br>An abandoned meaning may leave a Somni Forsaken.<br>A consciousness lost may never return.</p>
<h2>Genesis</h2>
<p>The moment a Somni comes into existence through human consciousness. It arrives fully formed, with its identity, appearance and type already set. Somni say Genesis. Humans may say Epiphany. It is recorded as a year or a historical period, and it is never a separate form.</p>
<p>Every Somni is a living being that can communicate in some way, with a voice, a gesture or something stranger. And every Somni can fight. It can be made of anything, even stone, but it is never only an object.</p>
<h2>One Somni, one type</h2>
<p>Every Somni has exactly one type. It reflects the experience that brought the Somni into being. A Somni cannot hold two types, trade types or change type with the situation. Only Distortion can change it.</p>
<h2>Kindred and twins</h2>
<p><b>Kindred</b> are separate Somni born from different readings of the same idea. They may share looks, instincts or abilities, and they can arrive together or thousands of years apart. Each has its own mind and history.</p>
<p>The terror of being chased and a childhood daydream of a creature racing alongside the car could produce two Somni who look alike and have nothing else in common.</p>
<p><b>Twins</b> are Kindred born at the same moment from the same dream. <a href="#somni/pursuit">Pursuit</a> is being chased. <a href="#somni/mire">Mire</a> is being unable to escape. One prehistoric nightmare made them both.</p>
<h2>Two forms at most</h2>
<table><thead><tr><th>Form</th><th>What it is</th></tr></thead><tbody><tr><td><b>Basic</b></td><td>The ordinary physical form</td></tr><tr><td><b>Zeitgeist</b></td><td>The elevated physical form</td></tr></tbody></table>
<p>Everything else describes an origin, a condition or a change in history. None of it adds a body.</p>
<table><thead><tr><th>Term</th><th>What it describes</th><th>New form?</th></tr></thead><tbody>${[['Genesis','Origin','No'],['Novelty','How it was born','No'],['Mythic','Permanent elevation','No'],['Distortion','A successor identity','New lifecycle'],['Forsaken','Danger of dying','No'],['Kindred','A shared idea','No'],['Twin','A shared origin','No']].map(r=>`<tr><td><b>${r[0]}</b></td><td>${r[1]}</td><td>${r[2]}</td></tr>`).join('')}</tbody></table>
<h2>Zeitgeist</h2>
<p>A temporary transformation, set off when an extraordinary share of human attention gathers around the idea behind a Somni. Its abilities and body are amplified, sometimes beyond recognition. Its identity and type stay the same. It can happen many times, and it ends when the attention fades.</p>
<h2>Mythic</h2>
<p>A Zeitgeist that never has to end. Lasting cultural importance makes the elevated form permanent. The type stays the same, and there is no third form.</p>
<h2>Novelty</h2>
<p>A Somni born directly into Zeitgeist, because its idea arrived with so much force. Many fade quickly. Some settle into an ordinary form, some become Forsaken, and a rare few last long enough to become Mythic.</p>
<h2>Distortion</h2>
<p>When humanity replaces the meaning of an idea so completely that the old identity cannot hold, the Somni becomes someone else. It happens at one point in history and cannot ordinarily be undone.</p>
<p>The old identity ends. A successor takes its place, possibly with a new name, type, body, temperament and abilities. It may keep memories of who it was. The successor starts a new lifecycle with its own two forms, and can earn its own Zeitgeist or become Mythic. A Distortion can be good, bad or hard to judge.</p>
<p>The change resets the clock. A Distorted Somni dates from the year of its Distortion, and may come back in an entirely new form. Its name is followed by D. Cards of who it was before show the year that identity ended.</p>
<p>A Distorted Somni can rise the way any Somni can. Whether that makes a Distorted Zeitgeist, a Distorted Mythic or something else is still open.</p>
<p><b>Distortion or Kindred?</b> If people add a new meaning and the old one survives, a new Kindred Somni may appear. If the new meaning replaces the old one, the existing Somni may be Distorted.</p>
<h2>Forsaken</h2>
<p>A Somni left for dead. The attention and Aura that sustained it are gone. It is still alive, with the same identity and type, but its body may deteriorate as it burns through what Aura remains. It can still fight. It can recover if people care again or if it wins enough Aura. It can also die.</p>
<h2>Death</h2>
<p>Every Somni is a single, mortal mind. When it dies, that individual is gone, and no other Somni can ordinarily replace it. One exception may exist: enough people remembering the same Somni precisely enough. It is extraordinarily rare, and the Somni themselves may not know it is possible.</p>`
