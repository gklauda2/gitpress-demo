---
postId: 108
title: "Nuxt 帶來了什麼"
description: "nuxt-gitpress 以 Nuxt 為基礎。靜態建置、內容檔案、元件和多語言都來自 Nuxt 及其模組。"
date: "2026-12-19"
image: /images/layers.svg
featured: false
pinned: false
categories: ["基礎"]
tags: ["Nuxt", "技術"]
---

nuxt-gitpress 並不是從零開始寫的。它建立在 Vue 的框架 [Nuxt](https://nuxt.com) 之上，Nuxt 擅長的事就交給它處理。

對網誌來說，這代表頁面是 Vue 元件，而 Nuxt 在建置網站時把它們轉成靜態檔案。

<!--more-->

## 各部分從何而來

- **Nuxt** 建置頁面，每個網址建置一次，並寫入磁碟。
- **Nuxt Content** 讀取 Markdown 檔案，以資料的形式交給頁面。
- **Nuxt UI** 提供從頁首到編輯器的各種元件，以及隨之而來的無障礙功能。
- **Nuxt I18n** 承載介面的二十二種語言。

## 層

Nuxt 專案可以由多個層（layer）組合而成，每一層本身都是一個小專案。軟體用層來劃分各個部分：包含網誌邏輯的核心、編輯器，以及每款佈景主題各一層。你的網誌是疊在最上面的最後一層。

網誌因此可以保持精簡。它的資料夾只放內容、設定，以及想要改得不一樣的部分：同名的元件會取代下層的元件。

## 更新

軟體以 npm 套件的形式發佈。換用新版本只要改 `package.json` 中的一行，下次建置就會使用它。已經上線的頁面不依賴它。
