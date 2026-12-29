---
title: "Primeros pasos"
description: "Tu propio blog en tres pasos, sin instalar nada."
---

Para tener tu propio blog necesitas dos cuentas gratuitas y pulsar un botón. No hay que instalar nada, ni hace falta saber programar.

## En tres pasos

::steps

### Una cuenta en GitHub

En GitHub se guardan tus textos e imágenes. Si todavía no tienes cuenta, [créala](https://github.com/signup) y confirma tu dirección de correo electrónico.

### Una cuenta en Vercel

Vercel pone tu blog en internet. [Crea la cuenta](https://vercel.com/signup) con el plan «Hobby», que es gratuito para blogs personales, y elige «Continue with GitHub». Allí verás también GitLab y Bitbucket, pero la administración del blog solo funciona con GitHub.

### Tu blog

Pulsa el botón solo cuando tengas las dos cuentas. El blog se crea en las cuentas en las que tengas la sesión iniciada en ese momento.

:create-blog{label="Crear un blog"}

- Cambia `my-blog` por un nombre tuyo. Pasa a formar parte de la dirección.
- Deja el repositorio como privado.
- Espera a que el blog esté listo. Tarda unos minutos, y los avisos amarillos puedes pasarlos por alto.

::

Si Vercel te pregunta qué repositorio quieres importar, es que ha perdido de vista el botón mientras se creaba tu cuenta. Vuelve aquí y púlsalo otra vez.

## Después: escribir

Abre la dirección de tu blog con `/admin/` al final. Esa es la administración. La primera vez te guía para crear su acceso a GitHub; después solo tienes que iniciar sesión.

![La primera pantalla de la administración, con la que empieza la configuración](/uploads/2026/12/setup-es.avif)

Ahora puedes elegir un aspecto, poner nombre al blog y escribir tu primera entrada. Puedes [probar todo esto](https://nuxt-gitpress.vercel.app/admin/) antes, sin cuenta. Allí no se guarda nada.

## Conviene saber

- **La dirección:** si el nombre elegido ya está ocupado, Vercel le añade una palabra. Puedes cambiar la dirección en el proyecto de Vercel, en «Settings» → «Domains», preferiblemente antes de abrir la administración por primera vez.
- **Privado:** el repositorio tiene que seguir siendo privado, porque contiene tus borradores y la clave de tu acceso. El blog en sí es visible para todo el mundo de todos modos.
- **Actualizaciones:** tu blog se descarga por sí mismo las nuevas versiones del software.
- **Copia de seguridad:** puedes descargar todos los textos e imágenes en la administración, en «Herramientas».

La [guía detallada](https://github.com/gklauda2/nuxt-gitpress/blob/main/docs/setup.es.md) explica además cómo usar tu propio dominio, traer un blog de WordPress y escribir entre varias personas.

## Para desarrolladores

`npx nuxt-gitpress new my-blog` crea un blog en tu propio equipo, y `npm run dev` lo arranca. El sitio público está hecho de archivos estáticos y funciona en cualquier alojamiento; la administración necesita uno con Node.js. Los detalles están en el [readme](https://github.com/gklauda2/nuxt-gitpress#readme).

## Para ser sinceros

El software todavía es joven y está en fase beta. Puede haber cambios, y de vez en cuando algo no funcionará. Nosotros lo usamos para nuestros propios blogs.
