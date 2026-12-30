---
postId: 105
title: "住在仓库里的博客"
description: "nuxt-gitpress 是什么：一款像 WordPress 那样工作、把一切都保存在 Git 仓库中的博客软件。"
date: "2026-11-08"
image: /images/frames.svg
featured: false
pinned: true
categories: ["基础"]
tags: ["介绍", "Git"]
---

**这个博客是一个演示**。它运行在 nuxt-gitpress 上，文章讲解的正是用来撰写它们的软件。

nuxt-gitpress 的工作方式和 WordPress 一样：文章和页面、分类和标签、菜单、侧边栏、媒体库、主题。不同之处在于这一切存放在哪里：它们是 Git 仓库中的文件。

<!--more-->

## 一个仓库，两个网站

- **公开网站**以静态方式构建：成品页面，不需要服务器。
- **管理后台**是写作的地方。它有服务器，让你用 GitHub 登录，并通过提交来保存。

## 创建博客

一条命令即可创建新博客的文件夹：

```bash
npx nuxt-gitpress new my-blog
```

现有的 WordPress 博客可以连同文章、页面和图片一起迁移过来。这是一款自由软件，采用 GPL 许可，你用它写下的内容归你所有。
