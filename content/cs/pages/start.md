---
title: "Začínáme"
description: "Od nuly k vlastnímu blogu ve čtyřech krocích."
---

K vlastnímu blogu vedou čtyři kroky. Potřebujete Node.js a pro zveřejnění účet na GitHubu.

1. **Vytvořte složku.** `npx nuxt-gitpress new my-blog` vytvoří blog s ukázkovým obsahem.
2. **Nainstalujte a spusťte.** `npm install`, potom `npm run dev`: na vašem počítači se otevře administrace.
3. **Pište.** Upravte nastavení, vyberte motiv a napište první příspěvek.
4. **Zveřejněte.** Uložte složku do repozitáře a nechte ji sestavit u poskytovatele hostingu. `npm run build` vytvoří veřejný web v podobě statických stránek.

Součástí balíčku je průvodce, který vás provede každým krokem od založení účtu až po běžící web, a to v deseti jazycích.

## Hosting na Vercelu

Blogy, které sami provozujeme, běží na Vercelu a stačí jim jeho bezplatný tarif určený pro soukromé, nekomerční weby. Jeden blog tam tvoří dva projekty napojené na stejný repozitář: veřejný web, což jsou jen statické soubory, a administrace, která potřebuje malý server pro přihlašování a pro zápis na GitHub. Každý commit spustí nové sestavení a za pár minut je změna online. `gitpress deploy` nastaví oba projekty pomocí Vercel CLI.

Veřejný web není na Vercel nijak vázaný: poslouží jakýkoli hosting, který umí doručovat složku se soubory. Administrace potřebuje hosting, na kterém běží Node.js.

## Upřímně řečeno

Software je stále v betaverzi. Nastavení hostingu, přihlašování a obou webů v tuto chvíli vyžaduje poměrně dost kroků a leccos se ještě může změnit. Pracujeme na instalační aplikaci, která tyto kroky udělá za vás; pokud vás nebaví hrát si s technikou, bude nejlepší na ni počkat.
