# INSOMNIA

Insomnia card game and anime. This repository holds the project website, the card studio and the card files.

## The project

Every night, sleeping humans lend part of their consciousness to **Somnia**, a world of dream beings called **Somni**. The energy they draw from it is **Aura**. When a product called WAKE makes sleep optional, Somnia starts to vanish and the Somni cross into the waking world, where their battles become a spectator sport.

- **INSOMNIA** is the franchise. **Somni** names both the beings and the trading card game.
- **Dream types:** Daydream, Lucid, Hallucination, Nightmare, Fantasy, Slumber, Wonder, Dread.
- **Card editions with templates:** Genesis, Zeitgeist, Basic and Distorted for Somni, plus Human, Era, Region and Catalyst.
- **Story cast:** Andor, Aster, Atom, Atom D (Atom after its 1945 Distortion), Gullet, Lurch, Margin, Mire, Pursuit, Skip, Tuck. Everyone else is a character sketch in Ideas (`Site/roster.js`).

## What is in the site

| Page | File | Contents |
| --- | --- | --- |
| Somni | `index.html`, `somni-*.html` | Cast directory and 13 character profiles with art and cards |
| Ideas | `ideas.html` | Lore and timeline, then 100 dream prompts and character sketches with search |
| Game | `game.html` | Aura tournament rules in development, with a stakes calculator |
| Brand | `brand.html` | Wordmark, eye mark, type symbols, palette, card back |
| Cards | `cards.html` | Card set, locked templates, card back, logos, dream types |
| Studio | `studio.html` | Card editor, opened from Cards. Saves JSON, exports 1000 × 1400 PNG |

## Repository layout

| Folder | Purpose |
| --- | --- |
| `Site/` | The website, published as the web root |
| `Source/` | Original studio script snapshots. Replaced by `Site/card-engine.js`, kept for reference |
| `Templates/` | Empty card templates, with type-specific frames in subfolders |
| `Examples/` | Filled example cards to load in the studio |
| `Skip/` | Approved Skip 016 artwork, white type symbols, font licenses |
| `HANDOFF.md` | The original handoff notes, unchanged |

Only `Site/` is served on the website. Everything here is visible in the GitHub repository while it is public.

## Editing

The pages are generated. Change the data files, not the HTML:

| To change | Edit in `Site/` |
| --- | --- |
| Characters, abilities, card editions | `cast.js` |
| Who is in the main cast | `roster.js` |
| Genesis dates and eras (Ancient, Primitive, Modern) | `chronology.js` |
| Dream prompts | `atlas.js` |
| Natural and transformed forms | `forms.js` |
| Lore and story events | `lore.js`, `timeline.js` |
| Game rules | `game.js`, plus `calculate()` in `app.js` |
| Cards in the set | `cards.js`, with art in `cards/` |
| Cards page layout | `cards-page.js`, `cards-view.js` |
| Brand page | `brand.js`, `brand/palette.json` |
| Page shell and styles | `template.html`, `style.css` |

`studio.html` is the exception. Edit it directly.

Preview locally (Node is the only requirement):

```sh
cd Site
node export.cjs
```

Then open `Site/index.html`. Use a local server to see the Cards tab, since browsers block drawing local image files. More detail is in `Site/README.md`.

## Root Designs and cards

**Root Designs** are the core look of each Somni, without any card design: the Basic form and its one Zeitgeist form. They appear on the Somni profiles and live in `Site/assets/` (preview) and `Site/originals/` (full size). Card art is separate and lives in `Site/cards/`. Updating a Root Design does not change any card.

## Canon

`CANON.md` is the official rulebook for Somni identity and lifecycle (revision 1.0). It replaces every earlier convention, including anything in `HANDOFF.md`. The build enforces the parts it can check: one type per Somni, two forms at most, unique Somni IDs, twins with a shared Genesis, and cards that match their character. Relationships (twins, Kindred, Distortions, Crown history) are recorded in `Site/canon.js`.

## Card system

Cards are never redrawn as whole images. Each one is three layers: the art, a locked template on top, and the words.

- `Site/card-engine.js` draws every frame, for both the Cards tab and the Studio. **The Somni card design was locked by Carter on December 30, 2026** (banners, moons, die and dice count), with the edge-to-edge art, bands, gold bar, full-art fade and obsidian border he added later that day. New cards and wording follow it; change the look only when he asks. Its `FRAME` values (borders, text positions, footer) and `TYPES` values (icons and colors) are locked. Change them only to change the design of every card.
- A Zeitgeist has a gold **Z** after its name (Mire Z), a Mythic has **ZM** (Mire ZM) and a Novelty has **ZN** (Mire ZN). A Distorted Somni has a split **D** (Aster D). The template adds the letters, so `name` stays the plain name.
- A Somni card has a suit banner in the top left corner: loose cloth hanging from the border in the dream type's color. It carries the suit symbol, the era symbol and, once it is set, the realm symbol. The name is beside it. At the top right are a die with the number of dice the Somni rolls (a Dread Zeitgeist's carries a plus, because it gains dice each turn) and the minimum Aura (`aura`) below. Down the right side hangs the Resolve banner, the twin of the suit banner: same cloth and tip, in the type color sinking into a starry night. One moon per point, each with its number inside, counted from the top, so the lowest moon left is the Resolve left. The moons match the card's border (`MOON`): white on Basic, silver on Genesis, gold on Zeitgeist, obsidian on Distorted, rainbow on Novelty. On a Distorted card it is torn, with the old type color below. `power: [3,4]` is [attack, Resolve]; Resolve goes up to 12. The moons sit in the same places on every card (`HANG` in `card-engine.js`), and the cloth stays 3.4 mm from the cut so print drift cannot reach it. Attack text makes room only when the banner hangs that low. `STATS` in `card-engine.js` picks their design: `numbers` (straight on the card, in use) or `corner` (a fold of the border, saved for later). It shows only the numbers a card has. The numbers on the cards now are placeholders: attack plus defense is 7 at 10 Aura, 9 at 15, 13 at 30 and 15 at 35. Resolve is the old defense number for now. They will be replaced once the fight rules are set. Below the art each attack has its own panel, with room on the right. Dice counts (`dice: [2,1]`) are supported but parked. A Genesis also has its origin in italics and a Zeitgeist its trigger. One function, `somniCard()`, draws every Basic, Genesis and Zeitgeist. `BODY` holds the background colors: one bold color per type, with no pattern and no gradient. `wash()` adds the mottled paper texture, the same on every card. The dice count sits on a brush stroke of night sky (`nightStroke`). The Resolve banner is the same night sky on every dream type and hangs flush against the border.
- Two looks. **Framed** (Basic, regular Zeitgeist): a Zeitgeist's art runs from border to border between gold rails; a Basic's art hangs in a picture frame in a deep shade of the type color, narrower than the words and clear of the Resolve banner (`FRAME.picture`). The wide art and the gold bar are what set a Zeitgeist apart. The rest of the card is one type color from top to bottom, with no separate section behind the moves. **Full art** (Genesis, rare Zeitgeist, Distorted): one unbroken picture that fades softly behind the words, with no panel. On both, a sword or shield sits inside a brushed ring with a dark center, one loop of metal paint, beside the move's name. An attack is gold and a block is silver, icon, ring and name alike. `MOVE` in `card-engine.js` lists the moves by title, so a new move needs adding there.
- The type's shared power appears only on Zeitgeist and Distorted cards, because it wakes only when a Somni transforms. On a framed Zeitgeist it sits in a gold bar that joins the border on both sides. On full art it is a loose label edged in gold (silver on a Distorted card). The wording is `POWER` in `card-engine.js`; the full rules are on the Game tab in `game.js`. Change both together.
- A framed Zeitgeist's art always has a light holo. A Distorted border is black obsidian.
- Each edition has its own border. A Basic is always framed. A Genesis fills the card with its character in front of its year. A Zeitgeist is framed. Full art is the rare version of a Genesis or Zeitgeist. Any of them can be a foil. A Zeitgeist's framed art fills a window about 944 × 650 px, a Basic's about 708 × 625 px. It gets shorter only when the words need more room.

| Card | Border | Layout |
| --- | --- | --- |
| Basic | White | Framed: art in a deep type-color picture frame on the color of its dream type |
| Genesis (`character: true`, required) | Textured silver holo | `poster()` stands the cut-out core form in front of its year in giant letters, printed like one worn poster in a faded shade of its type (`POSTER`). The year comes from `title`. Add `float: true` if the character flies, so it gets no ground line. The year is gold foil and is not repeated under the name. A custom picture with the year in it goes in `poster` and replaces the automatic one |
| Zeitgeist | Gold | Framed, with a gold Z after the name and the trigger in its own strip |
| Full art: a Genesis with a `painted` scene, and a Zeitgeist with `fullArt: true` | Same as the edition | The art fills the card, with the same header and attacks straight on it. No tint. The engine picks dark lettering for pale, calm art and ivory for dark or busy art. Nothing sits behind the words: no blur, no tint. |
| Novelty (`special: 'novelty'`) | Iridescent, with star studs | Zeitgeist layout with pastel lettering and star dust |
| Mythic (`special: 'mythic'`) | Midnight blue and gold, with star studs | Zeitgeist layout on a night sky |
| Distorted (`template: 'distorted'`) | Black, fractured. Old type color runs into the new one | Always full art. The banner is torn, with the old type color showing below. The D and the year of the Distortion are split between both colors, beside what it used to be. What changed is in italics above the attack |

Cards that are not Somni look nothing like them:

| Card | Look |
| --- | --- |
| Era, Region (`template: 'era'`, `'region'`) | One giant symbol, one big word and one small line. No frame. It matches the symbol on a Somni card's banner |
| Catalyst (`'catalyst'`) | The same style, with a giant Z. The rule is a draft |
| Human (`'human'`) | A printed sports card in neutral stone and charcoal with the white Basic border. The name sits on a plain bar that is part of the frame. Set `lineArt: true` for a drawing on plain paper |

The engine draws the scenery on Era, Region and Catalyst cards. Add `art` to a card to replace it. Two pictures for possible special versions are in `Examples/Art`.

Small print sits in the bottom corners: INSOMNIA™ and © year on the left, set name and collector number on the right. `PRINT` in `card-engine.js` holds the year and company for every card. The set name sits above the collector number. The first three sets are Ancient Base Set, Primitive Base Set and Modern Base Set. A Somni is always in the set of its own era, and the build checks it. Other cards are in Ancient unless `set` says otherwise. Company is empty until it is chosen. Collector numbers follow the order of `cards.js`, counted separately in each set.

The border tells the edition. The bottom of the border rises into a tag, in one continuous piece, that names it: Basic, Genesis, Zeitgeist, Novelty, Mythic or Distorted.

Record a Distortion in `Site/canon.js` and every card of the earlier identity shows the year it ended: the full lifespan on a Genesis, a THROUGH label on the rest.

The banner on every Somni card has an era symbol: a stone with a flame for Ancient (before 1 CE), a coin with a castle tower for Primitive (1 to 1599), a square with a lightning bolt for Modern (1600 on). The badge comes from the Genesis year in `chronology.js`, so it never needs to be typed.

A realm symbol below it shows where the Somni can exist: Somnia, Earth or both. Set it once per Somni in `realms` in `chronology.js`. Without an entry, there is no symbol. The game rule behind it is still open.

- `Site/cards.js` lists the cards as data: template, name, dream type, Aura, text and art file.
- `Site/fonts/` holds the card fonts (Fraunces, Lora, and Archivo for the giant years), so a card looks the same on every device.
- Longer text shrinks slightly first. Very long text then starts higher, by up to 196 px, and past that the Cards tab shows a warning. The name never moves.

**Standard Basics are one matching set.** Each is a square painted scene supplied by Carter, saved as `Site/cards/<name>-basic-scene.webp`. The frame shows about nine tenths of a square picture's height, so `crop.y` picks which part. Leave some room at the top and bottom of new scenes. One-off paintings stay in the set as alternate art (`alternate:true`).

**Character sheets:** the Somni page ends with two sheets to download, one of every form and one of every pixel sprite. `Site/sheets.js` draws them in the browser from the main cast (`Site/roster.js`), so they never need updating by hand. A form shows up once its picture is in `Site/assets`, a sprite once its file is in `Site/assets/sprites`.

**Print-size downloads:** every card saves at 2000 × 2800. `Site/hires.js` runs a second copy of the engine on canvases with twice the pixels, so the engine itself still thinks in 1000 × 1400 and a design change needs no work there. The Cards tab can also pack an edition, or every card, into one ZIP.

**Editions:** the Cards tab groups cards as Basic, Zeitgeist and Genesis, with a switch for the finishes each one is printed in. One record in `Site/cards.js` covers every finish. `window` sets how a full-art Zeitgeist picture is cropped inside the framed window. A Basic can use a transparent cut-out of the character instead of a painted scene (`character: true`). It stands in front of its own background (`scene`), or its type's locked pattern (`PATTERN`) until there is one: Daydream wisps, Lucid grid, Hallucination warped rings, Nightmare closing jaws, Fantasy diamonds, Slumber quilt and moons, Wonder sunburst, Dread sinking lines. When a Somni has a painted Basic too, the cut-out is kept as alternate art (`alternate: true`).

**To add a card:** save the art, without text or borders, in `Site/cards/`, then add a record to `cards.js`. Use `status: 'draft'` until it is approved. The build stops if a dream type, template or art file is wrong.


Art sizes: Genesis 1000 × 1400 or larger. Basic 1000 × 1000 or larger, quiet at the top. Zeitgeist a square transparent PNG or art on black.

## Deployment

Vercel builds every push to `main`. `vercel.json` regenerates the pages and publishes `Site/`. There are no packages to install and no environment variables.

## Still open

- How abilities, timing and player choices resolve battles, plus fighter minimum stakes, draws and ties.
- Final art and minimum Aura for the Skip Zeitgeist card. The current one is a draft.
- Card text, numbers, stakes and Genesis dates are provisional.
- Print trim, bleed and color profile need to be set with the printer.
