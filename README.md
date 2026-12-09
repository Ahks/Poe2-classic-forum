# PoE2 Classic Forum

A Firefox/Chrome userscript that gives the **Path of Exile 2 community pages** (`pathofexile2.com/community`) the look of the classic **Path of Exile 1 forum** (`pathofexile.com/forum`): dense tables, alternating dark rows, Verdana text in the familiar tan palette, and comments that start collapsed.

> **Built with Claude.** This entire project was created with [Claude](https://claude.ai), Anthropic's AI assistant. That covers inspecting both sites, writing the CSS and JavaScript, testing in a live browser, and writing this README and the docs. A human asked for it and reviewed it; Claude did the work.

---

## Features

| Page | Change |
|---|---|
| Category index (`/community`) | The large category cards become a single forum table with a "Forums" header, alternating row colors, small icons, bold category names and one-line descriptions. |
| Thread lists (`/community/<category>`) | Each thread becomes one compact row: votes, title and author, comment count, then the category tag, similar to the PoE1 *Thread / Replies / Last Post* columns. |
| Thread pages (`/community/post/<id>`) | Posts and comments use the PoE1 post gradients, 13px Verdana body text and tan link colors. |
| Comments | **Collapsed by default.** Each comment shows only its author and time, with the site's own "Click to expand" link. |
| Section headers | FontinSmallCaps titles on the dark gradient bar used by the PoE1 forum. |

The site header, navigation and footer are not changed.

## Installation

1. Install a userscript manager:
   - Firefox: [Violentmonkey](https://addons.mozilla.org/firefox/addon/violentmonkey/) or [Tampermonkey](https://addons.mozilla.org/firefox/addon/tampermonkey/)
   - Chrome/Edge: [Violentmonkey](https://chromewebstore.google.com/detail/violentmonkey/jinjaccalgkegednnccohejagnlnfdag) or [Tampermonkey](https://chromewebstore.google.com/detail/tampermonkey/dhdgffkkebhmkfjojejmpbldmpobfkfo)
2. Open [`poe2-classic-forum.user.js`](poe2-classic-forum.user.js) on GitHub and click **Raw**. The userscript manager will offer to install it.
   Alternatively, create a new script in the manager and paste in the file contents.
3. Visit <https://pathofexile2.com/community>.

## Recommended setting

On any category page, set **Display** (top right, next to the search box) to **Compact**. This produces the closest match to the PoE1 thread list. The site remembers the choice.

In **Default** mode the script still applies, but each thread keeps a two-line text excerpt (images in previews are hidden).

## Configuration

One option is exposed near the bottom of the script:

```js
const COLLAPSE_REPLIES = true;   // false = only collapse top-level comments
```

- `true`: every comment starts collapsed, including replies revealed when you expand a parent.
- `false`: only top-level comments start collapsed; expanding one shows its replies in full.

Colors, fonts and spacing are all CSS variables and rules at the top of the script. See [docs/customizing.md](docs/customizing.md).

## Documentation

- [How it works](docs/how-it-works.md): what the script changes and why it is built this way
- [Customizing](docs/customizing.md): changing colors, fonts, row density and comment behavior
- [Troubleshooting](docs/troubleshooting.md): common problems and how to fix them
- [Changelog](CHANGELOG.md)

## Limitations

- The PoE2 community data does not include thread/post counts per category or "last post" information, so those PoE1 columns cannot be recreated with styling alone.
- The script depends on the site's current CSS class names (for example `.feed-item`, `.category-link`, `.comment`). If Grinding Gear Games changes the markup, parts of the styling may stop applying until the selectors are updated.
- The opening post of a thread is never collapsed; the site does not provide a collapse control for it.

## Privacy

The script makes no network requests, stores nothing, and only changes how pages look in your own browser. It runs only on `pathofexile2.com`.

## Credits

- Created entirely with **[Claude](https://claude.ai)** by Anthropic.
- Visual reference: the Path of Exile 1 forum by Grinding Gear Games.

## Disclaimer

This is an unofficial fan project. It is not affiliated with or endorsed by Grinding Gear Games. *Path of Exile* is a trademark of Grinding Gear Games.

## License

[CC0 1.0 Universal](LICENSE). The work is dedicated to the public domain; no attribution is required.
