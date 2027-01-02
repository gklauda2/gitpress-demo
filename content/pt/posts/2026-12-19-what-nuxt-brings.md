---
postId: 108
title: "O que o Nuxt traz"
description: "O nuxt-gitpress assenta no Nuxt. A compilação estática, os ficheiros de conteúdo, os componentes e as línguas vêm todos do Nuxt e dos seus módulos."
date: "2026-12-19"
slug: o-que-o-nuxt-traz
image: /images/layers.svg
featured: false
pinned: false
categories: ["Noções básicas"]
tags: ["Nuxt", "Tecnologia"]
---

O nuxt-gitpress não foi escrito a partir do zero. Assenta no [Nuxt](https://nuxt.com), a framework para Vue, e deixa a seu cargo aquilo que ele faz bem.

Para um blog, isso significa que as páginas são componentes Vue e que o Nuxt as transforma em ficheiros estáticos quando o site é construído.

<!--more-->

## O que vem de onde

- **O Nuxt** constrói as páginas, uma vez para cada endereço, e grava-as em disco.
- **O Nuxt Content** lê os ficheiros Markdown e entrega-os às páginas como dados.
- **O Nuxt UI** fornece os componentes, do cabeçalho ao editor, e com eles a respetiva acessibilidade.
- **O Nuxt I18n** trata das vinte e duas línguas da interface.

## Camadas

Um projeto Nuxt pode ser composto por camadas, cada uma delas um pequeno projeto autónomo. O software usa-as para as suas partes: o núcleo com a lógica do blog, o editor e uma camada por tema. O seu blog é a última camada, por cima de todas.

É por isso que um blog se mantém pequeno. A sua pasta contém o conteúdo, as opções e aquilo que o blog quiser ter de diferente: um componente com o mesmo nome substitui o da camada inferior.

## Atualizações

O software chega como pacote npm. Uma nova versão é uma linha em `package.json`, e a compilação seguinte já a usa. As páginas que já estão online não dependem disso.
