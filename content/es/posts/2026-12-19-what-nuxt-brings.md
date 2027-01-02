---
postId: 108
title: "Lo que aporta Nuxt"
description: "nuxt-gitpress está construido sobre Nuxt. La compilación estática, los archivos de contenido, los componentes y los idiomas proceden de Nuxt y sus módulos."
date: "2026-12-19"
slug: lo-que-aporta-nuxt
image: /images/layers.svg
featured: false
pinned: false
categories: ["Conceptos básicos"]
tags: ["Nuxt", "Tecnología"]
---

nuxt-gitpress no se escribió desde cero. Se apoya en [Nuxt](https://nuxt.com), el framework para Vue, y le deja a él lo que hace bien.

Para un blog, eso significa que las páginas son componentes de Vue y que Nuxt las convierte en archivos estáticos cuando se construye el sitio.

<!--more-->

## De dónde viene cada cosa

- **Nuxt** construye las páginas, una vez por cada dirección, y las escribe en disco.
- **Nuxt Content** lee los archivos Markdown y los entrega a las páginas como datos.
- **Nuxt UI** proporciona los componentes, desde la cabecera hasta el editor, y con ellos su accesibilidad.
- **Nuxt I18n** se encarga de los veintidós idiomas de la interfaz.

## Capas

Un proyecto de Nuxt se puede componer de capas, cada una de ellas un pequeño proyecto en sí misma. El software lo aprovecha para sus partes: el núcleo con la lógica del blog, el editor y una capa por cada tema. Tu blog es la última capa, encima de todas las demás.

Por eso un blog ocupa poco. En su carpeta solo están el contenido, los ajustes y aquello que deba ser distinto: un componente con el mismo nombre sustituye al de la capa inferior.

## Actualizaciones

El software llega como paquete de npm. Una versión nueva es una línea en `package.json`, y la siguiente compilación ya la usa. Las páginas que ya están en línea no dependen de ella.
