// Cards tab. Runs at build time through export.cjs.
const templateSet=[
 ['basic','Basic','Silver border. The bottom section takes the color of the dream type.'],
 ['first-thought','First Thought','White border and white bottom section. The standard version.'],
 ['first-thought-full','First Thought · Full art','Art to every edge with no tint, and a thin gold line border.'],
 ['zeitgeist','Zeitgeist','Gold border. The art fades into a black bottom section.'],
 ['zeitgeist-full','Zeitgeist · Full art','Gold border. The art fills the whole card with no black sections.'],
 ['zeitgeist-novelty','Novelty','For a Somni born in Zeitgeist. Iridescent border with star studs.'],
 ['zeitgeist-mythic','Mythic','For a permanent Zeitgeist. Midnight and gold border over a night sky.']]
const eraFor=o=>{const s=cast.find(x=>x.name===o.name);if(!s)throw Error('Card check: '+o.name+' is not in cast.js');return eraOf(s.id).name}
const realmFor=o=>realms[cast.find(x=>x.name===o.name).id]||''
const awaiting=[] // templates not approved yet
const kindOf=o=>templateSet.find(t=>t[0]===o.template+(o.special?'-'+o.special:o.fullArt?'-full':''))[1]
const shot=(attrs,label)=>`<button class="shot" ${attrs} aria-label="Enlarge ${label}"><img alt="${label}" width="500" height="700"></button>`
const typeCard=name=>`<figure class="typecard"><div class="tab" style="background:${palette.natures[name]}"><img src="brand/${name}-White.svg" alt=""></div><figcaption><b>${name}</b><code>${palette.natures[name]}</code><span class="files"><a download href="brand/${name}-White.svg">White</a><a download href="brand/${name}.svg">Color</a></span></figcaption></figure>`
const cardsPage=`<div class="intro"><small>Card set</small><h1>Cards</h1><p>Each card is a locked template with its own art, words and numbers.</p></div>
<nav class="chips" aria-label="Cards sections"><a href="#library">Cards</a><a href="#templates">Templates</a><a href="#back">Card back</a><a href="#logos">Logos</a><a href="#types">Dream types</a><a href="studio.html">Studio ↗</a></nav>
<noscript><p class="panel">Cards are drawn in the browser. Turn on JavaScript to see them.</p></noscript>
<section id="library"><h2>Cards <small>· ${cardSet.length}</small></h2><div class="cardgrid">${cardSet.map(o=>`<figure>${shot(`data-card="${o.id}" data-tag="${eraFor(o)}" data-place="${realmFor(o)}"`,o.name+' · '+kindOf(o))}<figcaption><b>${o.name}</b><span>${kindOf(o)}</span><em class="status ${o.status}">${o.status}</em><span class="warn" hidden>Text is too long for this template</span></figcaption></figure>`).join('')}</div></section>
<section id="templates"><h2>Templates</h2><p>Pick a dream type, era, realm or text length. Borders, icon tab and footer hold their position. Longer text only raises the panel, and the art stays put behind it.</p>
<div class="chips" role="group" aria-label="Dream type">${Object.keys(palette.natures).map((n,i)=>`<button data-type="${n}" aria-pressed="${!i}" style="--t:${palette.natures[n]}">${n}</button>`).join('')}</div>
<div class="chips" role="group" aria-label="Era">${eras.map((e,i)=>`<button data-era="${e.name}" aria-pressed="${!i}">${e.name}</button>`).join('')}</div>
<div class="chips" role="group" aria-label="Realm">${['Somnia','Earth','Both'].map(n=>`<button data-realm="${n}" aria-pressed="${n==='Both'}">${n==='Both'?'Both realms':n}</button>`).join('')}</div>
<div class="chips" role="group" aria-label="Text length">${['Short','Standard','Long'].map(n=>`<button data-length="${n}" aria-pressed="${n==='Standard'}">${n}</button>`).join('')}</div>
<div class="cardgrid three">${templateSet.map(([id,name,note])=>`<figure>${shot(`data-template="${id}"`,name+' template')}<figcaption><b>${name}</b><em class="status ${awaiting.includes(id)?'draft">draft':'locked">locked'}</em><p>${note}</p></figcaption></figure>`).join('')}</div></section>
<section id="back"><h2>Card back</h2><p>One back for every edition, so face-down cards look the same.</p><div class="backwrap">${brandTile('Insomnia-Back','Card back · 5∶7',false,false)}</div></section>
<section id="logos"><h2>Logos</h2><div class="assetgrid symbols">${brandTile('Insomnia-Reverse','Wordmark',true)}${brandTile('Mark-Reverse','Eye mark',true)}${brandTile('App','App icon')}</div><p class="note">Versions for light backgrounds are on the <a href="#brand">Brand</a> page.</p></section>
<section id="types"><h2>Dream types</h2><p>One white symbol on one color. The first type on a card sets the tab.</p><div class="typegrid">${Object.keys(palette.natures).map(typeCard).join('')}</div></section>`
