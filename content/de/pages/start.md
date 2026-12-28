---
title: "Erste Schritte"
description: "In drei Schritten zum eigenen Blog, ohne etwas zu installieren."
---

Für ein eigenes Blog brauchst du zwei kostenlose Konten und einen Knopfdruck. Zu installieren gibt es nichts, und programmieren können musst du auch nicht.

## In drei Schritten

::steps

### Ein Konto bei GitHub

Bei GitHub liegen deine Texte und Bilder. Hast du noch kein Konto, [lege eins an](https://github.com/signup) und bestätige deine E-Mail-Adresse.

### Ein Konto bei Vercel

Vercel stellt dein Blog ins Netz. [Lege das Konto an](https://vercel.com/signup), und zwar mit dem Tarif „Hobby“, der für persönliche Blogs kostenlos ist, und wähle „Continue with GitHub“. GitLab und Bitbucket stehen dort auch, die Verwaltung des Blogs arbeitet aber nur mit GitHub.

### Dein Blog

Drück den Knopf erst, wenn du beide Konten hast. Das Blog entsteht in den Konten, mit denen du in diesem Moment angemeldet bist.

:create-blog{label="Blog anlegen"}

- Ersetze `my-blog` durch einen eigenen Namen. Er wird Teil der Adresse.
- Lass das Repository privat.
- Warte, bis das Blog fertig ist. Das dauert ein paar Minuten, und gelbe Warnungen kannst du übergehen.

::

Fragt Vercel, welches Repository du importieren willst, hat es beim Anlegen deines Kontos den Knopf aus den Augen verloren. Komm hierher zurück und drück ihn noch einmal.

## Danach: schreiben

Öffne die Adresse deines Blogs mit `/admin/` am Ende. Das ist die Verwaltung. Beim ersten Mal führt sie dich durch das Anlegen ihres Zugangs zu GitHub, danach meldest du dich nur noch an.

![Der erste Bildschirm der Verwaltung, mit dem die Einrichtung beginnt](/uploads/2026/12/setup-de.avif)

Jetzt kannst du ein Aussehen wählen, dem Blog seinen Namen geben und deinen ersten Beitrag schreiben. Das alles kannst du vorher [ausprobieren](https://nuxt-gitpress.vercel.app/admin/), ganz ohne Konto. Gespeichert wird dort nichts.

## Gut zu wissen

- **Die Adresse:** Ist der gewählte Name schon vergeben, hängt Vercel ein Wort an. Ändern kannst du die Adresse im Projekt bei Vercel unter „Settings“ → „Domains“, am besten bevor du die Verwaltung zum ersten Mal öffnest.
- **Privat:** Das Repository muss privat bleiben, denn es enthält deine Entwürfe und den Schlüssel deines Zugangs. Das Blog selbst ist trotzdem für alle sichtbar.
- **Updates:** Neue Versionen der Software holt sich dein Blog von selbst.
- **Sicherung:** Alle Texte und Bilder kannst du in den Einstellungen der Verwaltung herunterladen.

Die [ausführliche Anleitung](https://github.com/gklauda2/nuxt-gitpress/blob/main/docs/setup.de.md) beschreibt auch, wie du eine eigene Domain nutzt, ein WordPress-Blog übernimmst und mit mehreren Personen schreibst.

## Für Entwickler

`npx nuxt-gitpress new my-blog` legt ein Blog auf dem eigenen Rechner an, `npm run dev` startet es. Die öffentliche Seite besteht aus statischen Dateien und läuft bei jedem Anbieter; die Verwaltung braucht einen mit Node.js. Näheres steht in der [README](https://github.com/gklauda2/nuxt-gitpress#readme).

## Ehrlich gesagt

Die Software ist noch jung und im Beta-Stadium. Manches kann sich ändern, und ab und zu wird etwas nicht klappen. Unsere eigenen Blogs laufen damit.
