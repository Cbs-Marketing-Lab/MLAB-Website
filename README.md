# CBS MarketingLab website

Live: https://cbsmarketinglab.com

Built with [Astro](https://astro.build) and [GSAP](https://gsap.com). Deployed to GitHub Pages by `.github/workflows/deploy.yml` on every push to `main`.

## Run locally

```sh
npm install
npm run dev
```

## Where things live

- `src/pages/index.astro` - start page (all chapters, events and partner lists at the top of the file)
- `src/components/Header.astro` - minimal header and the whiteboard menu
- `src/components/Footer.astro` - contact and socials
- `src/styles/global.css` - brand tokens (colours and fonts are provisional until the board confirms)
- `public/img/` - images (currently cropped from Instagram; replace with full-resolution originals)

## Domain

`cbsmarketinglab.com` is bought through Cloudflare and served by GitHub Pages from the `CBSMarketingLab/MLAB-Website` repo. `public/CNAME` holds the domain and `astro.config.mjs` has `site` set to it. DNS records live in Cloudflare (A records for `@` to GitHub Pages, CNAME `www` to `cbsmarketinglab.github.io`, DNS only).
