// src/_data/site.js
//
// All configuration should be here. Everything from layouts and
// partials read from `site.*`. Avoid literal URLs, names, font stacks
// etc. Change your site's identity by editing this file, not the templates.

export default {
  title: "You Got Moxie",
  description: "You Got Moxie is an advice website where I decide what you should do.",
  url: process.env.SITE_URL || process.env.URL || "https://gotmox.fyi", // no trailing slash
  language: "en",

  // IndieWeb author h-card. Used in the footer, /about, and post bylines.
  // See https://indieweb.org/h-card
  author: {
    // Replace all of these demo identity details with your own.
    name: "Moxie",
    url: "https://gotmox.fyi",
    photo: "https://moxie.sproutling.site/ygmlogo.jpg",
    email: "moxie@gotmox.fyi",
    bio: "how do you blog with boxing gloves on",
    // rel="me" links. Used to verify your identity across sites (e.g. for
    // IndieAuth) and rendered in <head> and the footer h-card.
    relMe: [
      "mailto:moxie@gotmox.fyi",
      "https://github.com/robotmoxie"
    ]
  },

  seo: {
    ogImageDefault: "/assets/images/og-default.png",
    // Turn this on if you want twitter:card meta tags too. Open Graph
    // covers most readers (including Mastodon/the fediverse) on its own.
    twitterCardFallback: false
  },

  nav: false, // whether nav.js entries render in the header/footer
  sidebar: false, // whether the optional <aside> (recent posts, rel=me links) renders

  // Number of posts to show on the homepage
  homepagePostsLimit: 20,

  // Source repo. Used by the hero's "Learn more" link, the colophon, and
  // the footer's "Source" link. Point this at your own fork once you have
  // one.
  repoUrl: "https://github.com/Afronaut/gotmox.fyi11ty.git",

  // The dismissible intro banner shown on the homepage (see
  // partials/hero.njk). Meant to explain the starter to a first-time
  // visitor. Edit or disable it once your own site's copy replaces it.
  // Dismissing it is remembered in localStorage (progressive enhancement:
  // with JS off, it always shows, and there's no dismiss button).

  webmention: {
    enabled: true,
    // Works identically with webmention.io or a self-hosted mirror
    // (e.g. webmention.folk.zone). Set these values here or with
    // environment variables.
    endpoint: process.env.WEBMENTION_ENDPOINT || "https://webmention.io/example.com/webmention",
    fetchApiBase: process.env.WEBMENTION_API_BASE || "https://webmention.io/api/mentions.jf2",
    domain: process.env.WEBMENTION_DOMAIN || "",
    // Never hardcode this. Set WEBMENTION_IO_TOKEN in your environment
    // (locally in `.env`, in Netlify's dashboard for production).
    token: process.env.WEBMENTION_IO_TOKEN
  },

  feed: {
    enabled: true,
    formats: ["rss", "json"] // drop whichever you don't want
  },

  fonts: {
    // Old Style body / Humanist headers. A system font stack so there's
    // zero font loading and zero layout shift. See README.md "Fonts" for
    // how to swap in a Google/Bunny Fonts stack instead.
     body: "serif",
  heading: "serif",
  monospace: "ui-monospace, 'Cascadia Code', 'Source Code Pro', Menlo, Consolas, 'DejaVu Sans Mono', monospace"
  },

  theme: {
    // Color palette and design tokens. Edit these to customize your site's
    // appearance. All CSS variables in 01-variables.css.njk reference these values.
    light: {
      bg: "black",
      bgSecondary: "#202020",
      font: "white",
      primary: "#0000EE",
      lightGrey: "#7f7f7f",
      grey: "#a1a1aa",
      darkGrey: "#white",
      error: "#dc2626",
      success: "#16a34a",
      linkVisited: "#551a8b",
      linkHover: "#0000EE"
    },
    dark: {
      bg: "black",
      bgSecondary: "202020",
      font: "#ffffff",
      primary: "#0000EE",
      lightGrey: "#7f7f7f",
      grey: "#a1a1aa",
      darkGrey: "white",
      error: "#f87171",
      success: "#4ade80",
      linkVisited: "#551a8b",
      linkHover: "#0000EE"
    }
  },

  license: {
    // AGPL-3.0-or-later: a copyleft license. If you modify this starter
    // and distribute it (including running it as a network service), you
    // must share your changes under the same license. See the full text at
    // the URL below.
    name: "AGPL-3.0-or-later",
    url: "https://www.gnu.org/licenses/agpl-3.0.html"
  },

  credits: {
    madeBy: "siddFinch",
    madeByUrl: "https://siddfinch.dev",
    project: "gotmox.fyi v2",
    projectUrl: "https://github.com/Afronaut/gotmox.fyi11ty.git"
  }
};
