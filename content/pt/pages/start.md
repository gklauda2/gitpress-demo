---
title: "Primeiros passos"
description: "Do zero a um blog próprio, em quatro passos."
---

Um blog próprio faz-se em quatro passos. É preciso ter o Node.js e, para publicar, uma conta no GitHub.

1. **Criar a pasta.** `npx nuxt-gitpress new my-blog` cria um blog com conteúdo de exemplo.
2. **Instalar e iniciar.** `npm install` e depois `npm run dev`: a administração abre-se no seu próprio computador.
3. **Escrever.** Altere as opções, escolha um tema, escreva um primeiro artigo.
4. **Publicar.** Coloque a pasta num repositório e deixe que um serviço de alojamento construa o blog. `npm run build` gera o site público como páginas estáticas.

O pacote inclui um guia que acompanha cada passo, desde a conta até ao site em funcionamento, em dez línguas.

## Alojamento na Vercel

Os blogs que nós próprios mantemos estão alojados na Vercel, e o plano gratuito, destinado a sites pessoais e não comerciais, é suficiente para eles. Aí, um blog corresponde a dois projetos, ambos alimentados pelo mesmo repositório: o site público, que consiste apenas em ficheiros estáticos, e a administração, que precisa de um pequeno servidor para o início de sessão e para escrever no GitHub. Cada commit dá início a uma nova compilação e, poucos minutos depois, a alteração está online. `gitpress deploy` configura os dois projetos através da CLI da Vercel.

Nada prende o site público à Vercel: serve qualquer alojamento capaz de disponibilizar uma pasta de ficheiros. A administração precisa de um alojamento que execute Node.js.

## Para sermos francos

O software ainda está em versão beta. Configurar o alojamento, o início de sessão e os dois sites exige, de momento, bastantes passos, e ainda pode haver alterações. Estamos a trabalhar numa aplicação de instalação que tratará desses passos por si; a não ser que goste de experimentar, o melhor é esperar por ela.
