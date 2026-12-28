---
title: "Aan de slag"
description: "Van niets naar een eigen blog, in vier stappen."
---

Een eigen blog opzetten gaat in vier stappen. Je hebt Node.js nodig en, om te publiceren, een GitHub-account.

## De vier stappen

::steps

### Maak de map aan

`npx nuxt-gitpress new my-blog` maakt een blog met voorbeeldinhoud aan.

### Installeer en start

`npm install`, daarna `npm run dev`: het beheer wordt geopend op je eigen computer.

### Schrijf

Pas de instellingen aan, kies een thema, schrijf een eerste bericht.

### Publiceer

Zet de map in een repository en laat een hostingdienst het blog bouwen. `npm run build` schrijft de openbare site weg als statische pagina’s.

::

Bij het pakket zit een gids die je door elke stap leidt, van het account tot de draaiende site, in tien talen.

Je kunt [het beheer hier meteen uitproberen](https://nuxt-gitpress.vercel.app/admin/), zonder account. Er wordt niets opgeslagen.

## Hosting bij Vercel

De blogs die we zelf beheren, worden gehost bij Vercel, en het gratis abonnement, bedoeld voor privésites zonder commercieel doel, is daarvoor genoeg. Een blog is daar één project, dat uit zijn repository wordt gevoed. Het bevat de openbare site, die uit niets dan statische bestanden bestaat, en onder `/admin/` het beheer, dat een kleine server nodig heeft voor het inloggen en om naar GitHub te schrijven. Elke commit start een nieuwe build, en een paar minuten later staat de wijziging online. `gitpress deploy` richt het project in via de Vercel CLI.

Niets bindt de openbare site aan Vercel: elke hostingdienst die een map met bestanden kan uitleveren, voldoet. Het beheer heeft een hostingdienst nodig die Node.js draait.

## Eerlijk gezegd

De software is nog in de bètafase. De hosting en het inloggen instellen kost op dit moment heel wat stappen, en er kan nog van alles veranderen. We werken aan een installatie-app die deze stappen voor je gaat uitvoeren; tenzij je graag knutselt, kun je daar het beste op wachten.
