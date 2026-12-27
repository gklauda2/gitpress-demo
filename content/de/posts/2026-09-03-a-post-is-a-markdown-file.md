---
postId: 101
title: "Ein Beitrag ist eine Markdown-Datei"
description: "Keine Datenbank, kein Exportformat: Jeder Beitrag ist eine Textdatei mit einem kurzen Kopf, und ihr Name bestimmt die Adresse."
date: "2026-09-03"
slug: ein-beitrag-ist-eine-markdown-datei
image: /images/marks.svg
featured: false
pinned: false
categories: ["Schreiben"]
tags: ["Markdown", "Dateien"]
---

Jeder Beitrag dieses Blogs ist eine Datei im Ordner `content/posts`. Ihr Name beginnt mit dem Datum, der Rest wird Teil der Adresse: `2026-09-03-a-post-is-a-markdown-file.md`.

Im Kopf der Datei steht, was kein Text ist: der Titel, eine Beschreibung für Suchmaschinen, das Bild, Kategorien und Schlagwörter. Darunter folgt schlichtes Markdown, mit **fetten Stellen**, [Links](https://example.org) und Listen.

<!--more-->

## Der Anriss

Eine Zeile mit `<!--more-->` beendet den Anriss. Was darüber steht, erscheint in der Liste auf der Startseite, der Rest nur auf der Seite des Beitrags. Diese Zeile haben Sie gerade überschritten.

## Was ein Beitrag haben kann

- ein Bild, in Listen klein und auf Klick in voller Größe
- einen Platz im Slider der Startseite (`featured`)
- einen festen Platz oben in der Liste (`pinned`)
- eine Nummer, die in jeder Sprache dieselbe bleibt

> Weil ein Beitrag eine Datei ist, lässt er sich mit jedem Editor lesen, verschieben und korrigieren, und er öffnet sich auch in zwanzig Jahren noch.
