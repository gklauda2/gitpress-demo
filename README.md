# nuxt-gitpress demo

A demo blog for [nuxt-gitpress](https://www.npmjs.com/package/nuxt-gitpress): eight short posts about the software it is built with, in twenty-one languages, in the look of the theme Twenty Twenty-Four. It is online at [nuxt-gitpress.vercel.app](https://nuxt-gitpress.vercel.app). The administration is there to [try out](https://nuxt-gitpress.vercel.app/admin/): it is open to everyone and saves nothing.

```bash
npm install
npm run dev          # the administration with the editor, port 3200
npm run dev:public   # the public site only
npm run build        # the public site and the administration to try out, for Vercel
```

The posts are the Markdown files under `content/posts`; the other languages have a folder each (`content/de`, `content/fr`, …). `content/settings.yml` names the languages, the menu and the theme. The page of the release notes (`release-notes.md` in every language) needs no care: its component `app/components/content/ReleaseNotes.vue` reads them from the installed package while the blog is built.

The texts and pictures of this blog are free to reuse.
