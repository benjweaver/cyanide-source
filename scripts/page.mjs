// The landing page, drawn to match benjweaver.dev and apt.benjweaver.dev.

export const base = 'https://cyanide.benjweaver.dev'
export const name = "Ben Weaver's repo"
const site = 'https://benjweaver.dev'

const escape = (s) =>
  String(s)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')

// The site's icons (src/components/Icon.astro there), drawn inline.
const github =
  '<svg class="icon" viewBox="0 0 24 24" width="1em" height="1em" aria-hidden="true" focusable="false" fill="currentColor"><path d="M12 .5a11.5 11.5 0 0 0-3.64 22.41c.58.1.79-.25.79-.56v-2c-3.2.7-3.88-1.37-3.88-1.37-.52-1.33-1.28-1.69-1.28-1.69-1.05-.72.08-.7.08-.7 1.16.08 1.77 1.19 1.77 1.19 1.03 1.77 2.7 1.26 3.36.96.1-.75.4-1.26.73-1.55-2.55-.29-5.24-1.28-5.24-5.69 0-1.26.45-2.28 1.19-3.09-.12-.29-.52-1.46.11-3.05 0 0 .97-.31 3.17 1.18a11 11 0 0 1 5.77 0c2.2-1.49 3.17-1.18 3.17-1.18.63 1.59.23 2.76.11 3.05.74.81 1.19 1.83 1.19 3.09 0 4.42-2.7 5.4-5.26 5.68.41.36.78 1.06.78 2.14v3.17c0 .31.21.67.8.56A11.5 11.5 0 0 0 12 .5Z"></path></svg>'
const back =
  '<svg class="icon" viewBox="0 0 24 24" width="1em" height="1em" aria-hidden="true" focusable="false" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M19 12H5m6 6-6-6 6-6"></path></svg>'

const css = `
:root {
  color-scheme: light dark;
  --bg: #e3ebe5; --surface: #f3f7f4; --text: #14231b; --muted: #4a5c52;
  --border: #b7c8bc; --accent: #1f6b45; --accent-soft: #d0e0d5;
  --shadow: 0 1px 2px rgb(20 35 27 / 6%), 0 10px 28px rgb(20 35 27 / 7%);
  --font: system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, 'Helvetica Neue', Arial, sans-serif;
  --mono: ui-monospace, 'SF Mono', Menlo, Consolas, monospace;
}
@media (prefers-color-scheme: dark) {
  :root {
    --bg: #0e1813; --surface: #15211a; --text: #e8efe4; --muted: #9fb0a5;
    --border: #26362d; --accent: #86c79a; --accent-soft: #1a2e22;
    --shadow: 0 1px 2px rgb(0 0 0 / 30%), 0 10px 28px rgb(0 0 0 / 28%);
  }
}
*, *::before, *::after { box-sizing: border-box; }
html { -webkit-text-size-adjust: 100%; text-size-adjust: 100%; background: var(--bg); }
body { margin: 0; background: var(--bg); color: var(--text); font: 1.0625rem/1.6 var(--font); -webkit-font-smoothing: antialiased; }
.scene > *, main, footer { width: 100%; max-width: 44rem; margin-inline: auto; padding-inline: 1.25rem; }
h1, h2, h3, h4 { line-height: 1.15; text-wrap: balance; }
p { text-wrap: pretty; }
a { color: var(--accent); text-underline-offset: 0.18em; text-decoration-thickness: 1px; }
a:focus-visible { outline: 2px solid var(--accent); outline-offset: 3px; border-radius: 4px; }
code { font-family: var(--mono); font-size: 0.9em; }
.icon { flex: none; vertical-align: -0.125em; }
.scene { position: relative; isolation: isolate; padding: 1rem 0 clamp(9rem, 24vw, 15rem); background: url(/scenery/day.webp) center bottom / cover no-repeat; }
.scene::after { content: ''; position: absolute; inset: auto 0 0; z-index: -1; height: 3rem; background: linear-gradient(to bottom, transparent, var(--bg)); }
@media (prefers-color-scheme: dark) { .scene { background-image: url(/scenery/night.webp); } }
.scene + main > :first-child { margin-top: 0; }
.top { display: block; }
.top a { display: inline-flex; align-items: center; gap: 0.4rem; min-height: 44px; color: var(--muted); font-size: 0.9375rem; text-decoration: none; }
.top a:hover { color: var(--accent); }
header { display: grid; grid-template-columns: auto 1fr; gap: 1rem; align-items: center; margin: 1.25rem 0 1rem; }
header img { width: 64px; height: 64px; border-radius: 15px; background: var(--accent-soft); box-shadow: 0 0 0 1px var(--border); }
.eyebrow { margin: 0; color: var(--muted); font-size: 0.75rem; font-weight: 600; letter-spacing: 0.12em; text-transform: uppercase; }
h1 { margin: 0.1rem 0 0; font-size: clamp(1.9rem, 6vw, 2.6rem); letter-spacing: -0.02em; }
.lede { margin: 0 0 1rem; color: var(--muted); font-size: 1.125rem; }
.address { display: block; padding: 0.7rem 1rem; background: var(--surface); border: 1px solid var(--border); border-radius: 12px; overflow-wrap: anywhere; user-select: all; -webkit-user-select: all; }
h2 { margin: 2.5rem 0 0.5rem; padding-top: 1.25rem; border-top: 1px solid var(--border); color: var(--muted); font-size: 0.8125rem; font-weight: 600; letter-spacing: 0.12em; text-transform: uppercase; }
.tweak { padding: 1.15rem 0; border-bottom: 1px solid var(--border); }
.tweak h3 { margin: 0; font-size: 1.125rem; }
.tweak h3 a { color: var(--text); text-decoration: none; }
.tweak h3 a:hover { color: var(--accent); }
.tweak .version { color: var(--muted); font-weight: 400; font-size: 0.9375rem; }
.tweak p { margin: 0.35rem 0 0; color: var(--muted); }
.links { display: flex; flex-wrap: wrap; gap: 0 1.25rem; margin: 0.25rem 0 0; padding: 0; list-style: none; font-size: 0.9375rem; }
.links a { display: inline-flex; align-items: center; gap: 0.35rem; min-height: 44px; }
.buttons { display: flex; flex-wrap: wrap; gap: 0.75rem; margin: 0.75rem 0 1.25rem; }
button, .button { display: inline-flex; align-items: center; min-height: 44px; padding: 0 1.1rem; background: var(--surface); color: var(--accent); border: 1px solid var(--border); border-radius: 12px; font: 600 1rem/1.2 var(--font); text-decoration: none; cursor: pointer; }
button { background: var(--accent); color: var(--bg); border-color: var(--accent); }
button[hidden] { display: none; }
button:focus-visible { outline: 2px solid var(--accent); outline-offset: 3px; }
figure { margin: 1rem 0 0; }
figure img { display: block; width: 100%; height: auto; border-radius: 14px; box-shadow: 0 0 0 1px var(--border); }
figcaption { margin-top: 0.4rem; color: var(--muted); font-size: 0.875rem; }
footer { margin-top: 3rem; padding-block: 1.5rem 2.5rem; border-top: 1px solid var(--border); color: var(--muted); font-size: 0.875rem; }
footer a { color: var(--muted); }
@media (prefers-reduced-motion: no-preference) { .top a { transition: color 150ms ease, border-color 150ms ease; } }
`

/** The landing page: how to add the source, and every tweak in it. */
export function landingPage(tweaks) {
  const cards = tweaks
    .map(
      (tweak) => `<article class="tweak">
<h3>${escape(tweak.name)} <span class="version">${escape(tweak.version)}</span></h3>
<p>${escape(tweak.description)}</p>
<p>${tweak.minIOS ? `Needs iOS ${escape(tweak.minIOS)} or later. ` : ''}${escape(tweak.compatibilityNote ?? '')}</p>
${(tweak.screenshots ?? [])
  .map(
    (shot) =>
      `<figure><img src="/${escape(shot.file)}" alt="${escape(shot.alt)}" width="1170" height="330"><figcaption>${escape(shot.caption)}</figcaption></figure>`,
  )
  .join('\n')}
${tweak.source ? `<ul class="links"><li><a href="${escape(tweak.source)}">${github}Source on GitHub</a></li></ul>` : ''}
</article>`,
    )
    .join('\n')
  return `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<title>${escape(name)} for Cyanide</title>
<meta name="description" content="A source of JavaScript tweaks for the Cyanide app.">
<meta name="theme-color" content="#e3ebe5" media="(prefers-color-scheme: light)">
<meta name="theme-color" content="#0e1813" media="(prefers-color-scheme: dark)">
<link rel="icon" href="/icon.png">
<link rel="apple-touch-icon" href="/icon.png">
<style>${css}</style>
</head>
<body>
<div class="scene">
<nav class="top" aria-label="Back"><a href="${site}">${back}Ben Weaver</a></nav>
<div>
<header>
<picture><source srcset="/avatar-dark.svg" media="(prefers-color-scheme: dark)"><img src="/avatar-light.svg" alt="Ben Weaver's logo"></picture>
<div>
<p class="eyebrow">Cyanide source</p>
<h1>${escape(name)}</h1>
</div>
</header>
<p class="lede">Tweaks for the Cyanide app.</p>
</div>
</div>
<main>
<p>Copy this address, then add it in Cyanide under Sources:</p>
<code class="address">${base}/source.json</code>
<div class="buttons">
<button type="button" id="copy" hidden>Copy address</button>
<a class="button" href="cyanide://">Open Cyanide</a>
</div>
<p>For Sileo and Zebra, use <a href="https://apt.benjweaver.dev">apt.benjweaver.dev</a> instead.</p>
<h2>Tweaks</h2>
${cards}
</main>
<footer>
<p>Hosted by <a href="${site}">Ben Weaver</a>. This source's own code is at <a href="https://github.com/benjweaver/cyanide-source">benjweaver/cyanide-source</a>.</p>
</footer>
<script src="/copy.js" type="module"></script>
</body>
</html>
`
}
