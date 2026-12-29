---
postId: 105
title: "Bir depoda yaşayan blog"
description: "nuxt-gitpress nedir: WordPress gibi çalışan ve her şeyi bir Git deposunda saklayan blog yazılımı."
date: "2026-11-08"
image: /images/frames.svg
featured: false
pinned: true
categories: ["Temel bilgiler"]
tags: ["Tanıtım", "Git"]
---

**Bu blog bir demodur.** nuxt-gitpress ile çalışır ve yazıları, yazıldıkları yazılımı anlatır.

nuxt-gitpress, WordPress’in çalıştığı gibi çalışır: yazılar ve sayfalar, kategoriler ve etiketler, bir menü, bir kenar çubuğu, bir ortam kütüphanesi, temalar. Farklı olan, bunların durduğu yerdir: hepsi bir Git deposundaki dosyalardır.

<!--more-->

## Tek depodan iki site

- **Herkese açık site** statik olarak derlenir: sunucu gerektirmeyen hazır sayfalar.
- **Yönetim paneli** yazıların yazıldığı yerdir. Bir sunucusu vardır, GitHub ile giriş yaptırır ve commit atarak kaydeder.

## Başlamak

Tek bir komut yeni bir blogun klasörünü oluşturur:

```bash
npx nuxt-gitpress new my-blog
```

Mevcut bir WordPress blogu yazıları, sayfaları ve görselleriyle devralınabilir. Yazılım özgürdür, GPL lisanslıdır ve onunla yazdıklarınız sizindir.
