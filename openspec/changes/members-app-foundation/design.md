# Design

## Context

Scaffold Next.js 16.5.0 com App Router, `cacheComponents` e Tailwind 4.3.3 via `@tailwindcss/turbopack`. Sem testes. Ver `proposal.md`.

## Goals / Non-Goals

**Goals:**
- Base visual e de execução pronta para as Specs 03 a 07.

**Non-Goals:**
- Criar o `genova-church-ui`.
- Configurar o proxy reverso e os links entre apps.

## Decisions

1. **`basePath: '/members'` fixo em `next.config.ts`.**
   Um proxy reverso roteia por prefixo sem reescrever caminhos. Alternativa: subdomínio por app. Rejeitada: cada origem teria um `localStorage` separado e o tema não seria compartilhado.

2. **UI kit como dependência git com tag** (`github:wesleyxavier/genova-church-ui#v0.1.0`).
   O kit publica TSX; o app usa `transpilePackages` e uma diretiva `@source` para o Tailwind gerar as classes do kit. Alternativa: pasta local. Rejeitada: a pasta `GenovaChurchs` não é versionada.

3. **Contrato esperado do kit:** `AppLayout` (menu lateral e barra inferior), `ThemeSelector`, `ThemeScript` (aplica o tema antes da pintura), `Card`, `Button`, `LoadingScreen` e a folha de tokens da paleta do PRD §3. Estes nomes são proposta; o kit é a fonte final.

4. **Tema na chave `genova-theme`** com os valores `light`, `dark` e `system`.
   A EBD já usa a chave `genova-theme` com `light` e `dark`, então os dois apps continuam compatíveis.

5. **Testes:** Vitest para lógica e Playwright para os cenários de spec contra `next build` + `next start`. Mesmo padrão da EBD.

## Risks / Trade-offs

- [O kit não existe] → A implementação só começa depois da tag `v0.1.0`.
- [`next/image` não aplica o `basePath` ao `src`] → Prefixar o caminho ou usar import estático.
- [Dependência git privada] → A máquina de build precisa de acesso ao repositório do kit.
- [Propostas antigas do Shell e da EBD citam Shell e Web Component] → Revisar ou descartar antes de implementá-las.
