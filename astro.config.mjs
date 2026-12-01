import { defineConfig } from 'astro/config';

// Live on https://cbsmarketinglab.com (GitHub Pages, repo CBSMarketingLab/MLAB-Website).
// public/CNAME holds the domain; DNS is managed in Cloudflare.
export default defineConfig({
  site: 'https://cbsmarketinglab.com',
  base: '/',
  trailingSlash: 'ignore',
});
