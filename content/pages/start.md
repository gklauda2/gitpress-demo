---
title: "Getting started"
description: "From nothing to a blog of your own, in four steps."
---

A blog of your own takes four steps. You need Node.js and, for publishing, a GitHub account.

## The four steps

::steps

### Create the folder

`npx nuxt-gitpress new my-blog` writes a blog with example content.

### Install and start

`npm install`, then `npm run dev`: the administration opens on your own machine.

### Write

Change the settings, pick a theme, write a first post.

### Publish

Put the folder in a repository and let a host build it. `npm run build` writes the public site as static pages.

::

The package brings a guide that leads through every step, from the account to the running site, in ten languages.

You can [try the administration](https://nuxt-gitpress.vercel.app/admin/) right here, without an account. It saves nothing.

## Hosting at Vercel

The blogs we run ourselves are hosted at Vercel, and its free plan, meant for private, non-commercial sites, is enough for them. A blog is one project there, fed from its repository. It holds the public site, which is nothing but static files, and under `/admin/` the administration, which needs a small server for the sign-in and for writing to GitHub. Every commit starts a new build, and a few minutes later the change is online. `gitpress deploy` sets up the project through the Vercel CLI.

Nothing ties the public site to Vercel: any host that delivers a folder of files will do. The administration needs a host that runs Node.js.

## To be honest

The software is still in beta. Setting up the hosting and the sign-in takes quite a few steps at the moment, and things may still change. We are working on a setup app that will do those steps for you; unless you like to tinker, it is best to wait for it.
