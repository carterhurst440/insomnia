// Shared by profile and Atlas slug. Preserve separate records for each attested form.
// A Zeitgeist keeps the Somni's own name, followed by Z (ZM for a Mythic, ZN for a Novelty). The second entry is a working title and is never shown.
const histories = {
  andor:[['Zeitgeist','The Indivisible','The stands are split between chants of “Moth” and “Owl.” When both sides take up the same rhythm, stars ignite in the great eyes. For one wingbeat, Andor can follow two paths at once. A single pass shields an ally and strikes across the arena.','Design']],
  skip:[['Zeitgeist','Sky Tide','A whole town wishes it could fly. Skip raises the sea above the roofs, and boats sail into the clouds. He grows with it, from a flying fish into a whale that fills the sky.','Design']],
  mire:[['Zeitgeist','Standstill','An entire city freezes at the moment it needs to run. Mire rises from the ground to his full height, his long fingers dripping into every street. Nobody goes anywhere until he sits back down.','Design']],
  pursuit:[['Zeitgeist','Nowhere to Run','A whole city looks over its shoulder at once. Pursuit’s front legs open into wings, and distance stops meaning anything. When the crowd finally stands still, he lands.','Design']],
  gullet:[['Zeitgeist','Hellmouth','The midday sun goes dark, and a whole people imagines the ground opening beneath them. Gullet lies flat, and the mouth in his belly becomes a pit in the earth, wide enough to swallow every shadow standing over it.','Design']],
  tuck:[['Zeitgeist','Homeward','During a great migration, thousands of people sleep beneath unfamiliar skies, trusting others to guide them home. Tuck’s body becomes a living sanctuary. His ears form a celestial canopy beneath which entire groups can sleep undisturbed while he carries them to safety.','Design']],
  lurch:[['Zeitgeist','Bottomless','Everyone looks down at once. Lurch’s coat opens into a pit with no floor, wide enough to hang houses and trees inside. Far below, two points of gold look up.','Design']],
  aster:[['Zeitgeist','The Open Sky','A whole fleet loses its way at once, and everyone looks up. Aster stands to its full height. The crescent curls into horns with the star hanging between them, and the sail on its back falls open into a cloak.','Design']],
  margin:[['Zeitgeist','The Spilled Page','When enough minds wander at once, the ink runs off the page. Margin pours into a grinning giant of living ink, with an arm for every idea and a pen at the end of every arm.','Design']],
  lapse:[['Zeitgeist','The Present','For much of human history, time was a deeply personal and environmental experience. The movement of the sun, the changing of seasons and the rhythms of the natural world governed human existence. The introduction of mechanical clocks, railway schedules, telecommunications and eventually universal time standards fundamentally changed humanity’s collective perception of time. For the first time, entire civilizations were attempting to occupy the same precisely measured moment. Human dreams became increasingly consumed by deadlines, missed departures, lateness and the fear of running out of time. Lapse’s physical form transformed into an expansive celestial creature whose six flowing appendages converge upon a single golden point known as The Present. Synchronization: forces multiple temporal realities to converge upon a single moment.','Design']],
  spore:[['Zeitgeist','The Pinwheel','During the psychedelic revolution, humanity became fascinated with altered perception. The colors concealed beneath Spore’s canopy unfolded into three interconnected dancers, endlessly rotating around a single stationary consciousness. Round Again: every movement appears to repeat infinitely, leaving opponents unable to distinguish the original from its echoes.','Design']],
  atom:[['Zeitgeist','The Invisible Revealed','The discovery of X-rays, followed by the electron and radioactivity, captures the world’s imagination. Invisible forces come to mean miracles, progress and healing. Atom gains a magnificent, complete body made of thousands of organized, glowing particles.','Design']],
  mirage:[['Zeitgeist','Unanimous','The crowd finally agrees on which head is real. Every reflection steps out of the glass to argue.','Card']],
  banner:[['Zeitgeist','The People’s King','The crowd names him king. A crown of light rests above his brow until the last voice falls silent.','Card']],
  dimple:[['Zeitgeist','Stillwater','Everyone longs for rest at once. A waterfall hangs motionless until the final sleeper wakes.','Card']],
  hitch:[['Zeitgeist','The Held Breath','The crowd braces for one blow. Every strike Hitch ever held back returns at once.','Card']],
  caldera:[['Zeitgeist','Cataclysm','The mountain erupts. Caldera’s greatest fear is losing control of the very ground that sustains his forest.','Atlas draft']],
  fable:[['Zeitgeist','The Impossible Ideal','In this proposal, Fable arrives in Zeitgeist. Generations keep the unicorn alive in their stories until that heightened form becomes permanent. Her Basic form remains unknown.','Proposal']]
}
const classifications={atom:{zeitgeistYears:'1895'},spore:{zeitgeistYears:'1960s–1970s'},lapse:{zeitgeistYears:'The standardization of universal time'},'atom-d':{distorted:true},fable:{novelty:true,mythic:true,proposal:true}}
const formNames=['Zeitgeist','Mythic','Novelty','Distorted','Forsaken']
const display=k=>k
function records(id){
 const o=cast.find(x=>x.id===id),c=classifications[id]||{}
 const list=[...(histories[id]||[])]
 for(const card of o?.cards||[]){
  const type=card.form||card.type
  if(type==='Zeitgeist'&&!list.some(r=>r[0]===type))list.push([type,card.title||type,'Documented on a card.','Card'])
 }
 if(list.length>1||list.some(r=>r[0]!=='Zeitgeist'))throw Error('Two-form rule: '+id+' can have only a Basic and a Zeitgeist form')
 if((c.novelty||c.mythic)&&list[0]?.[0]!=='Zeitgeist')throw Error('Novelty and Mythic require a Zeitgeist record for '+id)
 return list
}
function stages(id){
 const c=classifications[id]||{},names=records(id).map(r=>r[0])
 if(cast.some(o=>o.id===id)&&id!=='wake'&&(!c.novelty||c.naturalArt))names.unshift('Basic form')
 if(c.novelty)names.push('Novelty')
 if(c.mythic)names.push('Mythic')
 if(c.distorted)names.push('Distorted')
 if(c.forsaken)names.push('Forsaken')
 return names.length?names:['Unrecorded']
}
function markers(id){
 return '<span class="marks">'+stages(id).filter(k=>!['Basic form','Unrecorded'].includes(k)).map(k=>`<span class="${k==='Zeitgeist'?'gold':''}">${k}${classifications[id]?.proposal?' · proposed':id==='caldera'?' · draft':''}</span>`).join('')+'</span>'
}
function historyBlock(id){
 const list=records(id),c=classifications[id]||{}
 if(!list.length)return cast.some(o=>o.id===id)?'':'<div class="unknown">Atlas concept · No form documented yet.</div>'
 return `<div class="history"><small>Transformation</small><p>${c.novelty?'A proposed Novelty, born in Zeitgeist.':''}</p>${list.map(([form,,desc,source])=>`<div><small>${form} · ${source}</small><p>${desc}</p></div>`).join('')}${c.mythic?'<p><b>Mythic</b> · Permanent Zeitgeist status'+(c.proposal?' (proposed)':'')+'.</p>':''}${c.forsaken?'<p><b>Forsaken</b> · Humanity has abandoned the idea that sustains this Somni.</p>':''}</div>`
}
function formIndex(){
 return `<h2>Main cast by classification</h2>`+formNames.map(k=>{
 const names=leads.filter(o=>stages(o.id).includes(k)).map(o=>`<a href="#somni/${o.id}">${o.name}</a>${classifications[o.id]?.proposal?' (proposed)':''}`)
 return '<p><b>'+display(k)+'</b><br>'+(names.join(' · ')||'No named examples yet.')+'</p>'
 }).join('')
}
function illustrations(o){
 if(o.id==='wake'||o.noArt)return []
 const natural={caldera:'form-caldera-natural'}
 const c=classifications[o.id]||{}
 const list=c.novelty&&!c.naturalArt?[]:[{key:c.naturalArt||natural[o.id]||o.id,label:'Basic form'}]
 for(const [type] of records(o.id))list.push({key:'form-'+o.id+'-'+type.toLowerCase(),label:type+(c.proposal?' (proposed)':'')})
 return list
}
