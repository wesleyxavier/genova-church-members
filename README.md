# genova-church-members

App **Members** da suíte Genova Church (IPB Jardim Alvorada): cadastro de membros.

## Objetivo
Substituir a planilha de membros por um app, com todos os registros importados.

Recorte do MVP: cadastrar, editar, desativar, listar, buscar e importar membros; aniversariantes; exportar lista (nome + e-mail).

## Stack
Next.js 16.5.0 (App Router), React 19.3.1, TypeScript, Tailwind CSS 4.3.3, ESLint, npm.

Planejado no PRD, ainda não configurado: Supabase (Postgres) e exposição como Web Component `<genova-members-app>`, montado pelo `genova-church-shell`.

## Como executar
```bash
npm install
npm run dev
```

Build: `npm run build`. Lint: `npm run lint`. Testes: A definir.

## Regras de domínio
- Membro nunca é apagado: é desativado e pode ser reativado.
- Só o app Members grava no schema `members`; os demais apps só leem.
- Nome e situação (`membro`, `visitante`, `frequentador`) são obrigatórios. E-mail é opcional e único quando informado.
- LGPD: sem autenticação, não publicar o app com dados reais em endereço público.

Fonte da verdade: PRD `genova-church.md`, em `GenovaChurchs/docs/prd/` (fora deste repositório).
