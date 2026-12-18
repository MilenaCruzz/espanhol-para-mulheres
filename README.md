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
