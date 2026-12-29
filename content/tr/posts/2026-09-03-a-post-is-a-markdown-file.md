---
postId: 101
title: "Her yazı bir Markdown dosyasıdır"
description: "Veritabanı yok, dışa aktarma biçimi yok: her yazı kısa bir başlık bölümü olan bir metin dosyasıdır ve adresini dosyanın adı belirler."
date: "2026-09-03"
image: /images/marks.svg
featured: false
pinned: false
categories: ["Yazmak"]
tags: ["Markdown", "Dosyalar"]
---

Bu blogdaki her yazı, `content/posts` klasöründe bir dosyadır. Dosya adı tarihle başlar, gerisi adresin bir parçası olur: `2026-09-03-a-post-is-a-markdown-file.md`.

Dosyanın başında metnin kendisi dışındaki bilgiler durur: başlık, arama motorları için bir açıklama, görsel, kategoriler ve etiketler. Altında düz Markdown gelir: **kalın yazılmış bölümler**, [bağlantılar](https://example.org) ve listeler.

<!--more-->

## Özet

`<!--more-->` içeren bir satır özeti bitirir. Bu satırın üstündekiler ana sayfadaki listede görünür, gerisi yalnızca yazının kendi sayfasında. O satırı az önce geçtiniz.

## Bir yazıda neler olabilir

- listelerde küçük, tıklayınca tam boyutta görünen bir görsel
- ana sayfadaki kaydırıcıda bir yer (`featured`)
- listenin en üstünde sabit bir yer (`pinned`)
- her dilde aynı kalan bir numara

> Yazı bir dosya olduğu için herhangi bir düzenleyiciyle okunabilir, taşınabilir ve düzeltilebilir; yirmi yıl sonra da açılır.
