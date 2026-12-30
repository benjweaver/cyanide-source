# cyanide.benjweaver.dev

A source of JavaScript tweaks for the
[Cyanide](https://github.com/kolbicz/Cyanide-terminus) app. In Cyanide, open
Sources and add:

```text
https://cyanide.benjweaver.dev/source.json
```

This isn't an APT repository. Sileo and Zebra use
[apt.benjweaver.dev](https://apt.benjweaver.dev/) instead.

## Tweaks

| Tweak          | Source                                                                           |
| -------------- | -------------------------------------------------------------------------------- |
| Mavericks Dock | [mavericks-dock](https://github.com/benjweaver/mavericks-dock/tree/main/Cyanide) |

## Adding or updating a tweak

1. Copy the script into `public/tweaks/`, exactly as it is in its own project.
2. Add its entry to `tweaks.json`, or raise its `version` there. Never change an
   `id`: Cyanide uninstalls a tweak whose `id` disappears from its source.
   `source` and `screenshots` are optional and only appear on the page; pictures
   go in `public/screenshots/`.
3. `npm run build`, then check `dist/source.json`.
4. Commit and push to main. Cloudflare Workers Builds runs `npm run build`,
   then `npx wrangler deploy`; other branches get a preview build.

`npm run build` needs Node 24 or later. It copies `public/` to `dist/`, writes
`source.json` and the landing page from `tweaks.json`, and fails on an entry
Cyanide would skip. `npm run preview` serves the result through Wrangler, with
the headers in `public/_headers`.
