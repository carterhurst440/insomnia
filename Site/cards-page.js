// Cards tab. Runs at build time through export.cjs.
const templateSet=[
 ['basic','Basic','White border. The art sits in a square window on the color of its dream type. The facts are in rows and the words in one box.'],
 ['genesis','Genesis','Textured silver holo border. The year is in gold under the name.'],
 ['zeitgeist','Zeitgeist','Gold border and a Z after the name. The trigger has its own row.'],
 ['basic-holo','Foil','Works on any Somni card. On a framed card only the art shines. On full art the whole picture does.'],
 ['genesis-full','Genesis · Full art','Rare. The art fills the card, and the same rows and box sit straight on it. Lettering is dark on pale art and ivory on dark art.'],
 ['zeitgeist-full','Zeitgeist · Full art','Rare. The same full-art layout with a gold border.'],
 ['zeitgeist-novelty','Novelty','For a Somni born in Zeitgeist. Iridescent border with star studs, and ZN after the name.'],
 ['zeitgeist-mythic','Mythic','For a permanent Zeitgeist. Midnight and gold border over a night sky, and ZM after the name.'],
 ['distorted','Distorted','For a Somni whose meaning changed. Black fractured border, both types, the year it broke and a D after the name. Earlier cards show the year that identity ended.'],
 ['era','Era','Sets when the battle happens. The giant symbol matches the Era row on a Somni card.'],
 ['region','Region','Sets where the battle happens. Match it to the Realm row on a Somni card.'],
 ['catalyst','Catalyst','The event that turns a Somni into its Zeitgeist. The rule is still a draft.'],
 ['human','Human','A printed sports card in neutral colors with a white border, so the person brings the color.']]
const eraFor=o=>{if(!somniCard(o))return '';const s=cardOwner(o);if(!s)throw Error('Card check: '+o.name+' is not in cast.js');return eraOf(s.id).name}
const realmFor=o=>!somniCard(o)?'':realms[cardOwner(o).id]||''
const epithetFor=o=>somniCard(o)?cardOwner(o).title:'',bornFor=o=>somniCard(o)?dateOf(cardOwner(o).id).label.replace('Circa','circa'):''
const throughFor=o=>!somniCard(o)?'':distortions.find(d=>d.from===cardOwner(o).id)?.year||'' // year this identity ended
const awaiting=[] // templates not approved yet
const kindOf=o=>templateSet.find(t=>t[0]===o.template+(o.special?'-'+o.special:''))[1]
const shot=(attrs,label)=>`<button class="shot" ${attrs} aria-label="Enlarge ${label}"><img alt="${label}" width="500" height="700"></button>`
const typeCard=name=>`<figure class="typecard"><div class="tab" style="background:${palette.natures[name]}"><img src="brand/${name}-White.svg" alt=""></div><figcaption><b>${name}</b><code>${palette.natures[name]}</code><span class="files"><a download href="brand/${name}-White.svg">White</a><a download href="brand/${name}.svg">Color</a></span></figcaption></figure>`
const cardShot=o=>`<figure${o.fullArt?' data-full':''}>${shot(`data-card="${o.id}" data-tag="${eraFor(o)}" data-place="${realmFor(o)}" data-through="${throughFor(o)}" data-sub="${epithetFor(o)}" data-born="${bornFor(o)}"`,o.name+' · '+kindOf(o)+(o.alternate?' · Alternate art':''))}<figcaption><b>${o.name}${o.template==='zeitgeist'?' Z'+({mythic:'M',novelty:'N'}[o.special]||''):o.template==='distorted'?' D':''}</b>${o.fullArt?'<span>Has full art</span>':''}<em class="status ${o.status}">${o.status}</em><span class="warn" hidden>Text is too long for this template</span></figcaption></figure>`
// One tab per edition. Cards run A to Z by character.
const editions=[['basic','Basic'],['zeitgeist','Zeitgeist'],['genesis','Genesis'],['distorted','Distorted'],['world','World',['era','region','catalyst']],['human','Human']].map(([id,label,has=[id]])=>[id,label,has]).filter(([,,has])=>cardSet.some(o=>has.includes(o.template))).map(([id,label,has])=>{
 const all=cardSet.filter(o=>has.includes(o.template));if(id!=='world')all.sort((a,b)=>a.name.localeCompare(b.name))
 return {id,label,main:all.filter(o=>!o.alternate),other:all.filter(o=>o.alternate)}})
const editionTabs=`<div class="tabs" role="tablist" aria-label="Card edition">${editions.map((e,i)=>`<button role="tab" id="tab-${e.id}" aria-controls="set-${e.id}" aria-selected="${!i}" tabindex="${i?-1:0}">${e.label} <small>${e.main.length}</small></button>`).join('')}</div>
${editions.map((e,i)=>`<div role="tabpanel"${somniCard(e.main[0])?' data-finishes':''} id="set-${e.id}" aria-labelledby="tab-${e.id}"${i?' hidden':''}><div class="cardgrid">${e.main.map(cardShot).join('')}</div><p class="none" hidden>No full-art cards in this edition.</p>${e.other.length?`<details class="chapter"><summary><b>Alternate art</b><span>${e.other.length} Basics with only the character</span></summary><div class="cardgrid">${e.other.map(cardShot).join('')}</div></details>`:''}</div>`).join('')}`
const cardsPage=`<div class="intro"><small>Card set</small><h1>Cards</h1><p>Every Somni card comes framed or as a foil. Full art is rare, and full-art foil is rarest of all. World and Human cards have looks of their own.</p></div>
<nav class="chips" aria-label="Cards sections"><a href="#library">Cards</a><a href="#templates">Templates</a><a href="#back">Card backs</a><a href="#logos">Logos</a><a href="#types">Dream types</a><a href="studio.html">Studio ↗</a></nav>
<noscript><p class="panel">Cards are drawn in the browser. Turn on JavaScript to see them.</p></noscript>
<section id="library"><h2>Cards</h2>${editionTabs.replace('</div>','</div><div class="chips" role="group" aria-label="Finish">'+['Framed','Foil','Full art','Full-art foil'].map((n,i)=>`<button data-finish="${n}" aria-pressed="${!i}">${n}</button>`).join('')+'</div>')}</section>
<section id="templates"><h2>Templates</h2><p>Pick a dream type, era, realm or text length. The suit scroll, name and minimum Aura sit in the same place on every Somni card.</p>
<div class="chips" role="group" aria-label="Dream type">${Object.keys(palette.natures).map((n,i)=>`<button data-type="${n}" aria-pressed="${!i}" style="--t:${palette.natures[n]}">${n}</button>`).join('')}</div>
<div class="chips" role="group" aria-label="Era">${eras.map((e,i)=>`<button data-era="${e.name}" aria-pressed="${!i}">${e.name}</button>`).join('')}</div>
<div class="chips" role="group" aria-label="Realm">${['Somnia','Earth','Both'].map(n=>`<button data-realm="${n}" aria-pressed="${n==='Both'}">${n==='Both'?'Both realms':n}</button>`).join('')}</div>
<div class="chips" role="group" aria-label="Text length">${['Short','Standard','Long'].map(n=>`<button data-length="${n}" aria-pressed="${n==='Standard'}">${n}</button>`).join('')}</div>
<div class="cardgrid three">${templateSet.map(([id,name,note])=>`<figure>${shot(`data-template="${id}"`,name+' template')}<figcaption><b>${name}</b><em class="status ${awaiting.includes(id)?'draft">draft':'locked">locked'}</em><p>${note}</p></figcaption></figure>`).join('')}</div></section>
<section id="back"><h2>Card backs</h2><p>Every card in a deck should share one back, so face-down cards look the same.</p><div class="backwrap">${brandTile('Insomnia-Back','Main back · 5∶7',false,false)}${brandTile('Insomnia-Back-Alt','Alternate back · 5∶7',false,false)}</div></section>
<section id="logos"><h2>Logos</h2><div class="assetgrid symbols">${brandTile('Insomnia-Reverse','Wordmark',true)}${brandTile('Mark-Reverse','Eye mark',true)}${brandTile('App','App icon')}</div><p class="note">Versions for light backgrounds are on the <a href="#brand">Brand</a> page.</p></section>
<section id="types"><h2>Dream types</h2><p>One white symbol on one color. Every Somni has exactly one type.</p><div class="typegrid">${Object.keys(palette.natures).map(typeCard).join('')}</div></section>`
