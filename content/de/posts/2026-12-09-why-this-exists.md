---
postId: 107
title: "Warum es diese Software gibt"
description: "WordPress braucht einen Server, eine Datenbank und jemanden, der es aktuell hält. Diese Software ist für Seiten gedacht, die ohne all das online bleiben sollen."
date: "2026-12-09"
slug: warum-es-diese-software-gibt
image: /images/pillars.svg
featured: true
featuredImage: /images/pillars-wide.svg
pinned: false
categories: ["Grundlagen"]
tags: ["Motiv", "WordPress"]
---

Ein großer Teil des Webs läuft mit WordPress, und dazu gehören ein Server, eine Datenbank und ein Programm, das jede Seite erst zusammensetzt, wenn jemand sie aufruft. Alle drei wollen gepflegt sein: mit Updates, mit Backups und von jemandem, der merkt, wenn etwas kaputtgeht.

Viele Seiten haben so jemanden nicht. Ein Projekt endet, eine Gruppe zieht weiter, und die Seite, die davon erzählt hat, geht als Erstes offline. Für solche Seiten ist nuxt-gitpress geschrieben.

<!--more-->

## Nichts, was Pflege braucht

Die öffentliche Seite hat keine Datenbank und keinen eigenen Server. Sie ist ein Ordner fertiger Seiten, einmal gebaut aus Markdown-Dateien in einem Repository. Kein Software-Update kann eine solche Seite beschädigen, und wo kein Programm läuft, gibt es kaum etwas anzugreifen.

## Meist kostenlos

Einen Ordner mit Dateien auszuliefern kostet so gut wie nichts. Hoster, die statische Seiten bauen, tun das in der Regel kostenlos, solange die Seite klein und nicht kommerziell ist.

## Auf Dauer gebaut

Eine statische Seite steht auch in zwanzig Jahren noch. Sie ist auch nicht an ihren Hoster gebunden: Macht er zu, wird dasselbe Repository eben woanders gebaut, und die Texte bleiben, was sie immer waren, schlichte Dateien, die jedes Programm lesen kann. Die Software ist mit Blick auf Archive entworfen.

## Und trotzdem wie WordPress

Auf Komfort soll dafür niemand verzichten. Beiträge und Seiten, Kategorien, eine Mediathek, Themes und ein visueller Editor sind da, und ein bestehendes WordPress-Blog lässt sich mit Beiträgen, Seiten und Bildern übernehmen.
