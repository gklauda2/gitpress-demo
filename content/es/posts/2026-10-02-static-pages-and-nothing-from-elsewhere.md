---
postId: 103
title: "Páginas estáticas, y nada de fuera"
description: "El sitio público es una carpeta de páginas ya terminadas. Las fuentes, los iconos e incluso la búsqueda proceden del propio blog."
date: "2026-10-02"
slug: paginas-estaticas-y-nada-de-fuera
image: /images/rings.svg
featured: false
pinned: false
categories: ["Conceptos básicos"]
tags: ["Velocidad", "Privacidad"]
---

Lo que los visitantes ven aquí se escribió en disco una sola vez, cuando se construyó el blog. Ningún servidor compone una página mientras alguien la espera, y no hay ninguna base de datos que pueda ir lenta o sufrir una intrusión.

Eso hace que el sitio sea rápido y también barato: una carpeta de archivos se puede alojar casi en cualquier parte, a menudo gratis.

<!--more-->

## Nada de fuera

Las páginas no cargan nada de otras empresas. Las fuentes se incluyen en la compilación, los iconos también, y ninguna página pide nada a terceros. Quién lee este blog no es asunto de nadie más.

## Una búsqueda sin servidor

La búsqueda funciona en el navegador. La compilación termina escribiendo un índice de todas las entradas y páginas, dividido en archivos pequeños, y la ventana de búsqueda carga solo las partes que necesita cada consulta. Pruébalo: pulsa el campo de búsqueda de la barra lateral.

- las páginas se construyen una vez y después solo se sirven
- las imágenes llegan con el ancho que necesita la pantalla
- un cambio en el contenido pone en marcha una nueva compilación
