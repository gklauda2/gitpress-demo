---
postId: 105
title: "Blog, který žije v repozitáři"
description: "Co je PlainPress: blogovací software, který funguje jako WordPress a všechno uchovává v repozitáři Git."
date: "2026-11-08"
slug: blog-ktery-zije-v-repozitari
image: /images/frames.svg
featured: false
pinned: true
categories: ["Základy"]
tags: ["Úvod", "Git"]
---

**Tento blog je ukázka.** Běží na PlainPress a jeho příspěvky vysvětlují software, ve kterém jsou napsané.

PlainPress funguje podobně jako WordPress: příspěvky a stránky, rubriky a štítky, nabídka, postranní panel, knihovna médií, motivy. Rozdíl je v tom, kde je to všechno uložené: v souborech v repozitáři Git.

<!--more-->

## Dva weby z jednoho repozitáře

- **Veřejný web** se sestavuje staticky: hotové stránky, které nepotřebují server.
- **Administrace** je místo, kde se píšou příspěvky. Má server, přihlašuje vás přes GitHub a ukládá pomocí commitů.

## Jak začít

Jediný příkaz vytvoří složku nového blogu:

```bash
npx plainpress new my-blog
```

Stávající blog na WordPressu lze převzít i s příspěvky, stránkami a obrázky. Software je svobodný, vydaný pod licencí GPL, a to, co v něm napíšete, patří vám.
