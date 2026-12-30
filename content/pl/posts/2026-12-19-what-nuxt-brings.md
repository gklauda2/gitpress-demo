---
postId: 108
title: "Co wnosi Nuxt"
description: "nuxt-gitpress jest oparty na Nuxt. Statyczne budowanie, pliki z treścią, komponenty i języki to zasługa Nuxt i jego modułów."
date: "2026-12-19"
slug: co-wnosi-nuxt
image: /images/layers.svg
featured: false
pinned: false
categories: ["Podstawy"]
tags: ["Nuxt", "Technologia"]
---

nuxt-gitpress nie został napisany od zera. Opiera się na [Nuxt](https://nuxt.com), frameworku dla Vue, i pozostawia mu to, co ten robi dobrze.

W przypadku bloga oznacza to, że strony są komponentami Vue, a Nuxt podczas budowania witryny zamienia je w statyczne pliki.

<!--more-->

## Co skąd pochodzi

- **Nuxt** buduje strony, po jednym razie dla każdego adresu, i zapisuje je na dysku.
- **Nuxt Content** odczytuje pliki Markdown i przekazuje je stronom jako dane.
- **Nuxt UI** dostarcza komponenty, od nagłówka strony po edytor, a wraz z nimi ich dostępność dla osób z niepełnosprawnościami.
- **Nuxt I18n** odpowiada za dwadzieścia jeden języków interfejsu.

## Warstwy

Projekt Nuxt można złożyć z warstw, z których każda jest małym, osobnym projektem. Oprogramowanie dzieli się w ten sposób na części: rdzeń z logiką bloga, edytor i po jednej warstwie na każdy motyw. Sam blog jest ostatnią warstwą, na samej górze.

Dlatego blog pozostaje mały. Jego folder zawiera treść, ustawienia i to, co ma wyglądać lub działać inaczej: komponent o tej samej nazwie zastępuje ten z niższej warstwy.

## Aktualizacje

Oprogramowanie jest dostarczane jako pakiet npm. Nowa wersja to jeden wiersz w pliku `package.json`, a używa jej już następne budowanie. Strony, które są już w sieci, od niej nie zależą.
