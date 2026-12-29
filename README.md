# juliusdanek.com

Personal site: homepage, posts, the GET /headless archive and the 2015 website. Built with [Eleventy](https://www.11ty.dev/) into plain HTML.

```sh
npm install
npm run dev     # local preview at http://localhost:8080
npm run check   # build, then check links, outside requests and what is missing before going public
```

## Where things are

- `src/writing/*.md`: posts. The file name is the address, so `starting-again.md` becomes `/starting-again/`. To publish a post, add a file with `title` and `date` at the top.
- `src/index.njk`: homepage, including the projects and the time travel to 2015
- `src/_data/elsewhere.json`: posts published on other sites that the homepage lists
- `src/_data/site.json`: site address, contact email and the newsletter form address
- `src/_data/company.json`: company details for the Impressum on `/piogen/`
- `src/_data/forwards.json`: old get-headless.ai addresses and where they go now. The blog.piogen.eu posts keep their old paths, so they need no forwarding page.
- `src/static/`: finished files, copied as they are: `2015/`, `headless/`, images and fonts

## Rules

- Fonts, scripts, images and videos load from this site only. `npm run check` fails otherwise.
- This repository will be public. Keep subscriber data, private addresses, phone numbers and unpublished drafts out of it, including its history.

## Launch checklist

1. Open and click tracking stays on in Buttondown, and `src/privacy.md` says so. If that setting changes, change the text too.
2. Sign-ups through the form need confirmation in Buttondown.
3. Set `subscribe.live` to `true` in `src/_data/site.json`, then run `npm run check`.
4. When the domain is pointed at GitHub Pages, keep the mail records on juliusdanek.com: the DKIM TXT record, `pm-bounces`, `track` and `_dmarc`.
5. Once the site is live, switch the newsletter to `/feed.xml` and `/subscribed/`.
