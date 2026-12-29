---
title: "Kom igång"
description: "En egen blogg i tre steg, utan att installera något."
---

För en egen blogg behöver du två gratiskonton och en knapptryckning. Det finns inget att installera, och du behöver inte kunna programmera.

## I tre steg

::steps

### Ett konto hos GitHub

Hos GitHub sparas dina texter och bilder. Har du inget konto än, [skapa ett](https://github.com/signup) och bekräfta din e-postadress.

### Ett konto hos Vercel

Vercel lägger ut din blogg på nätet. [Skapa kontot](https://vercel.com/signup) med nivån ”Hobby”, som är gratis för personliga bloggar, och välj ”Continue with GitHub”. Där finns även GitLab och Bitbucket, men bloggens administration fungerar bara med GitHub.

### Din blogg

Tryck på knappen först när du har båda kontona. Bloggen skapas i de konton du är inloggad på just då.

:create-blog{label="Skapa blogg"}

- Byt ut `my-blog` mot ett eget namn. Det blir en del av adressen.
- Låt repot vara privat.
- Vänta tills bloggen är klar. Det tar några minuter, och gula varningar gör ingenting.

::

Om Vercel frågar vilket repo du vill importera har det tappat bort knappen medan ditt konto skapades. Kom tillbaka hit och tryck på den en gång till.

## Sedan: skriva

Öppna din bloggs adress med `/admin/` på slutet. Det är administrationen. Första gången guidar den dig när dess åtkomst till GitHub ska skapas; därefter behöver du bara logga in.

![Administrationens första skärm, där konfigurationen börjar](/uploads/2026/12/setup-sv.avif)

Nu kan du välja utseende, ge bloggen ett namn och skriva ditt första inlägg. Du kan [prova allt detta](https://nuxt-gitpress.vercel.app/admin/) i förväg, utan konto. Ingenting sparas där.

## Bra att veta

- **Adressen:** om namnet du har valt är upptaget lägger Vercel till ett ord. Du kan ändra adressen i projektet hos Vercel under ”Settings” → ”Domains”, helst innan du öppnar administrationen för första gången.
- **Privat:** repot måste förbli privat, för det innehåller dina utkast och nyckeln till din åtkomst. Själva bloggen syns ändå för alla.
- **Uppdateringar:** din blogg hämtar nya versioner av programvaran av sig själv.
- **Säkerhetskopia:** du kan ladda ner alla texter och bilder i administrationen under ”Verktyg”.

Den [utförliga guiden](https://github.com/gklauda2/nuxt-gitpress/blob/main/docs/setup.sv.md) tar också upp hur du använder en egen domän, flyttar över en WordPress-blogg och skriver tillsammans med andra.

## För utvecklare

`npx nuxt-gitpress new my-blog` skapar en blogg på din egen dator, och `npm run dev` startar den. Den publika webbplatsen består av statiska filer och fungerar hos vilken värdtjänst som helst; administrationen behöver en med Node.js. Mer finns att läsa i [readme](https://github.com/gklauda2/nuxt-gitpress#readme).

## Ärligt talat

Programvaran är fortfarande ung och i betastadiet. Saker kan ändras, och ibland kommer något inte att fungera. Våra egna bloggar körs med den.
