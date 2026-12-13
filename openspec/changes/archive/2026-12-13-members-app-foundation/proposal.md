# Proposal

## Why

O app Members é hoje o scaffold padrão do `create-next-app`. Ele precisa de uma base própria antes das telas de cadastro (Specs 03 a 07 do PRD).

O dono decidiu mudar a arquitetura da Spec 01: **não há Shell nem Web Component**. Cada app é um Next.js independente, unido aos demais por proxy reverso.

## What Changes

- **BREAKING (PRD):** substituir Shell + `<genova-members-app>` por um app Next.js completo, servido sob o caminho `/members`.
- Consumir o UI kit compartilhado do repositório próprio `genova-church-ui` (layout, tema, componentes mínimos, paleta).
- Trocar a tela padrão do scaffold por uma página inicial "Membros" vazia, com o layout do kit.
- Oferecer tema Automático/Claro/Escuro, persistido e compartilhado entre apps da mesma origem.
- Configurar a base de testes com Vitest e Playwright.

## Capabilities

### New Capabilities
- `app-hosting`: como o app é servido de forma independente sob o caminho `/members`.
- `app-layout`: casca visual, tema e estados de carregamento e erro do app.

### Modified Capabilities

Nenhuma. O projeto ainda não tem specs.

## Impact

- **Pré-requisito:** o repositório `genova-church-ui` precisa existir e publicar a tag `v0.1.0`. Criar o kit fica fora desta mudança.
- Código afetado: `app/`, `next.config.ts`, `package.json`, `tests/`.
- Dependências novas: `genova-church-ui`, `vitest`, `@playwright/test`.
- Fora deste repositório, o PRD `genova-church.md` já reflete a nova arquitetura (2026-12-12). Ainda desatualizados: proposta `nextjs-shell-lazy-routes` do `genova-church-shell` e a mudança `webcomponent-microfrontend` da EBD.
- Fora do escopo: configurar o proxy reverso, telas de cadastro, Supabase, autenticação e PWA.
