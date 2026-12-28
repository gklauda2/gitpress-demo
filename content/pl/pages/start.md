---
title: "Pierwsze kroki"
description: "Od zera do własnego bloga w czterech krokach."
---

Założenie własnego bloga wymaga czterech kroków. Potrzebny jest Node.js, a do publikacji także konto GitHub.

## Cztery kroki

::steps

### Utworzenie folderu

`npx nuxt-gitpress new my-blog` tworzy blog z przykładową treścią.

### Instalacja i uruchomienie

`npm install`, a następnie `npm run dev`: panel administracyjny otwiera się na własnym komputerze.

### Pisanie

Można zmienić ustawienia, wybrać motyw i napisać pierwszy wpis.

### Publikacja

Folder trafia do repozytorium, a usługa hostingowa buduje z niego witrynę. `npm run build` zapisuje publiczną witrynę w postaci statycznych stron.

::

Do pakietu dołączony jest przewodnik w dziesięciu językach, który prowadzi przez każdy krok, od założenia konta po działającą witrynę.

[Panel administracyjny można wypróbować](https://nuxt-gitpress.vercel.app/admin/) od razu tutaj, bez konta. Niczego przy tym nie zapisuje.

## Hosting na platformie Vercel

Blogi, które prowadzimy sami, są hostowane na platformie Vercel i wystarcza im jej bezpłatny plan, przeznaczony dla prywatnych, niekomercyjnych witryn. Blog to tam jeden projekt, zasilany z jego repozytorium. Zawiera publiczną witrynę, czyli wyłącznie statyczne pliki, oraz pod adresem `/admin/` panel administracyjny, który potrzebuje małego serwera do logowania i do zapisywania w GitHubie. Każdy commit uruchamia ponowne budowanie, a kilka minut później zmiana jest już w sieci. `gitpress deploy` konfiguruje projekt za pomocą Vercel CLI.

Publicznej witryny nic nie wiąże z platformą Vercel: wystarczy dowolny hosting, który udostępnia folder z plikami. Panel administracyjny wymaga hostingu z obsługą Node.js.

## Gwoli szczerości

Oprogramowanie jest nadal w fazie beta. Skonfigurowanie hostingu i logowania wymaga na razie wielu kroków, a to i owo może się jeszcze zmienić. Pracujemy nad aplikacją instalacyjną, która wykona te kroki za użytkownika; kto nie lubi majsterkować, powinien raczej na nią poczekać.
