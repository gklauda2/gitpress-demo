---
postId: 105
title: "저장소에 사는 블로그"
description: "nuxt-gitpress는 WordPress처럼 작동하면서 모든 것을 Git 저장소에 보관하는 블로그 소프트웨어입니다."
date: "2026-11-08"
image: /images/frames.svg
featured: false
pinned: true
categories: ["기초"]
tags: ["소개", "Git"]
---

**이 블로그는 데모입니다**. nuxt-gitpress로 운영되며, 글에서는 그 글을 쓰는 데 사용한 소프트웨어를 설명합니다.

nuxt-gitpress는 WordPress처럼 작동합니다. 글과 페이지, 카테고리와 태그, 메뉴, 사이드바, 미디어 라이브러리, 테마가 있습니다. 다른 점은 이 모든 것이 보관되는 곳입니다. 전부 Git 저장소에 파일로 들어 있습니다.

<!--more-->

## 저장소 하나에서 나오는 두 사이트

- **공개 사이트**는 정적으로 빌드됩니다. 서버가 필요 없는 완성된 페이지입니다.
- **관리 화면**은 글을 쓰는 곳입니다. 서버가 있고, GitHub로 로그인하며, 커밋으로 저장합니다.

## 시작하기

명령 하나로 새 블로그 폴더를 만듭니다.

```bash
npx nuxt-gitpress new my-blog
```

기존 WordPress 블로그는 글, 페이지, 이미지와 함께 옮겨 올 수 있습니다. 소프트웨어는 GPL 라이선스의 자유 소프트웨어이며, 이것으로 쓴 글은 작성자의 것입니다.
