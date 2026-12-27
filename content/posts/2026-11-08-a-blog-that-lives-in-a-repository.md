---
postId: 105
title: "A blog that lives in a repository"
description: "What nuxt-gitpress is: blog software that works like WordPress and keeps everything in a Git repository."
date: "2026-11-08"
image: /images/frames.svg
featured: false
pinned: true
categories: ["Basics"]
tags: ["Introduction", "Git"]
---

**This blog is a demonstration.** It runs on nuxt-gitpress, and its posts explain the software they are written with.

nuxt-gitpress works the way WordPress does: posts and pages, categories and tags, a menu, a sidebar, a media library, themes. What is different is where all of it lives, namely as files in a Git repository.

<!--more-->

## Two sites from one repository

- **The public site** is built statically: finished pages that need no server.
- **The administration** is where posts are written. It has a server, signs you in with GitHub and saves by committing.

## Starting one

One command creates the folder of a new blog:

```bash
npx nuxt-gitpress new my-blog
```

An existing WordPress blog can be taken over with its posts, pages and pictures. The software is free, licensed under the GPL, and what you write with it is yours.
