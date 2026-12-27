---
postId: 101
title: "Una entrada es un archivo Markdown"
description: "Sin base de datos y sin formato de exportación: cada entrada es un archivo de texto con una breve cabecera, y su nombre determina su dirección."
date: "2026-09-03"
slug: una-entrada-es-un-archivo-markdown
image: /images/marks.svg
featured: false
pinned: false
categories: ["Escritura"]
tags: ["Markdown", "Archivos"]
---

Cada entrada de este blog es un archivo de la carpeta `content/posts`. Su nombre empieza con la fecha y el resto pasa a formar parte de la dirección: `2026-09-03-a-post-is-a-markdown-file.md`.

La cabecera del archivo contiene lo que no es texto: el título, una descripción para los buscadores, la imagen, las categorías y las etiquetas. Debajo viene Markdown sin más, con **pasajes en negrita**, [enlaces](https://example.org) y listas.

<!--more-->

## El extracto

Una línea con `<!--more-->` pone fin al extracto. Lo que está por encima aparece en la lista de la página de inicio; el resto, solo en la página de la entrada. Acabas de pasar esa línea.

## Lo que puede tener una entrada

- una imagen, que se muestra pequeña en las listas y a tamaño completo al hacer clic
- un lugar en el carrusel de la página de inicio (`featured`)
- un puesto fijo al principio de la lista (`pinned`)
- un número que es el mismo en todos los idiomas

> Como una entrada es un archivo, se puede leer, mover y corregir con cualquier editor, y se seguirá abriendo dentro de veinte años.
