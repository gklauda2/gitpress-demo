---
postId: 102
title: "The editor writes commits"
description: "Nobody has to know Git to write here: the administration has an editor with a preview, and saving is a commit."
date: "2026-09-17"
image: /images/columns.svg
featured: true
featuredImage: /images/columns-wide.svg
pinned: false
categories: ["Writing"]
tags: ["Editor", "Git"]
---

A blog made of files sounds like work for people who like terminals. It is not: beside the public site runs a second instance, the administration, with an editor in two columns.

On the left you write, on the right you see the post in the look of the blog, at the width of a phone, a tablet or a desktop.

<!--more-->

![The editor with the live preview](/uploads/2026/12/editor.avif)

## Saving

You sign in with your GitHub account. **Saving a post is a commit** in the repository of the blog, under your name, and the public site is built again with it. The history of the blog is the history of the repository.

## The media library

Pictures are uploaded in the editor and filed by year and month, as WordPress does it. They are converted to AVIF in the browser, with narrower versions for small screens. Before a picture is deleted, the library says where it is still used.

The administration lives under `/admin/` at the address of the blog. The public pages do not link to it and do not need it to work.

## A history without gaps

Because every change is a commit, nothing is ever lost: each version of each post can be looked up and brought back.

The same history shows every draft to anyone who can read the repository. Keep the repository of a blog private, unless its drafts may be read by everybody. A history can be cleaned up afterwards, but that is a topic of its own.
