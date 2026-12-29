# INSOMNIA

Generated static site. See the main README for the card system and deployment.

## Editing

- roster.js selects the main cast. The build sorts names alphabetically. All remaining cast.js entries appear under Somni Ideas → Character sketches, with their art and cards intact. The 100 dream prompts live in atlas.js. Stable identifiers link entries across files.
- cast.js holds bios, abilities and card editions. Give each edition a unique slug, an assets/slug.webp preview and an originals/slug.png for download. New profiles need an assets/id.webp sprite and a chronology.js date.
- canon.js holds twins, Kindred, Distortions and the published rules. CANON.md in the repository root is the full text.
- forms.js holds illustration mappings. A Somni has a Basic form and at most one Zeitgeist form. Nothing else adds a design.
- The Somni page is a grid of sprites that link to each profile. Without a sprite, a Somni shows its Basic art, or its type symbol. lapse.png is a stand-in made from his art.
- assets/sprites/ holds the pixel sprites (64 x 64; spore, spore-z and lapse are 96 x 96 and not in sheet.png) with clear backgrounds: id.png for the Basic form, id-z.png for the Zeitgeist, and sheet.png with all of them in 64 px cells. A Somni page shows its sprites when the files exist. Always scale them by whole numbers with image-rendering: pixelated.
- chronology.js uses provisional dates, with 2050 as the reference year for printed ages. Negative years mean BCE.
- lore.js contains world mechanics, society and story questions. Add story milestones to events in timeline.js. The year list is generated from chronology.js. Keep proposals labeled.
- game.js holds the tabletop rules and open decisions. Update calculate() in app.js and the no-script example in game.js together.
- brand.js builds the Brand tab. Keep the vector and PNG files in brand/ and maintain palette.json. Include a WebP preview for each large printed design.
- template.html contains the tab bar. export.cjs checks the cards and generates the pages. style.css controls layout. app.js adds filtering, modal images and carousel controls. cards.js, cards-page.js, cards-view.js and card-engine.js make up the Cards tab.
- Run node export.cjs after changes. Publishing this folder makes lore spoilers and originals public.
