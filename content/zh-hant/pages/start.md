---
title: "快速上手"
description: "三個步驟擁有自己的網誌，不需安裝任何東西。"
---

想擁有自己的網誌，只需要兩個免費帳號，再按一個按鈕。不需要安裝任何東西，也不必會寫程式。

## 三個步驟

::steps

### GitHub 帳號

你的文字和圖片保存在 GitHub。如果還沒有帳號，請[建立一個](https://github.com/signup)，並驗證你的電子郵件信箱。

### Vercel 帳號

Vercel 負責讓你的網誌上線。[建立帳號](https://vercel.com/signup)時選擇「Hobby」方案（個人網誌可免費使用），再選擇「Continue with GitHub」。那裡也看得到 GitLab 和 Bitbucket，但網誌的管理後台只支援 GitHub。

### 你的網誌

兩個帳號都準備好之後再按按鈕。網誌會建立在你當下登入的帳號中。

:create-blog{label="建立網誌"}

- 把 `my-blog` 換成你自己取的名稱，它會成為網址的一部分。
- 讓儲存庫保持私人。
- 等待網誌準備完成。這需要幾分鐘，黃色的警告可以忽略。

::

如果 Vercel 問你要匯入哪一個儲存庫，表示它在建立帳號的過程中遺失了按鈕帶來的資訊。請回到這裡再按一次。

## 接著：開始寫作

開啟你的網誌網址，並在結尾加上 `/admin/`。這就是管理後台。第一次使用時，它會引導你建立存取 GitHub 的憑證；之後只要登入即可。

![管理後台的第一個畫面，設定從這裡開始](/uploads/2026/12/setup-zh.avif)

現在你可以挑選外觀、為網誌命名，並寫下第一篇文章。在此之前，你也可以不註冊帳號，先[把這些功能全部試用一遍](https://nuxt-gitpress.vercel.app/admin/)。在那裡不會儲存任何內容。

## 注意事項

- **網址**：如果你取的名稱已經有人使用，Vercel 會在後面加上一個字詞。你可以在 Vercel 專案的「Settings」→「Domains」更改網址，最好在第一次開啟管理後台之前完成。
- **私人**：儲存庫必須保持私人，因為裡面存放著你的草稿和存取金鑰。網誌本身仍然是所有人都看得到的。
- **更新**：你的網誌會自行取得軟體的新版本。
- **備份**：你可以在管理後台的「工具」中下載所有文字和圖片。

[詳細指南](https://github.com/gklauda2/nuxt-gitpress/blob/main/docs/setup.zh-hant.md)還說明了如何使用自己的網域、搬移 WordPress 網誌，以及多人一起寫作。

## 給開發人員

`npx nuxt-gitpress new my-blog` 會在你自己的電腦上建立網誌，`npm run dev` 則啟動它。公開網站由靜態檔案組成，任何主機都能執行；管理後台需要支援 Node.js 的主機。詳情請見 [README](https://github.com/gklauda2/nuxt-gitpress#readme)。

## 老實說

這套軟體還很年輕，目前是 Beta 版。有些地方可能會改變，偶爾也會有功能出狀況。我們自己的網誌就是用它架設的。
