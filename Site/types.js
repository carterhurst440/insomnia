// Type names and the idea list, shared by every page.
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
