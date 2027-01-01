---
postId: 104
title: "Jeden blog, jednadvacet jazyků"
description: "Tento blog existuje v jednadvaceti jazycích. Každý z nich má svou složku, své adresy a vlastní nabídku."
date: "2026-10-20"
slug: jeden-blog-deset-jazyku
image: /images/routes.svg
featured: true
featuredImage: /images/routes-wide.svg
pinned: false
categories: ["Základy"]
tags: ["Jazyky", "Adresy"]
---

Čtete českou verzi tohoto příspěvku. Stejný příspěvek existuje ve dvaceti dalších jazycích a na řádku pod textem najdete odkazy na všechny.

Hlavní jazyk blogu je přímo na jeho adrese. Každý další jazyk dostane vlastní cestu: `/fr/` pro francouzštinu, `/de/` pro němčinu a tak dále. Arabština a hebrejština se píší zprava doleva a otočí se s nimi celá stránka: postranní panel i nabídka si vymění strany.

<!--more-->

## Jak vzniká překlad

Překlad je soubor se stejným názvem ve složce svého jazyka, pro češtinu `content/cs/posts`. Originál a překlad k sobě patří díky názvu a číslu, takže blog ví, které stránky má propojit.

## Co se překládá

- příspěvky a stránky, vždy s adresou v daném jazyce
- název blogu, jeho podtitul a zápatí
- nabídka, rubriky a widgety postranního panelu

Kdo přijde poprvé s prohlížečem nastaveným na jiný jazyk, dostane nenápadné upozornění, že stránka v tomto jazyce existuje. Dá se zavřít a už se neobjeví.

> Stránky, které na sebe navzájem odkazují jako na překlady, snáz najdou vyhledávače i lidé.
