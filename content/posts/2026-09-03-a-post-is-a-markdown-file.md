---
postId: 101
title: "A post is a Markdown file"
description: "No database, no export format: every post is a text file with a short head, and its name decides its address."
date: "2026-09-03"
image: /images/marks.svg
featured: false
pinned: false
categories: ["Writing"]
tags: ["Markdown", "Files"]
---

Every post of this blog is one file in the folder `content/posts`. Its name starts with the date, the rest becomes part of the address: `2026-09-03-a-post-is-a-markdown-file.md`.

The head of the file holds what is not text: the title, a description for search engines, the picture, categories and tags. Below it comes plain Markdown, with **bold passages**, [links](https://example.org) and lists.

<!--more-->

## The excerpt

A line with `<!--more-->` ends the excerpt. What stands above it appears in the list on the home page, the rest only on the page of the post. You have just passed that line.

## What a post can have

- a picture, shown small in lists and in full size on click
- a place in the slider on the home page (`featured`)
- a fixed place at the top of the list (`pinned`)
- a number that stays the same in every language

> Because a post is a file, it can be read, moved and corrected with any editor, and it will still open in twenty years.
