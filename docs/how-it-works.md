# How it works

*Part of [PoE2 Classic Forum](../README.md). Created with Claude.*

## Overview

The script has two parts:

1. **A stylesheet**, injected with `GM_addStyle`, that restyles the community pages.
2. **A small JavaScript routine** that collapses comments when they appear.

Nothing is fetched, stored or sent anywhere.

## Why every rule starts with `.poe2-community`

`pathofexile2.com` is a single-page application: moving between the home page, the community pages and other sections does not reload the page. The script therefore runs on every `pathofexile2.com` page and stays loaded while you browse.

All community content is rendered inside an element with the class `poe2-community`. Scoping every CSS rule to that class means the styling applies only on community pages and has no effect on the rest of the site, without any URL checks.

## Why `GM_addStyle`

Injecting styles through the userscript manager, instead of adding a `<style>` tag manually, avoids problems if the site ever enforces a strict Content Security Policy. It also lets the styles load at `document-start`, before the page renders, so there is no flash of the original layout.

## Why `!important`

The site's own styles are specific and load after the userscript. `!important` makes sure the classic styles win without having to match the site's selector specificity rule by rule.

## Palette

Colors were measured from the live PoE1 forum:

| Variable | Value | Used for |
|---|---|---|
| `--cf-text` | `#a38d6d` | Body text |
| `--cf-link` | `#a38b63` | Links, author names |
| `--cf-name` | `#b99c74` | Category and thread titles |
| `--cf-head` | `#cec59f` | Section headers, link hover |
| `--cf-row-odd` | `#0f0f0f` | Odd table rows |
| `--cf-row-even` | `#1a1b18` | Even table rows |
| `--cf-line` | `#1b1b1b` | Row separators |

The post gradients (`--cf-post-a`, `--cf-post-b`) and header gradients (`--cf-bar`, `--cf-th`) are also taken from the PoE1 forum's computed styles.

## Thread list layout

In Compact mode the site lays out each thread with a CSS grid whose areas are `title`, `author`, `controls` and `tags`. The script rearranges those areas into one row:

```
title   | controls | tags
author  | controls | tags
```

with columns of `1fr 130px 120px`. This gives the PoE1 *Thread / Replies / Last Post* arrangement using the site's own elements.

## Comment collapsing

The script does **not** hide comments with CSS. It clicks the site's own collapse button on each comment. This keeps the site's real collapsed state, so its "Click to expand" link, reply tree and voting all behave normally.

The logic:

1. A `MutationObserver` watches the page for added elements. Checks are batched with `requestAnimationFrame`, so bursts of changes trigger a single pass.
2. Each pass looks at every `.comment` that has an `id`.
3. A comment is collapsed **once**, the first time it is seen. Its `id` is then remembered, so a comment you expand stays expanded.
4. If a comment is collapsed during a pass, its replies are skipped in that same pass. The site removes them from the page when the parent collapses, and recreates them when you expand it. Leaving them unrecorded means they are collapsed when they reappear (if `COLLAPSE_REPLIES` is `true`).

Comments loaded later, for example with "Show more comments", are new elements and are collapsed as they arrive.
