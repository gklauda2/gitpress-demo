---
postId: 108
title: "Was Nuxt mitbringt"
description: "nuxt-gitpress baut auf Nuxt auf. Der statische Bau, die Inhaltsdateien, die Komponenten und die Sprachen kommen von Nuxt und seinen Modulen."
date: "2026-12-19"
slug: was-nuxt-mitbringt
image: /images/layers.svg
featured: false
pinned: false
categories: ["Grundlagen"]
tags: ["Nuxt", "Technik"]
---

nuxt-gitpress ist nicht von Grund auf neu geschrieben. Es steht auf [Nuxt](https://nuxt.com), dem Framework für Vue, und überlässt ihm, was es gut kann.

Für ein Blog heißt das: Die Seiten sind Vue-Komponenten, und Nuxt macht daraus statische Dateien, wenn das Blog gebaut wird.

<!--more-->

## Was woher kommt

- **Nuxt** baut die Seiten, einmal für jede Adresse, und schreibt sie auf die Platte.
- **Nuxt Content** liest die Markdown-Dateien und reicht sie als Daten an die Seiten weiter.
- **Nuxt UI** liefert die Komponenten, von der Kopfzeile bis zum Editor, und mit ihnen die Barrierefreiheit.
- **Nuxt I18n** trägt die zweiundzwanzig Sprachen der Oberfläche.

## Layer

Ein Nuxt-Projekt lässt sich aus Layern zusammensetzen, also aus Schichten, von denen jede ein kleines Projekt für sich ist. Die Software nutzt das für ihre Teile: den Kern mit der Bloglogik, den Editor und je einen Layer pro Theme. Ihr Blog liegt als letzter Layer obenauf.

Deshalb bleibt ein Blog klein. Sein Ordner enthält die Inhalte, die Einstellungen und alles, was es anders haben will: Eine Komponente gleichen Namens ersetzt die darunterliegende.

## Updates

Die Software kommt als npm-Paket. Eine neue Version ist eine Zeile in `package.json`, und der nächste Bau verwendet sie. Die Seiten, die schon online sind, hängen nicht davon ab.
