// Add events in reading order. Use a relative label until the calendar year is settled.
const events=[
 ['Before recorded history','The nightly exchange','People fall asleep and lend a portion of their consciousness to Somnia. In the morning, a friendship, a melody or an answer sometimes follows them home.','Premise'],
 ['Across generations','The Crown takes shape','Somni develop a competitive hierarchy around Aura. The Crown and its champions predate the human tournaments.','Premise'],
 ['37 years before the reunion','Murrow loses a friend','The little boy who once slept holding Murrow grows up. When they meet again, he will be running WAKE.','Character thread','murrow'],
 ['The sleepless era','WAKE reaches the public','A product makes sleep optional. People reclaim the night for work and entertainment, unaware that another world depends on those hours.','Premise'],
 ['As adoption spreads','Somnia begins to disappear','The collective supply of sleeping consciousness falls. Regions of Somnia vanish, and the Somni face the prospect of dying with their world.','Premise'],
 ['The crossing','The first arrivals on Earth','Somni escape through Rifts. Grudge carries the last trees of his valley. Murrow comes looking for one person.','Story thread','grudge'],
 ['After the crossing','The audience discovers Aura','Humans embrace the contests as a spectator sport. Attention sustains individual Somni. Ovation imagines a single audience large enough to feed a displaced city.','Story thread','ovation'],
 ['During the tournaments','An unlikely partnership','The human protagonist joins a Somni who believes the change is here to stay. Together they try to build a future on Earth while others fight to restore sleep.','Story direction'],
 ['Later in the series','A Genesis on Earth','A new Somni may appear without ever having lived in Somnia. Wake is a possible candidate. Nobody yet knows whether waking minds alone can give rise to a Somni.','Proposed reveal']
]
const timeline=`<div class="timeline"><p>Events appear in story order. Dates stay relative until the story calendar is settled.</p><ol>${events.map(([when,title,body,status,person])=>`<li><small>${when}</small><h3>${title}</h3><p>${body}</p><span class="note">${status}${person?' · <a href="#somni/'+person+'">Open '+cast.find(x=>x.id===person).name+' →</a>':''}</span></li>`).join('')}</ol>
<h2>Genesis chronology</h2><p>The year records a Somni’s arrival into existence. The crossing into our world may come thousands of years later. These dates are provisional. Card ages use ${referenceYear} CE as a working reference.</p>
<table><thead><tr><th>Year</th><th>Era</th><th>Somni</th><th>Basis</th></tr></thead><tbody>${[...cast].sort((a,b)=>dateOf(a.id).year-dateOf(b.id).year).map(o=>`<tr><td>${dateOf(o.id).label}</td><td>${eraOf(o.id).name}</td><td>${mainIds.includes(o.id)?'<a href="#somni/'+o.id+'">'+o.name+'</a>':o.name+' <em>idea</em>'}</td><td>${dateOf(o.id).source}</td></tr>`).join('')}</tbody></table></div>`
