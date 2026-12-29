---
title: "Primii pași"
description: "Blogul tău în trei pași, fără nimic de instalat."
---

Pentru un blog al tău ai nevoie de două conturi gratuite și de un clic pe un buton. Nu ai nimic de instalat și nu trebuie să știi să programezi.

## În trei pași

::steps

### Un cont GitHub

Pe GitHub se păstrează textele și imaginile tale. Dacă nu ai încă un cont, [creează unul](https://github.com/signup) și confirmă adresa de e-mail.

### Un cont Vercel

Vercel îți pune blogul online. [Creează contul](https://vercel.com/signup) cu planul „Hobby”, care este gratuit pentru bloguri personale, și alege „Continue with GitHub”. Vei vedea acolo și GitLab și Bitbucket, dar administrarea blogului funcționează doar cu GitHub.

### Blogul tău

Apasă butonul abia după ce ai ambele conturi. Blogul este creat în conturile în care ești autentificat în acel moment.

:create-blog{label="Creează un blog"}

- Înlocuiește `my-blog` cu un nume ales de tine. El devine parte din adresă.
- Lasă repository-ul privat.
- Așteaptă până când blogul este gata. Durează câteva minute, iar avertismentele galbene le poți ignora.

::

Dacă Vercel te întreabă ce repository vrei să imporți, înseamnă că a pierdut urma butonului cât timp ți-ai creat contul. Întoarce-te aici și apasă-l încă o dată.

## Apoi: scrisul

Deschide adresa blogului tău cu `/admin/` la final. Aceasta este administrarea. Prima dată te conduce prin crearea accesului ei la GitHub; după aceea doar te autentifici.

![Primul ecran al administrării, cu care începe configurarea](/uploads/2026/12/setup-ro.avif)

Acum poți alege un aspect, poți da blogului un nume și poți scrie primul articol. Poți [încerca toate acestea](https://nuxt-gitpress.vercel.app/admin/) înainte, fără cont. Acolo nu se salvează nimic.

## Bine de știut

- **Adresa:** dacă numele ales este deja ocupat, Vercel îi adaugă un cuvânt. Poți schimba adresa în proiectul de pe Vercel, la „Settings” → „Domains”, cel mai bine înainte de a deschide administrarea prima dată.
- **Privat:** repository-ul trebuie să rămână privat, pentru că păstrează ciornele tale și cheia accesului tău. Blogul în sine este totuși vizibil pentru toată lumea.
- **Actualizări:** blogul tău preia singur versiunile noi ale software-ului.
- **Copie de siguranță:** poți descărca toate textele și imaginile din administrare, la „Unelte”.

[Ghidul detaliat](https://github.com/gklauda2/nuxt-gitpress/blob/main/docs/setup.ro.md) descrie și cum folosești un domeniu propriu, cum preiei un blog WordPress și cum scrii în echipă.

## Pentru dezvoltatori

`npx nuxt-gitpress new my-blog` creează un blog pe calculatorul tău, iar `npm run dev` îl pornește. Site-ul public este format din fișiere statice și rulează la orice serviciu de găzduire; administrarea are nevoie de unul cu Node.js. Detaliile sunt în [README](https://github.com/gklauda2/nuxt-gitpress#readme).

## Sincer vorbind

Software-ul este încă tânăr și în versiune beta. Unele lucruri se pot schimba și din când în când ceva nu va merge. Propriile noastre bloguri rulează pe el.
