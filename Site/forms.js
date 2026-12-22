// Shared by profile and Atlas slug. Preserve separate records for each attested form.
const histories = {
  andor:[['Zeitgeist','The Indivisible','The stands are split between chants of “Moth” and “Owl.” When both sides take up the same rhythm, stars ignite in the great eyes. For one wingbeat, Andor can follow two paths at once. A single pass shields an ally and strikes across the arena.','Design']],
  skip:[['Zeitgeist','Sky Tide','A whole town wishes it could fly. Skip raises the sea above the roofs, and boats sail into the clouds.','Card']],
  mire:[['Zeitgeist','Standstill','An entire city freezes at the moment it needs to run. Mire rises from the ground to his full height, his long fingers dripping into every street. Nobody goes anywhere until he sits back down.','Design']],
  pursuit:[['Zeitgeist','Nowhere to Run','A whole city looks over its shoulder at once. Pursuit’s front legs open into wings, and distance stops meaning anything. When the crowd finally stands still, he lands.','Design']],
  mirage:[['Zeitgeist','Unanimous','The crowd finally agrees on which head is real. Every reflection steps out of the glass to argue.','Card']],
  banner:[['Zeitgeist','The People’s King','The crowd names him king. A crown of light rests above his brow until the last voice falls silent.','Card']],
  dimple:[['Zeitgeist','Stillwater','Everyone longs for rest at once. A waterfall hangs motionless until the final sleeper wakes.','Card']],
  hitch:[['Zeitgeist','The Held Breath','The crowd braces for one blow. Every strike Hitch ever held back returns at once.','Card']],
  caldera:[['Zeitgeist','Cataclysm','The mountain erupts. Caldera’s greatest fear is losing control of the very ground that sustains his forest.','Atlas draft']],
  fable:[['Zeitgeist','The Impossible Ideal','In this proposal, Fable arrives in Zeitgeist. Generations keep the unicorn alive in their stories until that heightened form becomes permanent. Her natural appearance remains unknown.','Proposal']]
}
const classifications={fable:{novelty:true,mythic:true,proposal:true}}
const formNames=['Natural form','Zeitgeist','Mythic','Novelty','Distorted','Forsaken']
const display=k=>k
function records(id){
 const o=cast.find(x=>x.id===id),c=classifications[id]||{}
 const list=[...(histories[id]||[])]
 for(const card of o?.cards||[]){
  const type=card.form||card.type
  if(['Zeitgeist','Distorted'].includes(type)&&!list.some(r=>r[0]===type))list.push([type,card.title||type,'Documented on a card.','Card'])
 }
 if(list.length>1||list.some(r=>!['Zeitgeist','Distorted'].includes(r[0])))throw Error('Only one alternate physical form allowed for '+id)
 if((c.novelty||c.mythic)&&list[0]?.[0]!=='Zeitgeist')throw Error('Novelty and Mythic require a Zeitgeist record for '+id)
 return list
}
function stages(id){
 const c=classifications[id]||{},names=records(id).map(r=>r[0])
 if(cast.some(o=>o.id===id)&&id!=='wake'&&(!c.novelty||c.naturalArt))names.unshift('Natural form')
 if(c.novelty)names.push('Novelty')
 if(c.mythic)names.push('Mythic')
 if(c.forsaken)names.push('Forsaken')
 return names.length?names:['Unrecorded']
}
function markers(id){
 return '<span class="marks">'+stages(id).filter(k=>!['Natural form','Unrecorded'].includes(k)).map(k=>`<span class="${k==='Zeitgeist'?'gold':''}">${k}${classifications[id]?.proposal?' · proposed':id==='caldera'?' · draft':''}</span>`).join('')+'</span>'
}
function historyBlock(id){
 const list=records(id),c=classifications[id]||{}
 if(!list.length)return cast.some(o=>o.id===id)?'':'<div class="unknown">Atlas concept · No form documented yet.</div>'
 return `<div class="history"><small>Transformation</small><p>${c.novelty?'A proposed Novelty, born in Zeitgeist.':''}</p>${list.map(([form,title,desc,source])=>`<div><small>${form} · ${source}</small><strong>${title}</strong><p>${desc}</p></div>`).join('')}${c.mythic?'<p><b>Mythic</b> · Permanent Zeitgeist status'+(c.proposal?' (proposed)':'')+'.</p>':''}${c.forsaken?'<p><b>Forsaken</b> · Humanity has abandoned the idea that sustains this Somni.</p>':''}</div>`
}
const paths=`<section class="paths"><small>Canon · The two-form rule</small><h2>One life, at most two forms</h2>
<p>Every Somni arrives fully developed. Its natural appearance and one possible transformation are the only two physical designs it can have.</p>
<p><b>First Thought / Epiphany</b><br>Somni call their arrival a First Thought. Humans call the same event an Epiphany. The First Thought year records when the Somni first existed. A Somni can live its entire life in its original form.</p>
<h2>Two paths to a second form</h2>
<p><b>Zeitgeist</b> · Collective attention heightens an idea. When a whole town dreams of flying, Skip becomes Sky Tide. The moment passes, and Skip returns to the original form. A later surge can bring back that same design.</p>
<p><b>Distorted</b> · Humanity gives the idea a different meaning. A guardian born from protection might become a jailer when protection comes to mean control. The guardian may still believe it is keeping everyone safe. This transformation occupies the same second slot as Zeitgeist.</p>
<h2>Birth, status and survival</h2>
<p><b>Novelty</b> · A Somni born directly in Zeitgeist. It may discover its natural appearance for the first time when the attention fades.</p>
<p><b>Mythic</b> · A Zeitgeist that has earned permanent standing across generations. A Novelty can become Mythic without ever revealing its natural appearance.</p>
<p><b>Forsaken</b> · Humanity has abandoned the idea. As its supply of Aura dwindles, the Somni may compete out of desperation or retreat into Somnia. Even a former Mythic can fall this far. Being Forsaken changes the conditions of survival without adding a physical form.</p>
<blockquote>A Distorted Somni is remembered differently. A Forsaken Somni is forgotten.</blockquote>
<p>Some Somni might accept distortion to avoid being forgotten. Nature and morality remain independent. A Nightmare can be benevolent, and a Wonder can become Distorted.</p></section>`
function formIndex(){
 return `<h2>First Thought years</h2><p>All years are draft dates. Some use printed card ages and a working reference year of ${referenceYear} CE. The others are story proposals. A First Thought year can predate the crossing into the human world by millennia.</p><h2>Roster by classification</h2>`+formNames.map(k=>{
 const names=leads.filter(o=>stages(o.id).includes(k)).map(o=>`<a href="#somni/${o.id}">${o.name}</a>${classifications[o.id]?.proposal?' (proposed)':!o.number?' (draft)':''}`)
 return '<p><b>'+display(k)+'</b><br>'+(names.join(' · ')||'No named examples yet.')+'</p>'
 }).join('')
}
function illustrations(o){
 if(o.id==='wake')return []
 const natural={caldera:'form-caldera-natural'}
 const c=classifications[o.id]||{}
 const list=c.novelty&&!c.naturalArt?[]:[{key:c.naturalArt||natural[o.id]||o.id,label:'Natural form'}]
 for(const [type,title] of records(o.id))list.push({key:'form-'+o.id+'-'+type.toLowerCase(),label:type+' · '+title+(c.proposal?' (proposed)':'')})
 return list
}
