---
postId: 108
title: "Nuxt neler getiriyor"
description: "nuxt-gitpress, Nuxt üzerine kuruludur. Statik derleme, içerik dosyaları, bileşenler ve diller Nuxt’tan ve modüllerinden gelir."
date: "2026-12-19"
image: /images/layers.svg
featured: false
pinned: false
categories: ["Temel bilgiler"]
tags: ["Nuxt", "Teknoloji"]
---

nuxt-gitpress sıfırdan yazılmadı. Vue çatısı [Nuxt](https://nuxt.com) üzerinde durur ve iyi yaptığı işleri ona bırakır.

Bir blog için bu şu demek: sayfalar Vue bileşenleridir ve Nuxt, site derlenirken onları statik dosyalara dönüştürür.

<!--more-->

## Ne nereden geliyor

- **Nuxt** sayfaları her adres için bir kez oluşturur ve diske yazar.
- **Nuxt Content** Markdown dosyalarını okur ve sayfalara veri olarak iletir.
- **Nuxt UI** üst bölümden düzenleyiciye kadar bileşenleri ve onlarla birlikte erişilebilirliklerini sağlar.
- **Nuxt I18n** arayüzün yirmi bir dilini taşır.

## Katmanlar

Bir Nuxt projesi, her biri kendi başına küçük bir proje olan katmanlardan oluşturulabilir. Yazılım bunu kendi parçaları için kullanır: blog mantığını içeren çekirdek, düzenleyici ve her tema için bir katman. Blogunuz en üstteki son katmandır.

Blogun küçük kalması bundandır. Klasöründe içerik, ayarlar ve farklı olmasını istediği şeyler bulunur: aynı adı taşıyan bir bileşen, alttakinin yerini alır.

## Güncellemeler

Yazılım bir npm paketi olarak gelir. Yeni bir sürüm `package.json` dosyasında tek bir satırdır ve bir sonraki derleme onu kullanır. Zaten yayında olan sayfalar buna bağlı değildir.
