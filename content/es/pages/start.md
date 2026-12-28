---
title: "Primeros pasos"
description: "De cero a un blog propio, en cuatro pasos."
---

Crear un blog propio requiere cuatro pasos. Necesitas Node.js y, para publicarlo, una cuenta de GitHub.

## Los cuatro pasos

::steps

### Crear la carpeta

`npx nuxt-gitpress new my-blog` genera un blog con contenido de ejemplo.

### Instalar y arrancar

`npm install` y después `npm run dev`: la administración se abre en tu propio equipo.

### Escribir

Cambia los ajustes, elige un tema y escribe una primera entrada.

### Publicar

Pon la carpeta en un repositorio y deja que un proveedor de alojamiento construya el sitio. `npm run build` genera el sitio público como páginas estáticas.

::

El paquete incluye una guía que te acompaña en cada paso, desde la cuenta hasta el sitio en línea, en diez idiomas.

Puedes [probar la administración](https://nuxt-gitpress.vercel.app/admin/) aquí mismo, sin cuenta. No guarda nada.

## Alojamiento en Vercel

Los blogs que gestionamos nosotros están alojados en Vercel, y les basta con su plan gratuito, pensado para sitios privados y no comerciales. Allí, un blog es un solo proyecto, alimentado desde su repositorio. Contiene el sitio público, que no es más que archivos estáticos, y, en `/admin/`, la administración, que necesita un pequeño servidor para el inicio de sesión y para escribir en GitHub. Cada commit pone en marcha una nueva compilación, y unos minutos después el cambio está en línea. `gitpress deploy` configura el proyecto mediante la CLI de Vercel.

Nada ata el sitio público a Vercel: sirve cualquier proveedor de alojamiento que entregue una carpeta de archivos. La administración necesita uno que ejecute Node.js.

## Para ser sinceros

El software todavía está en fase beta. Por el momento, configurar el alojamiento y el inicio de sesión requiere bastantes pasos, y aún puede haber cambios. Estamos trabajando en una aplicación de instalación que se encargará de esos pasos por ti; salvo que te guste trastear, lo mejor es esperar a que esté lista.
