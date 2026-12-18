# Espanhol para Mulheres

Site gratuito que leva alunas de fora do Preply até o seu perfil:

- **Página inicial** (`/`): sua apresentação, o link para a bio.
- **Teste de nível** (`/quiz/`): resultado compartilhável no WhatsApp, no Telegram e como imagem para o status.
- **Desafio 7 dias** (`/desafio/`): uma micro-lição por dia, com certificado compartilhável.
- **Kit de divulgação** (`/kit/`): mensagens prontas para copiar. Esta página é só para você.

## 1. Personalize
Edite **`config.js`**: nome, link do Preply, link do site, origem, diferencial (em português e em inglês) e depoimentos.
O site detecta o idioma do visitante (português ou inglês) e tem um botão para trocar. Para forçar um idioma, use `?lang=pt` ou `?lang=en` no link.
Coloque sua foto em `assets/foto.jpg`.

## 2. Publique (GitHub Pages)
No repositório: **Settings → Pages → Source: Deploy from a branch → `main` / root → Save**.
Em 1 ou 2 minutos o site fica em `https://SEU-USUARIO.github.io/espanhol-para-mulheres/`.
Copie esse endereço para `siteUrl` no `config.js`.

## 3. Divulgue
Abra `/kit/` no celular, copie as mensagens e poste nos grupos, respeitando as regras de cada um.
Todos os links para o Preply levam `utm_source`, para você saber o que está funcionando.

## Landing page para anúncios
- Endereço: `/aula/`. Use sempre esta página como destino dos anúncios.
- Para o título da página combinar com o anúncio, acrescente `?objetivo=viagem`, `?objetivo=carreira` ou `?objetivo=mudanca` ao endereço. Para forçar o inglês, use `&lang=en`.
- As URLs prontas, com UTM, e os textos dos anúncios estão no `/kit/`.

## Medição dos anúncios
No `config.js`, preencha:
- `metaPixelId`: o ID do Pixel no Gerenciador de Eventos da Meta;
- `googleTagId`: o ID da tag do Google (GA4 `G-...` ou Google Ads `AW-...`);
- `googleAdsConversao`: o rótulo de conversão do Google Ads (`AW-.../...`).

As ferramentas só carregam depois que o visitante aceita os cookies (LGPD/GDPR). Cada clique em "Agendar aula" conta como conversão (Lead).
A política de privacidade fica em `/privacidade/`. Meta e Google pedem esse link ao criar a campanha.

## Hospedagem na Vercel (grátis)
1. Acesse vercel.com e entre com a conta do GitHub.
2. Clique em **Add New… → Project**, importe `espanhol-para-mulheres` e escolha **Framework: Other**.
3. Dê um nome ao projeto (ex.: `veronica-espanhol`) e clique em **Deploy**.
4. Atualize `siteUrl` no `config.js` com o novo endereço.

Cada alteração enviada para a `main` publica sozinha na Vercel. Para usar um domínio próprio depois: **Settings → Domains** do projeto.
