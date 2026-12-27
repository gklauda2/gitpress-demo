---
postId: 105
title: "Ein Blog, das in einem Repository lebt"
description: "Was nuxt-gitpress ist: eine Blogsoftware, die wie WordPress arbeitet und alles in einem Git-Repository aufbewahrt."
date: "2026-11-08"
slug: ein-blog-das-in-einem-repository-lebt
image: /images/frames.svg
featured: false
pinned: true
categories: ["Grundlagen"]
tags: ["Einführung", "Git"]
---

**Dieses Blog ist eine Vorführung.** Es läuft mit nuxt-gitpress, und seine Beiträge erklären die Software, mit der sie geschrieben sind.

nuxt-gitpress arbeitet so wie WordPress: Beiträge und Seiten, Kategorien und Schlagwörter, ein Menü, eine Seitenleiste, eine Mediathek, Themes. Anders ist, wo das alles liegt, nämlich als Dateien in einem Git-Repository.

<!--more-->

## Zwei Seiten aus einem Repository

- **Die öffentliche Seite** wird statisch gebaut: fertige Seiten, die keinen Server brauchen.
- **Die Verwaltung** ist der Ort, an dem geschrieben wird. Sie hat einen Server, meldet über GitHub an und speichert mit Commits.

## Loslegen

Ein Befehl legt den Ordner eines neuen Blogs an:

```bash
npx nuxt-gitpress new my-blog
```

Ein bestehendes WordPress-Blog lässt sich mit Beiträgen, Seiten und Bildern übernehmen. Die Software ist frei, steht unter der GPL, und was Sie damit schreiben, gehört Ihnen.
