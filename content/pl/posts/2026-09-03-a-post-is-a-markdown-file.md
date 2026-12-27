---
postId: 101
title: "Wpis to plik Markdown"
description: "Bez bazy danych i bez formatu eksportu: każdy wpis to plik tekstowy z krótkim nagłówkiem, a jego nazwa wyznacza adres."
date: "2026-09-03"
slug: wpis-to-plik-markdown
image: /images/marks.svg
featured: false
pinned: false
categories: ["Pisanie"]
tags: ["Markdown", "Pliki"]
---

Każdy wpis na tym blogu to jeden plik w folderze `content/posts`. Jego nazwa zaczyna się od daty, a reszta staje się częścią adresu: `2026-09-03-a-post-is-a-markdown-file.md`.

Nagłówek pliku zawiera to, co nie należy do treści wpisu: tytuł, opis dla wyszukiwarek, obrazek, kategorie i tagi. Pod nim znajduje się zwykły Markdown, z **pogrubionymi fragmentami**, [odnośnikami](https://example.org) i listami.

<!--more-->

## Zajawka

Wiersz z `<!--more-->` kończy zajawkę. To, co znajduje się nad nim, pojawia się na liście na stronie głównej, a reszta tylko na stronie wpisu. W tym wpisie znajduje się on tuż nad nagłówkiem tej sekcji.

## Co może mieć wpis

- obrazek, na listach wyświetlany w małym rozmiarze, a po kliknięciu w pełnym
- miejsce w sliderze na stronie głównej (`featured`)
- stałe miejsce na górze listy (`pinned`)
- numer, który w każdym języku pozostaje taki sam

> Ponieważ wpis jest plikiem, można go czytać, przenosić i poprawiać w dowolnym edytorze, i da się go otworzyć także za dwadzieścia lat.
