function brandTile(file,label,dark=false,vector=true){
 const preview=vector?'svg':'webp'
 const links=(vector?['svg','png']:['png']).map(ext=>`<a download="${file}.${ext}" href="brand/${file}.${ext}">${ext.toUpperCase()}</a>`).join('')
 return `<figure class="asset"><button data-preview="${file}.${preview}" class="${dark?'night':''}" aria-label="Enlarge ${label}"><img src="brand/${file}.${preview}" alt="${label}"></button><figcaption><b>${label}</b><span>${links}</span></figcaption></figure>`
}
const brandPage=`${intro('Visual identity · Direction 01','Brand','The town sleeps below. Somnia hangs above it. A single orange thread carries Aura between the two.')}
<div class="assetgrid prints">${brandTile('Insomnia-Brand','Brand sheet',false,false)}${brandTile('Insomnia-Back','Card back · 5∶7',false,false)}${brandTile('Insomnia-Back-Alt','Alternate card back · 5∶7',false,false)}</div>
<p class="note">The card back is a 1060 × 1484 px concept. The gold is illustrated. Fit the artwork to the printer’s bleed and safe area before production.</p>
<h2>Wordmarks</h2><p>INSOMNIA names the franchise. Somni is the name of the beings who inhabit it.</p>
<div class="assetgrid words">${brandTile('Insomnia','Midnight')}${brandTile('Insomnia-Reverse','Ivory',true)}</div>
<h2>The mark</h2><p>Two crescents form an eye around a four-point star. The crescents stand for the two worlds. The star marks the first spark of an idea.</p>
<div class="assetgrid symbols">${brandTile('Mark','Eye')}${brandTile('Mark-Reverse','Reverse',true)}${brandTile('App','App icon')}</div>
<h2>Dream types</h2><div class="assetgrid icons">${Object.entries(palette.natures).map(([name,value])=>brandTile(name,name).replace('</figcaption>','<code>'+value+'</code></figcaption>')).join('')}</div>
<h2>Color</h2><div class="swatches">${[['navy','Midnight'],['blue','Somnia Blue'],['orange','Aura Orange'],['gold','Lunar Gold'],['cream','Dream Ivory']].map(([key,label])=>`<div><div style="background:${palette[key]}"></div><b>${label}</b><code>${palette[key]}</code></div>`).join('')}</div>
<p><a class="download" download="palette.json" href="brand/palette.json">Save palette · JSON</a></p>
<h2>Using the identity</h2><div class="panel"><h3>Type &amp; scale</h3><p>Use Playfair Display for character names and story titles. Set dates, rules and small labels in Inter. Leave the width of the first I clear around the wordmark. Below 150 px wide, use the eye alone.</p><h3>Card faces</h3><p>Keep the nature glyph beside its name. Give the creature the largest area and reserve an ivory strip for its story. Zeitgeist artwork reaches the border, with the orange thread carrying the eye across the scene.</p><h3>Files</h3><p>Use SVG for scalable artwork and PNG for raster images. The vectors simplify the painted designs. Individual files can be saved using the links under each preview.</p></div>`
