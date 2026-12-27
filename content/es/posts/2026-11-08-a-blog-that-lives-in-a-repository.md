---
postId: 105
title: "Un blog que vive en un repositorio"
description: "Qué es nuxt-gitpress: un software de blogs que funciona como WordPress y lo guarda todo en un repositorio Git."
date: "2026-11-08"
slug: un-blog-que-vive-en-un-repositorio
image: /images/frames.svg
featured: false
pinned: true
categories: ["Conceptos básicos"]
tags: ["Introducción", "Git"]
---

**Este blog es una demostración.** Funciona con nuxt-gitpress, y sus entradas explican el software con el que están escritas.

nuxt-gitpress funciona como WordPress: entradas y páginas, categorías y etiquetas, un menú, una barra lateral, una biblioteca de medios, temas. Lo que cambia es dónde se guarda todo: en forma de archivos, en un repositorio Git.

<!--more-->

## Dos sitios a partir de un repositorio

- **El sitio público** se construye de forma estática: páginas terminadas que no necesitan servidor.
- **La administración** es donde se escriben las entradas. Tiene un servidor, permite iniciar sesión con GitHub y guarda mediante commits.

## Para empezar

Un solo comando crea la carpeta de un blog nuevo:

```bash
npx nuxt-gitpress new my-blog
```

Un blog de WordPress existente se puede trasladar con sus entradas, páginas e imágenes. El software es libre, con licencia GPL, y lo que escribas con él es tuyo.
