---
title: Secret Pages for Moxie
eleventyExcludeFromCollections: true
---

# How to manage your pages
1) All site configuration lives in src/_data/site.js EXCEPT webmention data, so edit that for colors and relMe links and stuff
2) To add your web mentions, add a .env file with the same data fields as .env.example
3) Upload Your markdown files to src/posts/ with these naming conventions:
## Setting up your Markdown Files
- Markdown files use this naming convention:
  - URL.md = URL.html (html file generated) = /URL/ (permalink)
  - Title = title on the homepage preview
  - "# Heading in the actual page"
  - "## Heading that is not the title"
     - Headings that are not the title are rendered as H2, but I changed the sizes so they are the same size as H1. Use H2 or another heading so that you can use #heading to link to them. when you use an id link, replace all spaces and characters that arent letters or numbers with a - dash.
 - Always have a local backup of your markdown files so you can restore your work easily
 - Start each file with front matter. The front matter tells 11ty what data to add to the post:
 <pre><code>---
title: "title on homepage preview"
date: YYYY-MM-DD
description: blurb in preview for homepage and for rss feed descriptions
---</code></pre>
- plain HTML works in markdown files so you can still use `<center>` on your images. Also, when you resize your images, `width=50%` calculates to 50% *of the screen size*.

## Building and Testing
1) To clone this repo from github:
```bash

git  clone  https://github.com/Afronaut/gotmox.fyi11ty.git

cd  gotmox.fyi11ty

npm  install

```
Or just download the zip and open it in vscodium
- To create a live preview of your site run `npm start` in your terminal
- When you want to build your site properly run `npm run build`
## Uploading
You don't need to upload every file every time. When you update with a new post, you only need to upload:
- index.html
- /posts/
- /page find/
- feed.xml and feed.json
### Additional Secret Pages, from the original template by Brennan
-  [Webmentions setup](/secret/webmentions-setup/)
-  [Webmention Test](/secret/webmention-test/)
-  [Forking this Starter](/secret/forking-this-starter/)
-  [Customization](/secret/customizing-your-sites-design/)
-  [Check the Style](/secret/style/)
