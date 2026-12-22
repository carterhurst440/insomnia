const natures={Y:'Daydream',L:'Lucid',H:'Hallucination',N:'Nightmare',F:'Fantasy',S:'Slumber',W:'Wonder',D:'Dread',U:'Unknown'}
const colors=Object.fromEntries(Object.entries(natures).map(([k,n])=>[k,palette.natures[n]||'#54555d']))
const families={Flame:'Hearth Caldera Temper Salvo Jubilee',Tide:'Undertow Leviathan Oasis Afterwave',Earth:'Grudge Tremor Harvest',Sky:'Kite Tempest Zephyr Horizon',Celestial:'Orrery Corona Selene Singularity',Time:'Noon Again Elsewhen Still',Memory:'Pall Refrain Archive Dissolve',Identity:'Mirage Echo Proxy Familiar',Conflict:'Siege Salvo Canopy Armistice',Creation:'Ravel Script Cadence Temper',Ambition:'Regent Ovation Fortune Champion',Sleep:'Hush Dimple Vesper Sandman'}
let group
const origins=[]
for(const row of atlasText.trim().split('\n')){
 if(row.startsWith('@')){group=row.slice(1);continue}
 const [name,nature,dream,form,trigger]=row.split('|')
 origins.push({name,nature,dream,form,trigger,group,number:origins.length+1,id:name.toLowerCase(),families:Object.keys(families).filter(k=>families[k].split(' ').includes(name))})
}

const pad=n=>String(n).padStart(3,'0')
const types=o=>`<span class="types">${[...o.nature].map(t=>`<small class="type" style="--t:${colors[t]}">${natures[t]}</small>`).join(' ')}</span>`

const intro=(tag,title,text)=>`<div class="intro"><small>${tag}</small><h1>${title}</h1><p>${text}</p></div>`

const originBody=o=>`<p><small>Manifestation</small><br>${o.form}</p><p><small>Possible resonance</small><br>${o.trigger}</p>${o.families.length?`<p><small>Families</small><br>${o.families.join(' · ')}</p>`:''}${o.name==='Caldera'?'<p><b>The Sleeping Mountain</b> is a prehistoric gardener. Since his first appearance, this patient giant has used magmatic regeneration to save endangered regions of Somnia. His greatest fear is losing control during Cataclysm, his Zeitgeist form.</p>':''}`

function chapter(title,subtitle,content,open=false){
 return `<details class="chapter"${open?' open':''}><summary><b>${title}</b><span>${subtitle}</span></summary><div class="detail">${content}</div></details>`
}
const mechanics=`
<small>Core premise</small><h2>The nightly exchange</h2>
<p>During sleep, each human lends a share of consciousness to Somnia. Across millions of minds those small contributions keep an entire world in existence. Aura is the energy a Somni draws from that shared consciousness.</p>
<p>Humans receive something in return. Knowledge passes between minds, a creative problem finds a solution, a stranger feels like a lifelong friend. A dreamer may forget the encounter and carry its emotional effect into the day. Giving up sleep puts both sides of that exchange at risk.</p>
<h2>How a Somni comes to be</h2>
<p><b>1 · A new experience.</b> An invention, a disaster, a myth or a recurring dream gives people a new way to feel about something. Growth in the human population expands the pool of consciousness and the possibilities for new Somni.</p>
<p><b>2 · A shared dream.</b> Those feelings recur across sleeping minds. People picture familiar animals, people and objects. A creature in a dream might also be pressing its own image into the dreamer’s mind. Which side makes the first move remains a mystery.</p>
<p><b>3 · First Thought.</b> A distinct experience takes on a life of its own. The Somni arrives fully formed, able to speak, with a temperament, powers and a will of its own. Humans call this moment an Epiphany. The year belongs in the character record.</p>
<p><b>4 · One individual.</b> Somni have no biological parents and do not reproduce. There is only one of each. Other Somni can share an origin, an element or a family resemblance and still embody different experiences.</p>
<blockquote>A child falls asleep beside a fire and dreams of safety. A smith dreams of shaping iron. A family fleeing a burning city dreams of the roof falling in.</blockquote>
<p>Those experiences could give rise to Hearth, Temper and Cinderfall. Fire connects them. Each has a different reason to exist.</p>
<h2>Three eras of Somni</h2>
<p>A Somni’s era comes from the year of its First Thought. Each era has more sleeping minds than the last, so new Somni arrive faster. Primitives are the rarest of all.</p>
<table><thead><tr><th>Era</th><th>First Thought</th><th>New per century</th><th>Alive today</th></tr></thead><tbody>${eras.map(e=>`<tr><td><b>${e.name}</b></td><td>${e.span}</td><td>${e.pace}</td><td>${e.alive}</td></tr>`).join('')}</tbody></table>
${eras.map(e=>`<p><b>${e.name}.</b> ${e.why}</p>`).join('')}
<p><small>Draft · Era names, dates and counts may change</small></p>
<h2>New Somni or new strength?</h2>
<p>A new meaning may give rise to a new individual. A surge of attention around an existing meaning can empower a Somni who already embodies it. When the meaning itself changes for an existing Somni, distortion becomes possible.</p>
<p>One eruption might awaken Caldera, strengthen Kindling, terrify Cinderfall and send Hearth to shelter displaced families. What people collectively feel about the eruption determines which Somni it reaches.</p>
<p>The first Moon landing offers another possibility. Selene could feel the attention on the Moon, Horizon the urge to explore, and Drift the fascination with weightlessness. Seeing Earth from afar might be the First Thought of Pale Dot.</p>
<h2>What a nature means</h2><p>${types({nature:'YLHNFSWD'})}</p>
<p>Nature describes the experience at the heart of a Somni. A family connects related ideas across natures. Salvo shares Flame with Hearth and Conflict with Armistice. These relationships can overlap. A Somni’s nature alone cannot tell you whose side it will take.</p>
<h2>Survival after WAKE</h2>
<p>WAKE lets humans stay awake indefinitely. As fewer people dream, whole regions of Somnia lose the consciousness that sustains them. The Somni cross into the waking world to survive.</p>
<p><small>Working theory · Rifts and anchors</small><br>A human memory with a strong enough emotional connection might hold a passage open. A childhood friendship could give Murrow a route through a Rift even if the adult on the other side no longer remembers him.</p>
<p>Once on Earth, waking attention can sustain individual Somni. Admiration feeds Ovation. Trust feeds Vesper. Fear can nourish a creature whose presence people desperately want to escape. Whether attention alone can support a whole world remains open.</p>
<h2>Death and Recollection</h2>
<p>A Somni can die permanently. The same dream recurring does not automatically restore the individual who died.</p>
<p><small>Unconfirmed possibility</small><br>Recollection might bring a lost Somni back if many people remembered the same precise details together. Nobody knows how much agreement it would take, whether the Somni know it is possible, or whether the returned being would remember its first life.</p>`
const society=`<h2>Aura and the Crown</h2><p>Long before humans watch them fight, Somni compete for Aura as a sport and a way to establish rank. Victory transfers Aura. Those who obtain the most experience life most fully, and the Crown makes that hierarchy public.</p>
<p><small>Story idea</small><br>A seasonal record could reveal who gathered the most Aura, whose influence is rising and which former champion has quietly slipped out of public memory.</p>
<h2>The spectacle on Earth</h2><p>Human crowds bring a new source of attention to an old competition. Fighters can choose a human trainer, manager or strategist. Kith is a working name for that partnership. Somni can also fight independently, reject human help or resent needing an audience to survive.</p>
<p><a href="#somni/ovation">Ovation</a> wants to feed a city through a broadcast. <a href="#somni/grudge">Grudge</a> fights to restore a forest one leaf at a time. <a href="#somni/dimple">Dimple</a> gave up the Crown when the pursuit of victory began to disturb the peace.</p>
<h2>What should survive?</h2><p>Some Somni ask humanity to surrender part of the day to sleep again. Others would seize control of the waking world to secure a new source of power. Some chase publicity for a brief Zeitgeist. Others spend generations cultivating ideas they believe will help humans and sustain themselves.</p>
<p>The human lead’s partner accepts the change and wants to adapt. That puts the pair at odds with both those who demand a return to the old order and those willing to take the human world by force.</p>`
const world=`<div class="copy"><h2>Lore</h2><p>Every night, humanity lent part of its consciousness to another world. In the morning we kept the gifts and forgot who gave them.</p>
<div class="chapters">${chapter('World mechanics','Dreams, birth, Aura, the crossing and death',mechanics,true)}
${chapter('Timeline','Story events and First Thought years',timeline)}
${chapter('Forms & status','Zeitgeist, Mythic, Novelty, Distorted and Forsaken',paths+formIndex())}
${chapter('Somni society','The Crown, human partners and competing aims',society)}
${chapter('Open questions','Decisions for future stories',`<ul><li>How much shared feeling gives a new idea its own life?</li><li>What decides whether a change creates a new Somni or distorts an existing one?</li><li>Can a Somni cross without a human anchor? Can it go home?</li><li>Can waking attention replace the power of sleep, and what would humans lose?</li><li>Can a Forsaken Somni regain its place without accepting distortion?</li><li>Could Recollection restore the same individual?</li><li>Who witnesses the first Earthborn Somni?</li></ul>`)}</div></div>`
