---
postId: 105
title: "Blog, który mieszka w repozytorium"
description: "Czym jest nuxt-gitpress: oprogramowaniem blogowym, które działa jak WordPress i przechowuje wszystko w repozytorium Git."
date: "2026-11-08"
slug: blog-ktory-mieszka-w-repozytorium
image: /images/frames.svg
featured: false
pinned: true
categories: ["Podstawy"]
tags: ["Wprowadzenie", "Git"]
---

**To jest blog demonstracyjny.** Działa na nuxt-gitpress, a jego wpisy objaśniają oprogramowanie, w którym powstają.

nuxt-gitpress działa tak jak WordPress: wpisy i strony, kategorie i tagi, menu, panel boczny, biblioteka mediów, motywy. Różnica polega na tym, gdzie to wszystko jest przechowywane, a mianowicie w plikach w repozytorium Git.

<!--more-->

## Dwie witryny z jednego repozytorium

- **Publiczna witryna** jest budowana statycznie: to gotowe strony, które nie potrzebują serwera.
- **Panel administracyjny** to miejsce, w którym powstają wpisy. Ma serwer, obsługuje logowanie przez GitHub i zapisuje zmiany jako commity.

## Jak zacząć

Jedno polecenie tworzy folder nowego bloga:

```bash
npx nuxt-gitpress new my-blog
```

Istniejący blog na WordPressie można przenieść razem z wpisami, stronami i obrazkami. Oprogramowanie jest bezpłatne i udostępniane na licencji GPL, a to, co się w nim napisze, należy do autora.
