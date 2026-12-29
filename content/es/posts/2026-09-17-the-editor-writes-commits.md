---
postId: 102
title: "El editor hace commits"
description: "Nadie necesita saber Git para escribir aquí: la administración tiene un editor con vista previa, y guardar es hacer un commit."
date: "2026-09-17"
slug: el-editor-hace-commits
image: /images/columns.svg
featured: true
featuredImage: /images/columns-wide.svg
pinned: false
categories: ["Escritura"]
tags: ["Editor", "Git"]
---

Un blog hecho de archivos suena a trabajo para quienes disfrutan con la terminal. No es así: junto al sitio público funciona una segunda instancia, la administración, con un editor en dos columnas.

A la izquierda escribes; a la derecha ves la entrada con el aspecto del blog, al ancho de un móvil, de una tableta o de un ordenador.

<!--more-->

![El editor con la vista previa en directo](/uploads/2026/12/editor.avif)

## Guardar

Inicias sesión con tu cuenta de GitHub. **Guardar una entrada es hacer un commit** en el repositorio del blog, a tu nombre, y con él se vuelve a construir el sitio público. El historial del blog es el historial del repositorio.

## La biblioteca de medios

Las imágenes se suben en el editor y se archivan por año y mes, como hace WordPress. Se convierten a AVIF en el navegador, con versiones más estrechas para las pantallas pequeñas. Antes de borrar una imagen, la biblioteca indica dónde se sigue utilizando.

La administración está en `/admin/`, dentro de la dirección del blog. Las páginas públicas no enlazan con ella ni la necesitan para funcionar.

## Un historial sin lagunas

Como cada cambio es un commit, nunca se pierde nada: se puede consultar y recuperar cualquier versión de cualquier entrada.

Ese mismo historial muestra todos los borradores a quien pueda leer el repositorio. Mantén privado el repositorio de un blog, salvo que cualquiera pueda leer sus borradores. Un historial se puede limpiar a posteriori, pero ese es un tema aparte.
