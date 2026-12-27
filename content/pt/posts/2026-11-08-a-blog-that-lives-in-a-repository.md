---
postId: 105
title: "Um blog que vive num repositório"
description: "O que é o nuxt-gitpress: um software para blogs que funciona como o WordPress e guarda tudo num repositório Git."
date: "2026-11-08"
slug: um-blog-que-vive-num-repositorio
image: /images/frames.svg
featured: false
pinned: true
categories: ["Noções básicas"]
tags: ["Introdução", "Git"]
---

**Este blog é uma demonstração.** Funciona com o nuxt-gitpress, e os seus artigos explicam o software com que são escritos.

O nuxt-gitpress funciona como o WordPress: artigos e páginas, categorias e etiquetas, um menu, uma barra lateral, uma biblioteca multimédia, temas. A diferença está no lugar onde tudo isso vive: em ficheiros num repositório Git.

<!--more-->

## Dois sites a partir de um repositório

- **O site público** é construído de forma estática: páginas prontas que não precisam de servidor.
- **A administração** é onde os artigos são escritos. Tem um servidor, o início de sessão faz-se com o GitHub e guardar é fazer um commit.

## Para começar

Um único comando cria a pasta de um novo blog:

```bash
npx nuxt-gitpress new my-blog
```

Um blog WordPress já existente pode ser importado com os seus artigos, páginas e imagens. O software é livre, licenciado sob a GPL, e o que escrever com ele é seu.
