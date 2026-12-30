---
title: "快速上手"
description: "三步拥有自己的博客，无需安装任何东西。"
---

想要自己的博客，只需两个免费账户，再点一下按钮。不需要安装任何东西，也不必会编程。

## 三个步骤

::steps

### 一个 GitHub 账户

你的文字和图片保存在 GitHub。如果还没有账户，请[创建一个](https://github.com/signup)，并验证你的电子邮箱。

### 一个 Vercel 账户

Vercel 负责把你的博客发布到网上。[创建账户](https://vercel.com/signup)时选择“Hobby”方案（个人博客免费使用），并选择“Continue with GitHub”。那里还能看到 GitLab 和 Bitbucket，但博客的管理后台只支持 GitHub。

### 你的博客

两个账户都有了，再点按钮。博客会创建在你此刻登录的账户中。

:create-blog{label="创建博客"}

- 用你自己的名称代替 `my-blog`，它会成为网址的一部分。
- 让仓库保持私有。
- 等待博客准备就绪。这需要几分钟，黄色警告不必理会。

::

如果 Vercel 问你要导入哪个仓库，说明它在创建账户的过程中丢失了按钮带来的信息。请回到这里再点一次按钮。

## 接下来：写作

打开你的博客网址，并在末尾加上 `/admin/`。这就是管理后台。第一次打开时，它会引导你创建访问 GitHub 的凭据；以后直接登录即可。

![管理后台的第一个界面，设置从这里开始](/uploads/2026/12/setup-zh.avif)

现在你可以挑选外观、给博客起名，并写下第一篇文章。在此之前，你可以不用账户就先把这些都[试用一下](https://nuxt-gitpress.vercel.app/admin/)。那里不会保存任何内容。

## 须知

- **网址**：如果你取的名称已被占用，Vercel 会在后面加一个词。你可以在 Vercel 项目的“Settings”→“Domains”中更改网址，最好在第一次打开管理后台之前进行。
- **私有**：仓库必须保持私有，因为它保存着你的草稿和访问密钥。博客本身仍然对所有人可见。
- **更新**：你的博客会自动获取软件的新版本。
- **备份**：你可以在管理后台的“工具”中下载所有文字和图片。

[详细指南](https://github.com/gklauda2/nuxt-gitpress/blob/main/docs/setup.zh.md)还介绍了如何使用自己的域名、迁移 WordPress 博客以及多人写作。

## 给开发者

`npx nuxt-gitpress new my-blog` 在你自己的电脑上创建博客，`npm run dev` 启动它。公开网站由静态文件组成，可以放在任何托管服务上；管理后台则需要支持 Node.js 的托管服务。详情见 [README](https://github.com/gklauda2/nuxt-gitpress#readme)。

## 实话实说

这款软件还很年轻，处于 Beta 测试阶段。有些东西可能会改变，偶尔也会有功能出问题。我们自己的博客就在用它。
