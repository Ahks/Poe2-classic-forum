# Customizing

*Part of [PoE2 Classic Forum](../README.md). Created with Claude.*

Edit the script in your userscript manager's editor. Changes take effect after you save and reload the page.

## Comment collapsing

Near the bottom of the script:

```js
const COLLAPSE_REPLIES = true;
```

| Value | Behavior |
|---|---|
| `true` | All comments start collapsed, including replies shown after expanding a parent. |
| `false` | Only top-level comments start collapsed. |

To turn off collapsing entirely, delete or comment out everything below the line `// ---------- collapse comments by default ----------`.

## Colors

All colors are CSS variables at the top of the stylesheet, inside the `.poe2-community { ... }` block:

```css
--cf-text:      #a38d6d;   /* body text */
--cf-link:      #a38b63;   /* links */
--cf-name:      #b99c74;   /* titles */
--cf-head:      #cec59f;   /* headers, hover */
--cf-row-odd:   #0f0f0f;
--cf-row-even:  #1a1b18;
--cf-line:      #1b1b1b;   /* row separators */
```

Change a value once and it applies everywhere that variable is used.

## Fonts and text size

Body text uses `13px Verdana` to match the PoE1 forum. Search the script for `13px Verdana` and `10.4px Verdana` (small text such as dates and author lines) to adjust sizes.

Section headers use `FontinSmallCaps`, which the PoE2 site already loads. Replace it with another font name in the `.subcategory-banner, .post-header` rule if preferred.

## Row density

- Category rows: `padding: 5px 10px` in the `.category-link` rule.
- Thread rows: `padding: 4px 6px` in the `.feed-item` rule.
- Thread list columns: `grid-template-columns: 1fr 130px 120px` in the `.compact-feed__content` rule (title, comment count, tag).

## Page width

The content is limited to `max-width: 1012px`, the width of the PoE1 forum. Change it in the `.poe2-community` rule, or remove the line to use the full window width.

## Default-mode excerpts

In Default display mode, thread previews are cut to two lines by `max-height: 3em` in the `.default-feed__text-lead-in` rule. Increase it to show more, or add `display: none !important;` to hide previews completely.

## Keeping your changes

Userscript managers may overwrite local edits when the script updates. Options:

- Turn off automatic updates for this script in your manager, or
- Fork the repository and install the script from your fork.
