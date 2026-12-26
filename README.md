# Dror Schweid: personal website

The website of Dror Schweid, conductor, pianist and singer, in English and Hebrew.

- **Live preview:** https://saarschweid.github.io/dror-schweid/
- **Cost:** nothing. GitHub hosts it (GitHub Pages), Pages CMS is the admin panel, and Web3Forms delivers the contact form (free up to 250 messages a month).

## Editing the site (for Dror)

1. Go to **https://app.pagescms.org** and sign in with the email address the invitation was sent to.
2. Open the `dror-schweid` project.
3. Choose what to edit from the menu: Site settings, Biography, Schedule, Videos, Arrangements or Photo gallery.
4. Press **Save**. The live site updates in about a minute.

Every field has an English and a Hebrew version. If a Hebrew field is left empty, the English text is shown.

### One-time setup (repo owner)

1. Sign in at https://app.pagescms.org with GitHub, and install the Pages CMS GitHub App on the `dror-schweid` repository when prompted.
2. Open the project, go to **Collaborators → Invite collaborator**, and enter Dror's email address. He doesn't need a GitHub account.

## Turning on the contact form

Until a form key is set, the form opens the visitor's own email app with the message already filled in. To have messages delivered straight to Dror's inbox:

1. On https://web3forms.com, enter Dror's email address to get a free access key. Dror creates it himself, because the key is sent to his inbox.
2. Paste the key into **Site settings → Contact form key** in the admin panel and save.

## Moving to a custom domain later

1. Buy the domain, then add it under the repository's **Settings → Pages → Custom domain**.
2. Under **Settings → Secrets and variables → Actions → Variables**, set `SITE_URL` to `https://the-domain.com` and `BASE_PATH` to `/`.
3. Re-run the deploy workflow.

## For developers

- Built with [Astro](https://astro.build), a static site generator. There is no database or server.
- Content lives in `src/content/` (JSON and Markdown) and photos in `src/assets/photos/`. Images are resized and converted to WebP at build time.
- `npm install`, then `npm run dev` for a local preview at http://localhost:4321/dror-schweid/.
- Every push to `main` deploys through `.github/workflows/deploy.yml`. The site also rebuilds daily so past concerts move to the "Past" list.
- SEO and AI search: per-page titles and descriptions, `hreflang` language links, Open Graph cards, schema.org data (Person, MusicEvent, VideoObject), `sitemap-index.xml`, `robots.txt` and `llms.txt`.
- Compliance: no cookies or trackers (so no cookie banner is needed), self-hosted fonts, YouTube loads only after a click, a privacy notice (GDPR and Israeli privacy law) and an accessibility statement (WCAG 2.2 AA and IS 5568).
