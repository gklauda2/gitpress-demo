---
title: "Primeiros passos"
description: "Um blogue só teu em três passos, sem instalar nada."
---

Para teres o teu próprio blogue, precisas de duas contas gratuitas e de carregar num botão. Não há nada para instalar, nem precisas de saber programar.

## Em três passos

::steps

### Uma conta no GitHub

É no GitHub que ficam os teus textos e imagens. Se ainda não tens conta, [cria uma](https://github.com/signup) e confirma o teu endereço de e-mail.

### Uma conta na Vercel

A Vercel põe o teu blogue na internet. [Cria a conta](https://vercel.com/signup) com o plano «Hobby», que é gratuito para blogues pessoais, e escolhe «Continue with GitHub». Lá também aparecem o GitLab e o Bitbucket, mas a administração do blogue só funciona com o GitHub.

### O teu blogue

Carrega no botão só quando tiveres as duas contas. O blogue é criado nas contas em que tiveres a sessão iniciada nesse momento.

:create-blog{label="Criar um blogue"}

- Substitui `my-blog` por um nome teu. Passa a fazer parte do endereço.
- Deixa o repositório privado.
- Espera até o blogue estar pronto. Demora alguns minutos, e podes ignorar os avisos amarelos.

::

Se a Vercel perguntar que repositório queres importar, é porque perdeu o botão de vista enquanto a tua conta era criada. Volta aqui e carrega nele mais uma vez.

## Depois: escrever

Abre o endereço do teu blogue com `/admin/` no fim. É a administração. Da primeira vez, guia-te na criação do acesso dela ao GitHub; depois, basta iniciares sessão.

![O primeiro ecrã da administração, com o qual começa a configuração](/uploads/2026/12/setup-pt.avif)

Agora podes escolher um aspeto, dar um nome ao blogue e escrever o teu primeiro artigo. Podes [experimentar tudo isto](https://nuxt-gitpress.vercel.app/admin/) antes, sem conta. Lá nada fica guardado.

## Convém saber

- **O endereço:** se o nome escolhido já estiver ocupado, a Vercel acrescenta-lhe uma palavra. Podes mudar o endereço no projeto da Vercel, em «Settings» → «Domains», de preferência antes de abrires a administração pela primeira vez.
- **Privado:** o repositório tem de continuar privado, porque guarda os teus rascunhos e a chave do teu acesso. O blogue em si é visível para toda a gente na mesma.
- **Atualizações:** o teu blogue vai buscar sozinho as novas versões do software.
- **Cópia de segurança:** podes descarregar todos os textos e imagens na administração, em «Ferramentas».

O [guia detalhado](https://github.com/gklauda2/nuxt-gitpress/blob/main/docs/setup.pt.md) explica também como usar um domínio teu, trazer um blogue WordPress e escrever com várias pessoas.

## Para programadores

`npx nuxt-gitpress new my-blog` cria um blogue no teu próprio computador, e `npm run dev` inicia-o. O site público é feito de ficheiros estáticos e funciona em qualquer alojamento; a administração precisa de um com Node.js. Os pormenores estão no [readme](https://github.com/gklauda2/nuxt-gitpress#readme).

## Para sermos francos

O software ainda é jovem e está em versão beta. Pode haver alterações, e de vez em quando alguma coisa não vai funcionar. Nós usamo-lo nos nossos próprios blogues.
