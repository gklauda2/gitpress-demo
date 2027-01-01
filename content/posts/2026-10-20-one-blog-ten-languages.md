---
postId: 104
title: "One blog, twenty-one languages"
description: "This blog exists in twenty-one languages. Each of them has its folder, its addresses and its own menu."
date: "2026-10-20"
image: /images/routes.svg
featured: true
featuredImage: /images/routes-wide.svg
pinned: false
categories: ["Basics"]
tags: ["Languages", "Addresses"]
---

You are reading the English version of this post. The same post exists in twenty more languages, and the line below the text leads to each of them.

The main language of a blog stands directly under its address. Every further language gets a path of its own: `/fr/` for French, `/de/` for German, and so on. Arabic and Hebrew are written from right to left, and the whole page turns around with them: sidebar and menu change sides.

<!--more-->

## How a translation is made

A translation is a file with the same name in the folder of its language, `content/fr/posts` for French. The two belong together by their name and their number, so the blog knows which pages to link.

## What is translated

- posts and pages, each with an address in its own words
- the title of the blog, its tagline and its footer
- the menu, the categories and the boxes of the sidebar

A first visit from a browser set to another language gets a quiet hint that the page exists in that language. It can be closed and does not come back.

> Pages that name each other as translations are easier to find for search engines, and for people.
