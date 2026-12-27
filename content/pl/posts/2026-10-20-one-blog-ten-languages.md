---
postId: 104
title: "Jeden blog, dziesięć języków"
description: "Ten blog jest dostępny w dziesięciu językach. Każdy z nich ma swój folder, swoje adresy i własne menu."
date: "2026-10-20"
slug: jeden-blog-dziesiec-jezykow
image: /images/routes.svg
featured: true
featuredImage: /images/routes-wide.svg
pinned: false
categories: ["Podstawy"]
tags: ["Języki", "Adresy"]
---

To polska wersja tego wpisu. Ten sam wpis jest dostępny w dziewięciu innych językach, a wiersz pod tekstem prowadzi do każdego z nich.

Wersja w języku głównym znajduje się bezpośrednio pod adresem bloga. Każdy kolejny język otrzymuje własną ścieżkę: `/fr/` dla francuskiego, `/de/` dla niemieckiego i tak dalej.

<!--more-->

## Jak powstaje tłumaczenie

Tłumaczenie to plik o tej samej nazwie w folderze swojego języka, dla polskiego `content/pl/posts`. Oba pliki łączy nazwa i numer, dzięki czemu blog wie, które strony ze sobą powiązać.

## Co jest tłumaczone

- wpisy i strony, wraz z adresem w danym języku
- tytuł bloga, jego podtytuł i stopka
- menu, kategorie i widgety w panelu bocznym

Przy pierwszej wizycie z przeglądarki ustawionej na inny język pojawia się dyskretna informacja, że strona jest dostępna w tym języku. Można ją zamknąć i nie pojawi się ponownie.

> Strony, które wskazują na siebie nawzajem jako tłumaczenia, są łatwiejsze do znalezienia dla wyszukiwarek i dla ludzi.
