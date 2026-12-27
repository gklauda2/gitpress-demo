---
postId: 101
title: "Um artigo é um ficheiro Markdown"
description: "Sem base de dados, sem formato de exportação: cada artigo é um ficheiro de texto com um cabeçalho curto, e o seu nome determina o endereço."
date: "2026-09-03"
slug: um-artigo-e-um-ficheiro-markdown
image: /images/marks.svg
featured: false
pinned: false
categories: ["Escrita"]
tags: ["Markdown", "Ficheiros"]
---

Cada artigo deste blog é um ficheiro na pasta `content/posts`. O nome começa pela data, e o resto passa a fazer parte do endereço: `2026-09-03-a-post-is-a-markdown-file.md`.

O cabeçalho do ficheiro guarda o que não é texto: o título, uma descrição para os motores de busca, a imagem, as categorias e as etiquetas. Por baixo vem Markdown simples, com **passagens a negrito**, [ligações](https://example.org) e listas.

<!--more-->

## O excerto

Uma linha com `<!--more-->` assinala o fim do excerto. O que está acima dela aparece na lista da página inicial; o resto, apenas na página do artigo. Acabou de passar por essa linha.

## O que um artigo pode ter

- uma imagem, mostrada em tamanho pequeno nas listas e em tamanho real ao clicar
- um lugar no carrossel da página inicial (`featured`)
- um lugar fixo no topo da lista (`pinned`)
- um número que se mantém igual em todas as línguas

> Como um artigo é um ficheiro, pode ser lido, movido e corrigido com qualquer editor, e continuará a abrir daqui a vinte anos.
