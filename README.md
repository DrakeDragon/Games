# The Storybook Arcade — Christmas Edition: Level 99

Complete static GitHub Pages release. No build step, libraries, accounts, ads or external artwork dependencies.

## What is included
- 45 game listings (38 original + 7 new), 45 game covers and one Christmas marquee.
- 27 original/full README guides (20 existing + 7 newly supplied).
- Christmas theme by default, with a Classic look toggle that remembers your preference where browser storage is available.
- CSS snowfall, aurora, glowing Christmas lights, candy-cane accents and a dedicated Christmas & Winter collection.
- Effects toggle pauses motion and automatic carousel rotation. Respects device reduced-motion preference.
- Existing favorites key, randomized library, search, filters, sorting, rotating spotlight and play links retained.
- New releases: Hollow Hour, Echoes of the Void, Umbral Eras, Peel & Place, Underneath, Jingle’s Reindeer Rescue, Scorchfall.
- All new guide URLs copied directly from the supplied README files. Prior latest-drop flags moved to the seven new releases; prior new-arrival flags retained.

## Deploy to GitHub Pages
1. Download and extract this ZIP.
2. Open your existing arcade repository (the Games repository, not an individual game repository).
3. Upload the extracted contents to the same publishing folder as your existing index.html. Keep assets/ and guides/ intact, and include .nojekyll. Overwrite matching files.
4. Commit your changes. Open the existing arcade URL once GitHub Pages has finished publishing. Refresh if needed.

The CSS and JavaScript are embedded in index.html to avoid old external-file cache problems. style.css and app.js are matching copies for future editing; if editing them independently, synchronize the embedded versions too.

## Verification and limits
- All 45 cover images and marquee decode successfully; all guide paths resolve locally.
- Original 38 game entries, all original game art and all original guides preserved, except latest-drop flags intentionally updated.
- JavaScript syntax checked. Chromium render and interaction checks passed at 320, 390, 430 and 1440 CSS-pixel widths: search, latest and seasonal filters, favorites, manual carousel controls, theme switching, image loading and no horizontal overflow. Normal browser navigation was blocked in the test environment; local assets were embedded for the render-only tests. Storage persistence across page reloads and live GitHub URL reachability were not independently verified.
- Individual game projects are unchanged; this package updates only the arcade hub. Artwork is promotional illustration, not gameplay screenshots.
