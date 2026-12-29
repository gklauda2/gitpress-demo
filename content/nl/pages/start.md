---
title: "Aan de slag"
description: "In drie stappen een eigen blog, zonder iets te installeren."
---

Voor een eigen blog heb je twee gratis accounts en een druk op de knop nodig. Je hoeft niets te installeren en je hoeft ook niet te kunnen programmeren.

## In drie stappen

::steps

### Een account bij GitHub

Bij GitHub worden je teksten en afbeeldingen bewaard. Heb je nog geen account, [maak er dan een aan](https://github.com/signup) en bevestig je e-mailadres.

### Een account bij Vercel

Vercel zet je blog online. [Maak het account aan](https://vercel.com/signup) met het abonnement “Hobby”, dat gratis is voor persoonlijke blogs, en kies “Continue with GitHub”. Je ziet daar ook GitLab en Bitbucket, maar de beheeromgeving van het blog werkt alleen met GitHub.

### Je blog

Druk pas op de knop als je allebei de accounts hebt. Het blog wordt aangemaakt in de accounts waarbij je op dat moment bent aangemeld.

:create-blog{label="Blog aanmaken"}

- Vervang `my-blog` door een eigen naam. Die wordt deel van het adres.
- Laat de repository privé.
- Wacht tot het blog klaar is. Dat duurt een paar minuten, en gele waarschuwingen maken niet uit.

::

Vraagt Vercel welke repository je wilt importeren, dan is het de knop uit het oog verloren terwijl je account werd aangemaakt. Kom hier terug en druk er nog een keer op.

## Daarna: schrijven

Open het adres van je blog met `/admin/` erachter. Dat is de beheeromgeving. De eerste keer leidt ze je door het aanmaken van haar toegang tot GitHub; daarna hoef je je alleen nog aan te melden.

![Het eerste scherm van de beheeromgeving, waarmee het instellen begint](/uploads/2026/12/setup-nl.avif)

Nu kun je een uiterlijk kiezen, het blog een naam geven en je eerste bericht schrijven. Je kunt dit allemaal vooraf [uitproberen](https://nuxt-gitpress.vercel.app/admin/), zonder account. Daar wordt niets opgeslagen.

## Goed om te weten

- **Het adres:** is de gekozen naam al bezet, dan plakt Vercel er een woord aan. Je kunt het adres in het project bij Vercel wijzigen onder “Settings” → “Domains”, het liefst voordat je de beheeromgeving voor het eerst opent.
- **Privé:** de repository moet privé blijven, want er staan je concepten in en de sleutel van je toegang. Het blog zelf is wel gewoon voor iedereen zichtbaar.
- **Updates:** nieuwe versies van de software haalt je blog vanzelf op.
- **Back-up:** alle teksten en afbeeldingen kun je downloaden in de beheeromgeving onder ‘Gereedschap’.

In de [uitgebreide handleiding](https://github.com/gklauda2/nuxt-gitpress/blob/main/docs/setup.nl.md) lees je ook hoe je een eigen domein gebruikt, een WordPress-blog overneemt en met meerdere mensen schrijft.

## Voor ontwikkelaars

`npx nuxt-gitpress new my-blog` maakt een blog aan op je eigen computer, en `npm run dev` start het. De openbare site bestaat uit statische bestanden en draait bij elke hostingdienst; de beheeromgeving heeft er een met Node.js nodig. De details staan in de [readme](https://github.com/gklauda2/nuxt-gitpress#readme).

## Eerlijk gezegd

De software is nog jong en in de bètafase. Er kan van alles veranderen, en af en toe zal iets niet werken. Onze eigen blogs draaien ermee.
