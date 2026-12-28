---
title: "Kom igång"
description: "Från ingenting till en egen blogg, i fyra steg."
---

En egen blogg kräver fyra steg. Du behöver Node.js och, för att publicera, ett GitHub-konto.

## De fyra stegen

::steps

### Skapa mappen

`npx nuxt-gitpress new my-blog` skapar en blogg med exempelinnehåll.

### Installera och starta

`npm install`, sedan `npm run dev`: administrationen öppnas på din egen dator.

### Skriv

Ändra inställningarna, välj ett tema, skriv ett första inlägg.

### Publicera

Lägg mappen i ett repo och låt en värdtjänst bygga den. `npm run build` genererar den publika webbplatsen som statiska sidor.

::

Paketet innehåller en guide på tio språk som leder dig genom varje steg, från kontot till den färdiga webbplatsen.

Du kan [prova administrationen](https://nuxt-gitpress.vercel.app/admin/) direkt här, utan konto. Den sparar ingenting.

## Hosting hos Vercel

Bloggarna vi själva driver ligger hos Vercel, och för dem räcker gratisplanen, som är avsedd för privata, icke-kommersiella webbplatser. En blogg är där ett enda projekt som hämtar sitt innehåll från sitt repo. Det innehåller den publika webbplatsen, som bara är statiska filer, och under `/admin/` administrationen, som behöver en liten server för inloggningen och för att skriva till GitHub. Varje commit startar ett nytt bygge, och några minuter senare är ändringen publicerad. `gitpress deploy` sätter upp projektet via Vercels CLI.

Den publika webbplatsen är inte bunden till Vercel: det räcker med en värdtjänst som kan leverera en mapp med filer. Administrationen behöver en värdtjänst som kör Node.js.

## Ärligt talat

Programvaran är fortfarande en betaversion. Just nu krävs det en hel del steg för att sätta upp värdtjänsten och inloggningen, och saker kan fortfarande komma att ändras. Vi arbetar på en installationsapp som ska göra de stegen åt dig; om du inte gillar att mecka är det bäst att vänta på den.
