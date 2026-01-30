# Imob-projeto

Interface front-end de um sistema imobiliário desenvolvido com **Next.js**, focado em autenticação e dashboard.

## Stack

- **Next.js**
- **React + TypeScript**
- **Tailwind CSS**
- **Forms & Validação:**

---

## Autenticação (Login)

- Página de login em `src/app/login/page.tsx`
- Formulários reutilizáveis em `src/components/auth/`
- Validação com Zod
- Integração via **Server Actions** (`"use server"`)

---

## 🧠 Server & API

- **Server Actions:**  
  `src/services/login.ts` — lógica de autenticação no servidor

- **Rotas de API (App Router):**  
  `src/app/user/me/route.ts` — endpoint para dados do usuário autenticado

---

## Estrutura (resumo)

Dentro de `src/`:

- `@Type/`
  - `login.ts` — types do login
  - `server-action.ts` — types do lado servidor
- `app/`
  - `global.css`
  - `layout.tsx` — layout da base do app
  - `page.tsx` — página inicial
  - `dashboard/page.tsx` — dashboard autenticado
  - `login/page.tsx` — página de login
  - `register/page.tsx` — página de registro
  - `reset-password/page.tsx` e `reset-password/loading.tsx` — resete da senha
  - `user/me/route.ts` — rota API para `user/me`
- `components/`
  - `auth/` — `auth-button.tsx`, `auth-form.tsx`, `auth-input.tsx`, `forgot-password-modal.tsx`
  - `Dashboard/` — `header.tsx`
- `services/`
  - `login.ts` — integração/serviço para login 'use server'

> Observação: o projeto usa o novo App Router do Next.js (pastas `app/`).

## Como rodar localmente

1. Instale dependências:

```bash
npm install
```

2. Rodar em modo desenvolvimento:

```bash
npm run dev
```

3. Lint (checar código):

```bash
npm run lint
```

### ESLint

Padronização e análise de código:
```bash
npm run lint
```
Correção automática:
```bash
npx eslint . --fix
```
### Husky (Hooks de Git para garantir qualidade antes dos commits:)

O projeto tem suporte a Husky 
```bash
npm run prepare
# ou
npx husky install
```

Você pode adicionar um hook, por exemplo um `pre-commit` que rode o lint, com:

```bash
npx husky add .husky/pre-commit "npm run lint"
```

A chamada ficam na pasta `.husky/` na raiz do projeto. Pode configurar os hooks que quiser (pre-commit, pre-push, etc.) para automatizar a checagem antes de dar os commits.

## Serviços

- `src/services/login.ts` — chamadas relacionadas a autenticação/login (como fazer chamadas ao backend)

## Getting Started

First, run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Abrir [http://localhost:3000](http://localhost:3000) 

