# Troubleshooting

*Part of [PoE2 Classic Forum](../README.md). Created with Claude.*

## Nothing changes

- Confirm the script is **enabled** in your userscript manager and that the manager itself is enabled.
- Check that you are on `https://pathofexile2.com/community` (or a page under it). Other parts of the site are intentionally untouched.
- Reload the page after installing or editing the script.
- In Chrome-based browsers with Manifest V3 managers (Tampermonkey 5+, Violentmonkey), you may need to enable **Developer mode** on the extensions page or allow user scripts in the extension's settings for scripts to run.

## Only some parts are restyled

The site's markup has probably changed. Open the browser's Inspector (`Ctrl+Shift+C`), click the element that is not styled, and compare its class names with the selectors in the script (for example `.feed-item`, `.category-link`, `.comment`). Update the selectors, or open an issue with a screenshot and the element's class names.

## Thread rows look tall or show images

Set **Display** to **Compact** on a category page. Default mode keeps a text excerpt per thread by design.

## Comments are not collapsing

- Comments that you expanded stay expanded until the page is reloaded. That is intended.
- If no comments collapse at all, check the browser console (`F12`, Console tab) for errors mentioning the script, and confirm the comment elements still have the classes `comment` and `comment__collapser`.

## A comment I expanded collapsed again

This can happen if the site rebuilds the comment with a new `id`, for example after certain actions. Please open an issue describing what you did before it happened.

## Another script or extension conflicts

Other style extensions (Stylus, Dark Reader and similar) can override or be overridden by this script. Disable them for `pathofexile2.com` to test.

## Reporting a problem

When opening an issue, include:

- Browser and version
- Userscript manager and version
- The page URL
- A screenshot
- Any console errors
