# Varsha Impex

Static website for a wholesale jewellery and gemstone supplier in Jaipur.

## Preview and edit

- Open `index.html` for the multi-page site, or open `Varsha-Impex-merged.html` for the single-file edition with embedded images.
- Run `node serve.mjs` from this folder and open [http://127.0.0.1:4173](http://127.0.0.1:4173) for a local HTTP preview.
- Edit `catalogue.mjs` for content, `build.mjs` for page templates, `site.css` for styles, and `site.js` for interactions.
- Run `node build.mjs` from this folder to regenerate the static pages and the single-file edition. The build uses Node.js and requires no package install.

The enquiry form opens a draft in the visitor’s email app or WhatsApp. The site has no form submission server.

## Publish with GitHub Pages

Commit the contents of this folder at the root of the `varsha` repository, including `.nojekyll`. In **Settings → Pages**, select **Deploy from a branch**, then choose **main** and **/ (root)**. The committed HTML is ready to serve. [GitHub Pages setup](https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site)

Icons are adapted from [Google Material Icons](https://github.com/google/material-design-icons) under the Apache 2.0 license.
