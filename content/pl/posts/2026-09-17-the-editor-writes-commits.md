---
postId: 102
title: "Edytor tworzy commity"
description: "Aby tu pisać, nie trzeba znać Gita: panel administracyjny ma edytor z podglądem, a każdy zapis to commit."
date: "2026-09-17"
slug: edytor-tworzy-commity
image: /images/columns.svg
featured: true
featuredImage: /images/columns-wide.svg
pinned: false
categories: ["Pisanie"]
tags: ["Edytor", "Git"]
---

Blog złożony z plików brzmi jak zajęcie dla miłośników terminala. Tak nie jest: obok publicznej witryny działa druga instancja, panel administracyjny, z edytorem w dwóch kolumnach.

Po lewej stronie się pisze, a po prawej widać wpis w szacie graficznej bloga, w szerokości ekranu telefonu, tabletu lub komputera.

<!--more-->

![Edytor z podglądem na żywo](/uploads/2026/12/editor.avif)

## Zapisywanie

Logowanie odbywa się przez konto GitHub. **Zapisanie wpisu to commit** w repozytorium bloga, podpisany nazwiskiem autora, po czym publiczna witryna jest budowana od nowa. Historia bloga to historia repozytorium.

## Biblioteka mediów

Obrazki przesyła się w edytorze, a biblioteka porządkuje je według roku i miesiąca, tak jak robi to WordPress. W przeglądarce są konwertowane do formatu AVIF, a dla małych ekranów powstają węższe wersje. Przed usunięciem obrazka biblioteka informuje, gdzie jest on jeszcze używany.

Panel administracyjny znajduje się pod `/admin/` w adresie bloga. Publiczne strony do niego nie odsyłają i nie potrzebują go do działania.

## Historia bez luk

Ponieważ każda zmiana to commit, nic nie ginie: każdą wersję każdego wpisu można odszukać i przywrócić.

Ta sama historia pokazuje jednak wszystkie szkice każdemu, kto ma dostęp do repozytorium. Repozytorium bloga powinno więc być prywatne, chyba że szkice może czytać każdy. Historię da się później oczyścić, ale to już osobny temat.
