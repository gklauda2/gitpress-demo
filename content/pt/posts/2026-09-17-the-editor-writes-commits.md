---
postId: 102
title: "O editor escreve commits"
description: "Ninguém precisa de saber Git para escrever aqui: a administração tem um editor com pré-visualização, e guardar é fazer um commit."
date: "2026-09-17"
slug: o-editor-escreve-commits
image: /images/columns.svg
featured: true
featuredImage: /images/columns-wide.svg
pinned: false
categories: ["Escrita"]
tags: ["Editor", "Git"]
---

Um blog feito de ficheiros parece trabalho para quem gosta de terminais. Não é: ao lado do site público funciona uma segunda instância, a administração, com um editor em duas colunas.

À esquerda escreve-se, à direita vê-se o artigo com o aspeto do blog, na largura de um telemóvel, de um tablet ou de um computador.

<!--more-->

![O editor com a pré-visualização em direto](/uploads/2026/12/editor.avif)

## Guardar

O início de sessão faz-se com a conta do GitHub. **Guardar um artigo é fazer um commit** no repositório do blog, em seu nome, e o site público é construído de novo com ele. O histórico do blog é o histórico do repositório.

## A biblioteca multimédia

As imagens são carregadas no editor e arquivadas por ano e mês, tal como faz o WordPress. São convertidas para AVIF no navegador, com versões mais estreitas para ecrãs pequenos. Antes de uma imagem ser eliminada, a biblioteca indica onde ainda está a ser usada.

A administração encontra-se em `/admin/`, no endereço do blog. As páginas públicas não têm ligações para ela e não precisam dela para funcionar.

## Um histórico sem lacunas

Como cada alteração é um commit, nada se perde: é possível consultar e recuperar qualquer versão de qualquer artigo.

Esse mesmo histórico mostra todos os rascunhos a quem tiver acesso de leitura ao repositório. Mantenha privado o repositório de um blog, a não ser que os rascunhos possam ser lidos por toda a gente. É possível limpar um histórico mais tarde, mas isso já é outro assunto.
