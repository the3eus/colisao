# Clínica Veterinária Baby Dog — Website

Website profissional em Next.js para a Clínica Veterinária Baby Dog, com páginas institucionais, serviços, blog em Markdown, formulário de contato via SMTP e testes básicos.

## Tecnologias

- Next.js + React
- CSS global responsivo
- Blog com arquivos Markdown em `content/blog`
- API Route para contato com Nodemailer
- Jest + React Testing Library

## Instalação local

```bash
npm install
cp .env.example .env.local
npm run dev
```

Acesse `http://localhost:3000`.

## Variáveis de ambiente

Configure o envio de e-mail no `.env.local`:

```bash
SMTP_HOST=smtp.example.com
SMTP_PORT=587
SMTP_SECURE=false
SMTP_USER=usuario@example.com
SMTP_PASS=senha-segura
CONTACT_TO=contato@clinicaveterinariababydog.com.br
CONTACT_FROM="Site Baby Dog <no-reply@clinicaveterinariababydog.com.br>"
NEXT_PUBLIC_SITE_URL=https://clinicaveterinariababydog.com.br
```

Sem essas variáveis, o formulário valida os dados, mas a API retorna erro informando que o e-mail não está configurado.

## Scripts

```bash
npm run dev      # ambiente de desenvolvimento
npm run build    # build de produção
npm start        # executa build localmente
npm test         # testes unitários
npm run lint     # lint do Next.js
```

## Deployment

### Vercel

1. Conecte este repositório na Vercel.
2. Cadastre as variáveis de ambiente do `.env.example` em Project Settings > Environment Variables.
3. Rode o deploy pela interface ou CLI:

```bash
npm run build
vercel deploy --prod
```

### Outros provedores

Qualquer provedor compatível com Next.js pode executar:

```bash
npm install
npm run build
npm start
```
