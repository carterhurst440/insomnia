# INSOMNIA

Open index.html or publish the folder on GitHub Pages. No runtime dependencies. The standalone reader embeds the illustrations and cards. The website uses 16 independent HTML documents. Publish all of them together. The single-file reader uses CSS fragment navigation with one visible page at a time, even without scripts. Search, zoom, card downloads and the calculator use JavaScript.

## Editing

- roster.js selects the main cast. The build sorts names alphabetically. All remaining cast.js entries appear under Somni Ideas → Character sketches, with their art and cards intact. The 100 dream prompts live in atlas.js. Stable identifiers link entries across files.
- cast.js holds bios, abilities and card editions. Give each edition a unique slug, an assets/slug.webp preview and an originals/slug.png for download. New profiles need an assets/id.webp sprite and a chronology.js date.
- forms.js holds the two-form rule and illustration mappings. A Somni has a natural form and at most one transformation, Zeitgeist or Distorted. Mythic, Novelty and Forsaken never add a design. First Thought is a year. Do not add a separate illustration for it.
- chronology.js uses provisional dates, with 2050 as the reference year for printed ages. Negative years mean BCE.
- lore.js contains world mechanics, society and story questions. Add story milestones to events in timeline.js. The year list is generated from chronology.js. Keep proposals labeled.
- game.js holds the tabletop rules and open decisions. Update calculate() in app.js and the no-script example in game.js together.
- brand.js builds the Brand tab. Keep the vector and PNG files in brand/ and maintain palette.json. Include a WebP preview for each large printed design. The reader embeds all individual downloads.
- template.html contains the five tabs. export.cjs generates pages and includes assets. style.css controls layout. app.js adds filtering, modal images and carousel controls.
- Run node export.cjs after changes. Publish index.html, ideas.html, lore.html, game.html, brand.html and all somni-*.html alongside brand, assets, originals, style.css and app.js. Insomnia-Reader.html and Somni-Forms.html are separate downloads. Publishing this folder makes lore spoilers and originals public.
