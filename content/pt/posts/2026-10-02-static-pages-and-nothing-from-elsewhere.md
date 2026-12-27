---
postId: 103
title: "Páginas estáticas, e nada vindo de fora"
description: "O site público é uma pasta de páginas prontas. Os tipos de letra, os ícones e até a pesquisa vêm do próprio blog."
date: "2026-10-02"
slug: paginas-estaticas-e-nada-vindo-de-fora
image: /images/rings.svg
featured: false
pinned: false
categories: ["Noções básicas"]
tags: ["Velocidade", "Privacidade"]
---

O que os visitantes veem aqui foi gravado em disco uma única vez, quando o blog foi construído. Nenhum servidor monta uma página enquanto alguém espera por ela, e não há uma base de dados que possa ser lenta ou invadida.

Isso torna o site rápido e também barato: uma pasta de ficheiros pode ser alojada em quase qualquer lado, muitas vezes gratuitamente.

<!--more-->

## Nada vindo de fora

As páginas não carregam nada de outras empresas. Os tipos de letra fazem parte da compilação, os ícones também, e nenhuma página pede o que quer que seja a terceiros. Saber quem lê este blog não é da conta de mais ninguém.

## Uma pesquisa sem servidor

A pesquisa funciona no navegador. A compilação termina com a criação de um índice de todos os artigos e páginas, dividido em pequenos ficheiros, e a janela de pesquisa carrega apenas as partes necessárias para cada consulta. Experimente: carregue no campo de pesquisa na barra lateral.

- as páginas são construídas uma vez e depois apenas servidas
- as imagens chegam na largura de que o ecrã precisa
- uma alteração ao conteúdo dá início a uma nova compilação
