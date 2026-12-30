---
postId: 105
title: "住在儲存庫裡的網誌"
description: "nuxt-gitpress 是什麼：像 WordPress 一樣運作、把一切保存在 Git 儲存庫中的網誌軟體。"
date: "2026-11-08"
image: /images/frames.svg
featured: false
pinned: true
categories: ["基礎"]
tags: ["介紹", "Git"]
---

**這個網誌是一個示範。** 它以 nuxt-gitpress 執行，文章說明的正是用來撰寫它們的軟體。

nuxt-gitpress 的運作方式和 WordPress 一樣：文章和頁面、分類和標籤、選單、側邊欄、媒體庫、佈景主題。不同之處在於這一切存放的地方，也就是 Git 儲存庫中的檔案。

<!--more-->

## 一個儲存庫，兩個網站

- **公開網站**以靜態方式建置：成品頁面，不需要伺服器。
- **管理後台**是撰寫文章的地方。它有伺服器，讓你以 GitHub 登入，並透過提交來儲存。

## 建立網誌

一行指令就能建立新網誌的資料夾：

```bash
npx nuxt-gitpress new my-blog
```

現有的 WordPress 網誌可以連同文章、頁面和圖片一起搬移過來。這套軟體是自由軟體，採用 GPL 授權，你用它寫下的內容屬於你自己。
