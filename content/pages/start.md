---
title: "Getting started"
description: "A blog of your own in three steps, with nothing to install."
---

For a blog of your own you need two free accounts and the push of a button. There is nothing to install, and you do not have to know how to program.

## In three steps

::steps

### An account at GitHub

Your texts and pictures are kept at GitHub. If you have no account yet, [create one](https://github.com/signup) and confirm your e-mail address.

### An account at Vercel

Vercel puts your blog online. [Create the account](https://vercel.com/signup) with the plan “Hobby”, which is free for personal blogs, and choose “Continue with GitHub”. You will see GitLab and Bitbucket there as well, but the administration of the blog works with GitHub only.

### Your blog

Press the button only when you have both accounts. The blog is created in the accounts you are signed in to at that moment.

:create-blog{label="Create a blog"}

- Replace `my-blog` with a name of your own. It becomes part of the address.
- Leave the repository private.
- Wait until the blog is ready. That takes a few minutes, and you can ignore yellow warnings.

::

If Vercel asks which repository you want to import, it has lost sight of the button while your account was created. Come back here and press it once more.

## Then: writing

Open the address of your blog with `/admin/` at the end. That is the administration. The first time, it leads you through creating its access to GitHub; afterwards you only sign in.

![The first screen of the administration, which starts the setup](/uploads/2026/12/setup-en.avif)

Now you can choose a look, give the blog its name and write your first post. You can [try all of this](https://nuxt-gitpress.vercel.app/admin/) beforehand, without an account. Nothing is saved there.

## Good to know

- **The address:** if the name you chose is taken, Vercel adds a word to it. You can change the address in the project at Vercel under “Settings” → “Domains”, best before you open the administration for the first time.
- **Private:** the repository has to stay private, because it holds your drafts and the key of your access. The blog itself is visible to everyone all the same.
- **Updates:** your blog fetches new versions of the software by itself.
- **Backup:** you can download all texts and pictures in the settings of the administration.

The [detailed guide](https://github.com/gklauda2/nuxt-gitpress/blob/main/docs/setup.md) also covers your own domain, taking over a WordPress blog and writing with several people.

## For developers

`npx nuxt-gitpress new my-blog` creates a blog on your own computer, and `npm run dev` starts it. The public site consists of static files and runs at any host; the administration needs one with Node.js. The [readme](https://github.com/gklauda2/nuxt-gitpress#readme) has the details.

## To be honest

The software is still young and in beta. Things may change, and now and then something will not work. We run our own blogs with it.
