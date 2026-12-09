// ==UserScript==
// @name         PoE2 Community: classic PoE1 forum look
// @namespace    poe2-classic-forum
// @author       Ahks
// @license      CC0-1.0
// @version      1.1
// @description  Restyles pathofexile2.com/community to resemble the pathofexile.com/forum table layout
// @match        https://pathofexile2.com/*
// @match        https://www.pathofexile2.com/*
// @grant        GM_addStyle
// @run-at       document-start
// ==/UserScript==

// Created entirely with Claude (Anthropic's AI assistant): design, code, testing and documentation.
// See README.md for details.

// All rules are scoped to .poe2-community, which only exists on /community pages.
// The site is a single-page app, so injecting once on every page covers in-app navigation.

GM_addStyle(`
/* ---------- palette (from pathofexile.com/forum) ---------- */
.poe2-community {
  --cf-text:      #a38d6d;
  --cf-link:      #a38b63;
  --cf-name:      #b99c74;
  --cf-head:      #cec59f;
  --cf-row-odd:   #0f0f0f;
  --cf-row-even:  #1a1b18;
  --cf-line:      #1b1b1b;
  --cf-bar:       linear-gradient(to left, #0c0c0c, #0c0c0c 40%, #131313);
  --cf-th:        linear-gradient(#1e1f1e, #1b1b1b);
  --cf-post-a:    linear-gradient(#181818, #1a1b1b 10%, #1a1b1b 80%, #181818);
  --cf-post-b:    linear-gradient(#121212, #0f0f0f 10%, #0f0f0f 80%, #121212);

  max-width: 1012px !important;
  margin: 0 auto !important;
  font: 13px Verdana, Arial, Helvetica, sans-serif !important;
  color: var(--cf-text) !important;
  background: #000 !important;
  border: 1px solid #050505;
}
.poe2-community a { color: var(--cf-link) !important; }
.poe2-community a:hover { color: var(--cf-head) !important; }

/* ---------- section title bars ---------- */
.poe2-community .subcategory-banner,
.poe2-community .post-header {
  font-family: FontinSmallCaps, Verdana, sans-serif !important;
  font-size: 20px !important;
  color: var(--cf-head) !important;
  background: var(--cf-bar) !important;
  border-top: 1px solid #050505 !important;
  padding: 5px 10px !important;
  margin: 0 !important;
  text-transform: none !important;
  letter-spacing: 0 !important;
  text-shadow: none !important;
}
.poe2-community .subcategory-banner::before,
.poe2-community .subcategory-banner::after { display: none !important; }
.poe2-community .post-header__title {
  font: inherit !important;
  color: inherit !important;
  margin: 0 !important;
}
.poe2-community .feed__top-bar { padding: 0 !important; margin: 0 !important; }

/* ---------- category index (/community) as a forum table ---------- */
.poe2-community .category-overview {
  display: block !important;
  gap: 0 !important;
  padding: 0 !important;
}
.poe2-community .category-overview::before {
  content: "Forums";
  display: block;
  font: 20px FontinSmallCaps, Verdana, sans-serif;
  color: var(--cf-head);
  background: var(--cf-th);
  padding: 5px 10px;
  border-bottom: 1px solid #050505;
}
.poe2-community .category-link {
  display: flex !important;
  align-items: center !important;
  gap: 8px !important;
  min-height: 0 !important;
  padding: 5px 10px !important;
  margin: 0 !important;
  border: 0 !important;
  border-radius: 0 !important;
  border-top: 1px solid var(--cf-line) !important;
  box-shadow: none !important;
  background: var(--cf-row-odd) !important;
}
.poe2-community .category-link:nth-child(even) { background: var(--cf-row-even) !important; }
.poe2-community .category-link::before,
.poe2-community .category-link::after { display: none !important; }
.poe2-community .category-link .tag-thumbnail {
  flex: 0 0 28px !important;
  width: 28px !important; height: 28px !important; min-width: 28px !important; max-width: 28px !important;
  background: none !important; border: 0 !important; padding: 0 !important; margin: 0 !important;
}
.poe2-community .category-link .tag-thumbnail img { width: 100% !important; height: 100% !important; }
.poe2-community .category-link__title {
  font: bold 15px Verdana, Arial, sans-serif !important;
  color: var(--cf-name) !important;
  text-transform: none !important;
  letter-spacing: 0 !important;
  margin: 0 !important;
}
.poe2-community .category-link__description {
  font: 13px Verdana, Arial, sans-serif !important;
  color: var(--cf-text) !important;
  margin: 2px 0 0 !important;
}

/* ---------- thread lists (both Default and Compact display) ---------- */
.poe2-community .feed { gap: 0 !important; padding: 0 !important; }
.poe2-community .feed-item {
  display: flex !important;
  align-items: center !important;
  margin: 0 !important;
  height: auto !important;
  min-height: 0 !important;
  padding: 4px 6px !important;
  border: 0 !important;
  border-top: 1px solid var(--cf-line) !important;
  border-radius: 0 !important;
  box-shadow: none !important;
  background: var(--cf-row-odd) !important;
}
.poe2-community .feed-item:nth-of-type(even) { background: var(--cf-row-even) !important; }
.poe2-community .feed-item::before,
.poe2-community .feed-item::after { display: none !important; }
.poe2-community .feed-item > a,
.poe2-community .compact-feed,
.poe2-community .default-feed {
  background: none !important;
  border: 0 !important;
  box-shadow: none !important;
  padding: 0 0 0 6px !important;
  flex: 1 1 auto !important;
}
.poe2-community .compact-feed__title,
.poe2-community .default-feed__title {
  font: bold 13px Verdana, Arial, sans-serif !important;
  color: var(--cf-name) !important;
  text-transform: none !important;
  letter-spacing: 0 !important;
  margin: 0 !important;
}
.poe2-community .feed-author,
.poe2-community .interaction-controls__comment-count {
  font: 10.4px Verdana, Arial, sans-serif !important;
  color: var(--cf-text) !important;
}
.poe2-community .compact-feed__thumb,
.poe2-community .tag-thumbnail {
  flex: 0 0 24px !important;
  width: 24px !important; height: 24px !important; min-width: 24px !important; max-width: 24px !important;
  margin: 0 8px 0 0 !important;
}
/* compact rows: title/author | comment count | tag, like Thread | Replies | Last Post */
.poe2-community .compact-feed { align-items: center !important; }
.poe2-community .compact-feed__content {
  grid-template-areas: "title controls tags" "author controls tags" !important;
  grid-template-columns: 1fr 130px 120px !important;
  align-items: center !important;
  row-gap: 1px !important;
}
.poe2-community .compact-feed__tags { justify-content: flex-end !important; margin: 0 !important; padding: 0 !important; }
.poe2-community .compact-feed__controls { justify-content: center !important; }
.poe2-community .default-feed__text-lead-in {
  background: none !important; border: 0 !important;
  padding: 2px 0 !important; font-size: 12px !important; color: var(--cf-text) !important;
  max-height: 3em !important; overflow: hidden !important;   /* 2-line excerpt */
}
.poe2-community .default-feed__text-lead-in :is(img, video, iframe, figure, .spoiler) { display: none !important; }
.poe2-community .default-feed__text-lead-in * { font-size: 12px !important; margin: 0 !important; }

/* votes: shrink to a narrow column like the old status icon */
.poe2-community .feed-item__vote {
  position: static !important;
  height: auto !important;
  min-height: 0 !important;
  flex: 0 0 auto !important;
  flex-direction: row !important;
  align-items: center !important;
  gap: 2px !important;
  min-width: 52px !important;
  margin: 0 6px 0 0 !important;
  padding: 0 !important;
  font-size: 11px !important;
}
.poe2-community .vote__button { padding: 0 2px !important; min-width: 0 !important; }
.poe2-community .vote__button svg { width: 9px !important; height: 9px !important; }
.poe2-community .vote__count { min-width: 18px !important; margin: 0 !important; text-align: center !important; }

/* tags */
.poe2-community .tag {
  font: 10.4px Verdana, Arial, sans-serif !important;
  color: var(--cf-text) !important;
  background: #000 !important;
  border: 1px solid #2a2620 !important;
  border-radius: 0 !important;
  padding: 1px 5px !important;
}

/* ---------- thread view ---------- */
.poe2-community .comment--collapsed { padding-top: 4px !important; padding-bottom: 4px !important; }
.poe2-community .comment__expander { font: 10.4px Verdana, Arial, sans-serif !important; color: var(--cf-link) !important; }
.poe2-community .post { background: #000 !important; padding: 0 !important; }
.poe2-community .discussion-post,
.poe2-community .comment {
  font: 13px Verdana, Arial, sans-serif !important;
  color: var(--cf-text) !important;
  border-top: 1px solid var(--cf-line) !important;
  margin: 0 !important;
}
.poe2-community .discussion-post { background: var(--cf-post-a) !important; padding: 10px !important; }
.poe2-community .comment { background: var(--cf-post-b) !important; padding: 8px 10px 8px 58px !important; }
.poe2-community .comment:nth-of-type(odd) { background: var(--cf-post-a) !important; }
.poe2-community .comment-list { padding: 0 !important; }
.poe2-community .comment-list__sort { padding: 5px 10px !important; background: var(--cf-th) !important; }
.poe2-community .user-content,
.poe2-community .user-content p {
  font: 13px Verdana, Arial, sans-serif !important;
  color: var(--cf-text) !important;
  line-height: 1.4 !important;
}
.poe2-community .contribution-header {
  font: 10.4px Verdana, Arial, sans-serif !important;
  color: var(--cf-text) !important;
}
.poe2-community .contribution-header__author,
.poe2-community .profile-link {
  font: bold 12px Verdana, Arial, sans-serif !important;
  color: var(--cf-link) !important;
}
.poe2-community .user-content blockquote {
  background: #0c0c0c !important;
  border: 1px solid #2a2620 !important;
  color: #8f7d63 !important;
}
`);

// ---------- collapse comments by default ----------
// Uses the site's own collapse button, so "Click to expand" works normally.
// Each comment is auto-collapsed once (tracked by its id); anything you expand stays expanded.
const COLLAPSE_REPLIES = true;   // false = only collapse top-level comments

const seen = new Set();
function collapseNew() {
  const clicked = [];
  for (const c of document.querySelectorAll('.poe2-community .comment[id]')) {
    // Replies inside a comment collapsed in this pass are about to be removed by the site;
    // leave them unseen so they get collapsed when their parent is expanded.
    if (clicked.some(p => p.contains(c))) continue;
    if (seen.has(c.id)) continue;
    seen.add(c.id);
    if (!COLLAPSE_REPLIES && c.parentElement.closest('.comment')) continue;
    if (c.classList.contains('comment--collapsed')) continue;
    const btn = c.querySelector(':scope > .comment__collapser');
    if (btn) { btn.click(); clicked.push(c); }
  }
}

let queued = false;
new MutationObserver(() => {
  if (queued) return;
  queued = true;
  requestAnimationFrame(() => { queued = false; collapseNew(); });
}).observe(document.documentElement, { childList: true, subtree: true });
