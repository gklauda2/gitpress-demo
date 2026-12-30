---
postId: 108
title: "What Nuxt brings"
description: "nuxt-gitpress is built on Nuxt. The static build, the content files, the components and the languages all come from Nuxt and its modules."
date: "2026-12-19"
image: /images/layers.svg
featured: false
pinned: false
categories: ["Basics"]
tags: ["Nuxt", "Technology"]
---

nuxt-gitpress was not written from the ground up. It stands on [Nuxt](https://nuxt.com), the framework for Vue, and leaves to it what it does well.

For a blog that means: the pages are Vue components, and Nuxt turns them into static files when the site is built.

<!--more-->

## What comes from where

- **Nuxt** builds the pages, once for every address, and writes them to disk.
- **Nuxt Content** reads the Markdown files and hands them to the pages as data.
- **Nuxt UI** supplies the components, from the header to the editor, and with them their accessibility.
- **Nuxt I18n** carries the twenty-one languages of the interface.

## Layers

A Nuxt project can be put together from layers, each a small project of its own. The software uses that for its parts: the core with the blog logic, the editor, and one layer per theme. Your blog is the last layer on top.

That is why a blog stays small. Its folder holds the content, the settings and whatever it wants different: a component of the same name replaces the one below it.

## Updates

The software arrives as an npm package. A new version is one line in `package.json`, and the next build uses it. The pages that are already online do not depend on it.
