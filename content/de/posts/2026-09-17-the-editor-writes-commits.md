---
postId: 102
title: "Der Editor schreibt Commits"
description: "Zum Schreiben muss niemand Git können: Die Verwaltung hat einen Editor mit Vorschau, und Speichern ist ein Commit."
date: "2026-09-17"
slug: der-editor-schreibt-commits
image: /images/columns.svg
featured: true
featuredImage: /images/columns-wide.svg
pinned: false
categories: ["Schreiben"]
tags: ["Editor", "Git"]
---

Ein Blog aus Dateien klingt nach Arbeit für Leute, die gern im Terminal sitzen. Das stimmt nicht: Neben der öffentlichen Seite läuft eine zweite Instanz, die Verwaltung, mit einem Editor in zwei Spalten.

Links wird geschrieben, rechts steht der Beitrag im Aussehen des Blogs, in der Breite eines Telefons, eines Tablets oder eines Bildschirms.

<!--more-->

![Der Editor mit der Live-Vorschau](/uploads/2026/12/editor.avif)

## Speichern

Angemeldet wird mit dem GitHub-Konto. **Einen Beitrag zu speichern ist ein Commit** im Repository des Blogs, unter dem eigenen Namen, und die öffentliche Seite wird damit neu gebaut. Die Geschichte des Blogs ist die Geschichte des Repositorys.

## Die Mediathek

Bilder werden im Editor hochgeladen und nach Jahr und Monat abgelegt, wie WordPress es tut. Sie werden im Browser nach AVIF umgewandelt, mit schmaleren Fassungen für kleine Bildschirme. Bevor ein Bild gelöscht wird, sagt die Mediathek, wo es noch verwendet wird.

Die Verwaltung liegt unter `/admin/` an der Adresse des Blogs. Die öffentlichen Seiten verlinken sie nicht und brauchen sie nicht, um zu funktionieren.

## Eine lückenlose Geschichte

Weil jede Änderung ein Commit ist, geht nichts verloren: Jede Fassung jedes Beitrags lässt sich nachschlagen und zurückholen.

Dieselbe Geschichte zeigt allerdings auch jeden Entwurf, und zwar allen, die das Repository lesen können. Das Repository eines Blogs sollte deshalb privat bleiben, es sei denn, die Entwürfe dürfen von allen gelesen werden. Eine Geschichte lässt sich nachträglich bereinigen, aber das ist ein Thema für sich.
