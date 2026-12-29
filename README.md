# Hagen website

This is the public website of Hagen, plain HTML and CSS without a build step. Everything in `public/` is a page or file on the site. For example:

| File | Address |
| --- | --- |
| `public/index.html` | `/` |
| `public/about.html` | `/about` |
| `public/blog/index.html` | `/blog/` |
| `public/images/m31.jpg` | `/images/m31.jpg` |

Visitors who open an address that doesn't exist see `public/404.html`. Link to the addresses in the table, without `.html`, and start internal links with `/`.

Only change files in `public/`. Everything else, and the file `public/_headers`, belongs to the developer: ask them if you need a change there.

If you work with an AI agent, start it in the folder that contains this file, so that it finds these rules.

## Preview on your computer

Install [Node.js](https://nodejs.org/) 24 once. Then, in this folder:

```sh
npm install
npm start
```

Open the address it prints, usually <http://localhost:8787>. Reload the page to see your changes. Press Ctrl+C to stop. You need no Cloudflare account.

## Publish

1. Create a branch, commit your changes and open a pull request on GitHub. Don't push to `main` directly.
2. After a minute or two, a comment on the pull request shows a preview link. Preview links are public, but hidden from search engines.
3. When you like the result, merge the pull request. The website is updated within a few minutes.

If something went wrong, revert the pull request on GitHub. That publishes the previous version again.

## Dashboard

The dashboard has its own address. Link to it with `<a href="https://hagen.fly.dev/">`. It hides itself from search engines, so leave it out of the sitemap.

## Privacy and security

- `public/_headers` makes browsers block scripts, styles, fonts, images and embedded pages from other servers, and forms that send data to them. Otherwise visitors' data, such as their IP address, would go to those servers without being asked. Copy fonts, styles and images into `public/` instead.
- Embedded videos and maps, contact and newsletter forms, analytics, chat and cookie banners usually need another server: ask the developer first. Links to other websites always work, for example to a video.
- Never put passwords, API keys, private data or secret drafts into `public/`. Everything in this repository is public, also drafts in pull requests and older versions.

## Search engines

Every page needs:

- its own `<title>` and `<meta name="description">`,
- `<html lang="…">` with the language of the page, one `<h1>`, and `alt` texts for images,
- `<link rel="canonical">` with the full address of the page, once the website has its own domain.

From then on, also list the full address of every page in `public/sitemap.xml`, and name that file in `public/robots.txt` with a `Sitemap:` line.

Keep pages fast: compress images, set their `width` and `height`, and avoid JavaScript where HTML and CSS are enough.

## For the developer

Cloudflare serves the files in `public/` as they are, configured in `wrangler.jsonc`. `npm test` checks the 404 page and `public/_headers`.
