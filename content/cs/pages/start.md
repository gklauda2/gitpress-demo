---
title: "Začínáme"
description: "Vlastní blog ve třech krocích, bez jakékoli instalace."
---

K vlastnímu blogu stačí dva bezplatné účty a jedno stisknutí tlačítka. Nic se neinstaluje a programovat umět nemusíš.

## Ve třech krocích

::steps

### Účet na GitHubu

Na GitHubu budou uložené tvoje texty a obrázky. Pokud ještě účet nemáš, [vytvoř si ho](https://github.com/signup) a potvrď svou e-mailovou adresu.

### Účet na Vercelu

Vercel dá tvůj blog na internet. [Vytvoř si účet](https://vercel.com/signup) s tarifem „Hobby“, který je pro osobní blogy zdarma, a zvol „Continue with GitHub“. Uvidíš tam i GitLab a Bitbucket, ale administrace blogu funguje jen s GitHubem.

### Tvůj blog

Tlačítko stiskni teprve, až budeš mít oba účty. Blog vznikne v účtech, ke kterým je v tu chvíli přihlášený tvůj prohlížeč.

:create-blog{label="Vytvořit blog"}

- Místo `my-blog` zadej vlastní název. Stane se součástí adresy.
- Repozitář nech soukromý.
- Počkej, až bude blog hotový. Trvá to pár minut a žlutá varování nic neznamenají.

::

Když se Vercel ptá, který repozitář chceš importovat, znamená to, že při zakládání účtu na tlačítko zapomněl. Vrať se sem a stiskni ho ještě jednou.

## Potom: psaní

Otevři adresu svého blogu s `/admin/` na konci. To je administrace. Poprvé tě provede vytvořením svého přístupu ke GitHubu, potom se už jen přihlašuješ.

![První obrazovka administrace, kterou začíná nastavení](/uploads/2026/12/setup-cs.avif)

Teď si můžeš vybrat vzhled, dát blogu název a napsat první příspěvek. To všechno si můžeš předem [vyzkoušet](https://nuxt-gitpress.vercel.app/admin/), bez účtu. Nic se tam neukládá.

## Dobré vědět

- **Adresa:** je-li zvolený název obsazený, Vercel k němu přidá slovo. Adresu můžeš změnit v projektu na Vercelu v „Settings“ → „Domains“, nejlépe dřív, než poprvé otevřeš administraci.
- **Soukromí:** repozitář musí zůstat soukromý, protože jsou v něm tvoje koncepty a klíč tvého přístupu. Samotný blog je přesto viditelný pro všechny.
- **Aktualizace:** nové verze softwaru si blog stahuje sám.
- **Záloha:** všechny texty a obrázky si můžeš stáhnout v administraci pod položkou „Nástroje“.

[Podrobný průvodce](https://github.com/gklauda2/nuxt-gitpress/blob/main/docs/setup.cs.md) popisuje také, jak používat vlastní doménu, převést blog z WordPressu a psát ve více lidech.

## Pro vývojáře

`npx nuxt-gitpress new my-blog` vytvoří blog na tvém počítači a `npm run dev` ho spustí. Veřejný web tvoří statické soubory a poběží na jakémkoli hostingu; administrace potřebuje hosting s Node.js. Podrobnosti najdeš v [readme](https://github.com/gklauda2/nuxt-gitpress#readme).

## Upřímně řečeno

Software je ještě mladý a v betaverzi. Ledacos se může změnit a občas něco nebude fungovat. Naše vlastní blogy na něm běží.
