# juliusdanek.com

Personal site: homepage, posts, the GET /headless archive and the 2015 website. Built with [Eleventy](https://www.11ty.dev/) into plain HTML.

```sh
npm install
npm run dev     # local preview at http://localhost:8080
npm run check   # build, then check links, outside requests and what is missing before going public
```

## Where things are

- `src/writing/*.md`: posts. The file name is the address, so `starting-again.md` becomes `/starting-again/`. To publish a post, add a file with `title` and `date` at the top. An optional `image` is shown under the title and in link previews; pages without one use the portrait. Each post links to the next older one under “Read next”.
- `src/index.njk`: homepage, including the projects and the time travel to 2015
- `src/_data/elsewhere.json`: posts published on other sites that the homepage lists
- `src/_data/podcasts.json`: podcast episodes that the homepage lists, newest first
- `src/_data/site.json`: site address, contact email and the newsletter form address
- `src/_data/company.json`: company details for the Impressum on `/impressum/`
- `src/_data/forwards.json`: old get-headless.ai addresses and where they go now. The blog.piogen.eu posts keep their old paths, so they need no forwarding page.
- `src/static/`: finished files, copied as they are: `2015/`, `headless/`, images and fonts

## Rules

- Fonts, scripts, images and videos load from this site only. `npm run check` fails otherwise.
- This repository is public. Keep subscriber data, private addresses, phone numbers and unpublished drafts out of it, including its history.

## Publishing

Every push to `main` builds the site and publishes it with GitHub Pages (`.github/workflows/pages.yml`). This needs a public repository, with Settings > Pages set to source "GitHub Actions" and custom domain juliusdanek.com.

- `src/privacy.md` says that newsletter opens and clicks are tracked in Buttondown and that sign-ups must be confirmed. If either setting changes, change the text too.
- juliusdanek.com also has mail records (DKIM TXT, `pm-bounces`, `track`, `_dmarc`). Keep them when changing DNS.
