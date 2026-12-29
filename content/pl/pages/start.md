---
title: "Pierwsze kroki"
description: "Własny blog w trzech krokach, bez instalowania czegokolwiek."
---

Do własnego bloga wystarczą dwa darmowe konta i jedno naciśnięcie przycisku. Niczego nie trzeba instalować i nie musisz umieć programować.

## W trzech krokach

::steps

### Konto na GitHubie

Na GitHubie będą przechowywane twoje teksty i obrazy. Jeśli nie masz jeszcze konta, [załóż je](https://github.com/signup) i potwierdź swój adres e-mail.

### Konto na Vercelu

Vercel udostępnia twój blog w internecie. [Załóż konto](https://vercel.com/signup) z planem „Hobby”, który dla blogów osobistych jest bezpłatny, i wybierz „Continue with GitHub”. Zobaczysz tam też GitLab i Bitbucket, ale panel administracyjny bloga działa tylko z GitHubem.

### Twój blog

Naciśnij przycisk dopiero wtedy, gdy będziesz mieć oba konta. Blog powstanie na tych kontach, które są w tym momencie zalogowane w przeglądarce.

:create-blog{label="Utwórz blog"}

- Zamiast `my-blog` wpisz własną nazwę. Stanie się częścią adresu.
- Zostaw repozytorium prywatne.
- Poczekaj, aż blog będzie gotowy. To potrwa kilka minut, a żółte ostrzeżenia nie mają znaczenia.

::

Jeśli Vercel pyta, które repozytorium chcesz zaimportować, to przy zakładaniu konta zgubił przycisk. Wróć tutaj i naciśnij go jeszcze raz.

## Potem: pisanie

Otwórz adres swojego bloga z `/admin/` na końcu. To panel administracyjny. Za pierwszym razem przeprowadzi cię przez utworzenie dostępu do GitHuba, potem już tylko się logujesz.

![Pierwszy ekran panelu administracyjnego, od którego zaczyna się konfiguracja](/uploads/2026/12/setup-pl.avif)

Teraz możesz wybrać wygląd, nadać blogowi nazwę i napisać pierwszy wpis. Wszystko to możesz wcześniej [wypróbować](https://nuxt-gitpress.vercel.app/admin/), bez konta. Nic się tam nie zapisuje.

## Warto wiedzieć

- **Adres:** jeśli wybrana nazwa jest zajęta, Vercel dodaje do niej słowo. Adres możesz zmienić w projekcie na Vercelu w „Settings” → „Domains”, najlepiej zanim pierwszy raz otworzysz panel administracyjny.
- **Prywatność:** repozytorium musi pozostać prywatne, bo zawiera twoje szkice i klucz twojego dostępu. Sam blog i tak jest widoczny dla wszystkich.
- **Aktualizacje:** nowe wersje oprogramowania blog pobiera sam.
- **Kopia zapasowa:** wszystkie teksty i obrazy możesz pobrać w panelu administracyjnym, w sekcji „Narzędzia”.

[Szczegółowy przewodnik](https://github.com/gklauda2/nuxt-gitpress/blob/main/docs/setup.pl.md) opisuje też, jak używać własnej domeny, przenieść blog z WordPressa i pisać w kilka osób.

## Dla programistów

`npx nuxt-gitpress new my-blog` tworzy blog na twoim komputerze, a `npm run dev` go uruchamia. Publiczna witryna składa się ze statycznych plików i działa na każdym hostingu; panel administracyjny wymaga hostingu z Node.js. Szczegóły znajdziesz w pliku [readme](https://github.com/gklauda2/nuxt-gitpress#readme).

## Szczerze mówiąc

Oprogramowanie jest jeszcze młode i w fazie beta. Niektóre rzeczy mogą się zmienić, a od czasu do czasu coś nie zadziała. Nasze własne blogi na nim działają.
