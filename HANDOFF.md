# INSOMNIA   /   Card studio and project handoff

Open Site/index.html for the project or Site/studio.html for the card editor. Both work without a server. The separate Insomnia-Handoff.html combines them in a single offline edition.

## Making a card

1. Select Genesis, Zeitgeist, Basic, Human, Era, Region or Catalyst. Load an Examples JSON or open a Templates JSON to begin with empty fields.
2. Choose the artwork and adjust the crop. Framed Somni art fills a window about 832 × 650 px. Full art uses the whole 1000 × 1400 card. Human art fills an 820 × 764 px window. Era, Region and Catalyst need no art.
3. Select the dream type for Somni. The white symbol sits on its official color. The first listed type controls a dual-type tag. Type-specific frames are in the eight subfolders of Templates. The three neutral Somni frames leave the symbol blank.
4. Save editable card writes JSON including the artwork. Export card PNG flattens the image. Frame only and Frame + text create transparent overlays to place above matching artwork. Save edits before closing. No server stores drafts.
5. The 1000 × 1400 RGB images are design proofs. Set physical trim, bleed and color profile with the printer.

## Current decisions

Skip 016 belongs to Daydream. Preserve the blue #217ECC tag and white winged cloud. Basic uses the moonlit roofs. The standard Genesis is the core form in front of PREHISTORY. The blue woodblock waterspout art is its rare full art. Prehistory is the origin period. The historical medium does not date the event. The earlier profile and Sky Tide cards remain archival. A new Skip Zeitgeist card is still open. Andor demonstrates the template. Example gameplay text, numbers and stakes remain provisional.

## Developer handoff

Publish the Site folder as the static root. Review lore spoilers and original artwork before public release. See Site/README.md for the content map. Run node export.cjs inside Site after changing the project data. This regenerates the directory and readers. The editor is independent. Edit Site/studio.html directly. Source/renderer.js and Source/controls.js are readable snapshots of the embedded scripts, with the example image array omitted. Source/types.json records the palette. The white SVG files in Skip are designed for colored backgrounds. The Brand page retains the original colored marks.

For each approved card, retain the export and JSON, copy the PNG to Site/originals and add a WebP preview under Site/assets with the same slug. Add the slug and edition to the matching character in Site/cast.js and rebuild. Check the character carousel, image download, type badge and rules before committing. The single-file handoff is a snapshot and does not sync with a live repository.
