# genova-church-members

App **Members** da suíte Genova Church (IPB Jardim Alvorada): cadastro de membros.

## Objetivo
Substituir a planilha de membros por um app, com todos os registros importados.

Recorte do MVP: cadastrar, editar, desativar, listar, buscar e importar membros; aniversariantes; exportar lista (nome + e-mail).

## Stack e Arquitetura
Next.js 16.5.0 (App Router, `cacheComponents`, `basePath: "/members"`), React 19.3.1, TypeScript, Tailwind CSS 4.3.3, ESLint, `genova-church-ui#v0.1.0`, Vitest + Testing Library e Playwright.

Cada app da suíte Genova Church é um app Next.js independente atrás de proxy reverso, sem Shell e sem Web Component. O tema fica na chave `genova-theme` (`localStorage`) e é compartilhado entre apps na mesma origem.

Planejado no PRD, ainda não configurado: Supabase (Postgres).

## Como executar
```bash
npm install
npm run dev
```

Acesse `http://localhost:3000/members`.

| Ação | Comando |
| ---- | ------- |
| Build | `npm run build` |
| Lint | `npm run lint` |
| Testes unitários | `npm test` |
| Testes E2E (requer `npm run build` prévio) | `npm run test:e2e` |

## Regras de domínio
- Membro nunca é apagado: é desativado e pode ser reativado.
- Só o app Members grava no schema `members`; os demais apps só leem.
- Nome e situação (`membro`, `visitante`, `frequentador`) são obrigatórios. E-mail é opcional e único quando informado.
- LGPD: sem autenticação, não publicar o app com dados reais em endereço público.

Fonte da verdade: PRD `genova-church.md`, em `GenovaChurchs/docs/prd/` (fora deste repositório).
