---
title: "Erste Schritte"
description: "Von nichts zum eigenen Blog, in vier Schritten."
---

Ein eigenes Blog braucht vier Schritte. Nötig sind Node.js und, zum Veröffentlichen, ein GitHub-Konto.

## Die vier Schritte

::steps

### Den Ordner anlegen

`npx nuxt-gitpress new my-blog` schreibt ein Blog mit Beispielinhalten.

### Installieren und starten

`npm install`, dann `npm run dev`: Die Verwaltung öffnet sich auf dem eigenen Rechner.

### Schreiben

Einstellungen ändern, ein Theme wählen, einen ersten Beitrag schreiben.

### Veröffentlichen

Den Ordner in ein Repository legen und von einem Hoster bauen lassen. `npm run build` schreibt die öffentliche Seite als statische Seiten.

::

Dem Paket liegt eine Anleitung bei, die durch jeden Schritt führt, vom Konto bis zur laufenden Seite, in zehn Sprachen.

Die Verwaltung lässt sich [hier gleich ausprobieren](https://nuxt-gitpress.vercel.app/admin/), ohne Konto. Gespeichert wird dabei nichts.

## Hosting bei Vercel

Die Blogs, die wir selbst betreiben, liegen bei Vercel, und der kostenlose Tarif, gedacht für private, nicht kommerzielle Seiten, reicht dafür aus. Ein Blog ist dort ein einziges Projekt, das aus seinem Repository gespeist wird. Es enthält die öffentliche Seite, die nur aus statischen Dateien besteht, und unter `/admin/` die Verwaltung, die einen kleinen Server für die Anmeldung und für das Schreiben nach GitHub braucht. Jeder Commit stößt einen neuen Bau an, und ein paar Minuten später ist die Änderung online. `gitpress deploy` richtet das Projekt über die Vercel-CLI ein.

An Vercel gebunden ist die öffentliche Seite nicht: Jeder Anbieter, der einen Ordner mit Dateien ausliefert, genügt. Die Verwaltung braucht einen Anbieter, bei dem Node.js läuft.

## Ehrlich gesagt

Die Software ist noch im Beta-Stadium. Hosting und Anmeldung einzurichten ist im Moment recht aufwändig, und manches kann sich noch ändern. Wir arbeiten an einer Setup-App, die diese Schritte übernimmt; wer nicht gern bastelt, wartet am besten, bis sie fertig ist.
