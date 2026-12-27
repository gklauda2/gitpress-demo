---
postId: 103
title: "Static pages, and nothing from elsewhere"
description: "The public site is a folder of finished pages. Fonts, icons and even the search come from the blog itself."
date: "2026-10-02"
image: /images/rings.svg
featured: false
pinned: false
categories: ["Basics"]
tags: ["Speed", "Privacy"]
---

What visitors see here was written to disk once, when the blog was built. No server puts a page together while somebody waits for it, and there is no database that could be slow or broken into.

That makes the site fast, and it makes it cheap: a folder of files can be hosted nearly anywhere, often for free.

<!--more-->

## Nothing from elsewhere

The pages load nothing from other companies. The fonts are part of the build, the icons too, and no page asks a third party for anything. Who reads this blog is nobody else’s business.

## A search without a server

The search runs in the browser. The build ends by writing an index of all posts and pages, cut into small files, and the search window loads only the pieces a query needs. Try it: press the search field in the sidebar.

- pages are built once and then only delivered
- pictures come in the width the screen needs
- a change to the content starts a new build
