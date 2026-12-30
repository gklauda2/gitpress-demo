---
postId: 108
title: "Nuxt 带来了什么"
description: "nuxt-gitpress 基于 Nuxt 构建。静态构建、内容文件、组件和多语言都来自 Nuxt 及其模块。"
date: "2026-12-19"
image: /images/layers.svg
featured: false
pinned: false
categories: ["基础"]
tags: ["Nuxt", "技术"]
---

nuxt-gitpress 并不是从零写起的。它建立在基于 Vue 的框架 [Nuxt](https://nuxt.com) 之上，Nuxt 擅长的事就交给它做。

对博客来说，这意味着页面是 Vue 组件，构建网站时 Nuxt 把它们变成静态文件。

<!--more-->

## 各部分从何而来

- **Nuxt** 构建页面，每个网址构建一次，并写入磁盘。
- **Nuxt Content** 读取 Markdown 文件，将其作为数据交给页面。
- **Nuxt UI** 提供从页眉到编辑器的各种组件，无障碍支持也随之而来。
- **Nuxt I18n** 支撑着界面的二十一种语言。

## 层

Nuxt 项目可以由多个层（layer）组合而成，每一层本身都是一个小项目。软件用层来划分各个部分：包含博客逻辑的核心、编辑器，以及每个主题各一层。你的博客是叠在最上面的一层。

因此博客可以保持小巧。它的文件夹里只有内容、设置，以及想要改动的部分：同名组件会替换下层的组件。

## 更新

软件以 npm 包的形式发布。换用新版本只需改 `package.json` 中的一行，下一次构建就会使用它。已经上线的页面不依赖它。
