# Graph Report - genova-church-members  (2026-12-13)

## Corpus Check
- 23 files · ~3,721 words
- Verdict: corpus is large enough that graph structure adds value.

## Summary
- 167 nodes · 149 edges · 21 communities (18 shown, 3 thin omitted)
- Extraction: 100% EXTRACTED · 0% INFERRED · 0% AMBIGUOUS
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `f044189c`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- compilerOptions
- devDependencies
- genova-church-members — Instruções para Agentes de IA
- package.json
- genova-church-members
- layout.tsx
- scripts
- tsconfig.json
- eslint.config.mjs
- next.config.ts
- Proposal
- Design
- error.test.tsx
- Proposal
- Design

## God Nodes (most connected - your core abstractions)
1. `compilerOptions` - 16 edges
2. `Tasks` - 9 edges
3. `genova-church-members — Instruções para Agentes de IA` - 8 edges
4. `scripts` - 7 edges
5. `genova-church-members` - 5 edges
6. `Design` - 5 edges
7. `Proposal` - 5 edges
8. `ADDED Requirements` - 4 edges
9. `ADDED Requirements` - 4 edges
10. `Requirement: Escolha de tema` - 4 edges

## Surprising Connections (you probably didn't know these)
- None detected - all connections are within the same source files.

## Import Cycles
- None detected.

## Communities (21 total, 3 thin omitted)

### Community 0 - "compilerOptions"
Cohesion: 0.10
Nodes (19): compilerOptions, allowJs, esModuleInterop, incremental, isolatedModules, jsx, lib, module (+11 more)

### Community 1 - "devDependencies"
Cohesion: 0.12
Nodes (16): devDependencies, eslint, eslint-config-next, jsdom, @playwright/test, tailwindcss, @tailwindcss/turbopack, @testing-library/dom (+8 more)

### Community 2 - "genova-church-members — Instruções para Agentes de IA"
Cohesion: 0.13
Nodes (13): Comandos, Convenções, Fluxo de especificação, genova-church-members — Instruções para Agentes de IA, Propósito, Regras de operação, Restrições, Stack e Arquitetura (+5 more)

### Community 3 - "package.json"
Cohesion: 0.12
Nodes (15): dependencies, genova-church-ui, next, react, react-dom, name, private, scripts (+7 more)

### Community 4 - "genova-church-members"
Cohesion: 0.15
Nodes (12): ADDED Requirements, Purpose, Requirement: Carregamento e falha, Requirement: Escolha de tema, Requirement: Navegação responsiva, Scenario: Armazenamento indisponível, Scenario: Automático segue o sistema, Scenario: Celular (+4 more)

### Community 5 - "layout.tsx"
Cohesion: 0.33
Nodes (4): alata, instrumentSans, metadata, navItems

### Community 6 - "scripts"
Cohesion: 0.15
Nodes (12): app-layout Specification, Purpose, Requirement: Carregamento e falha, Requirement: Escolha de tema, Requirement: Navegação responsiva, Requirements, Scenario: Armazenamento indisponível, Scenario: Automático segue o sistema (+4 more)

### Community 7 - "tsconfig.json"
Cohesion: 0.18
Nodes (10): ADDED Requirements, Purpose, Requirement: App servido sob /members, Requirement: Independência de execução, Requirement: Página não encontrada, Scenario: Acesso à página inicial, Scenario: Arquivos sob o prefixo, Scenario: Caminho inexistente (+2 more)

### Community 11 - "Proposal"
Cohesion: 0.18
Nodes (10): app-hosting Specification, Purpose, Requirement: App servido sob /members, Requirement: Independência de execução, Requirement: Página não encontrada, Requirements, Scenario: Acesso à página inicial, Scenario: Arquivos sob o prefixo (+2 more)

### Community 12 - "Design"
Cohesion: 0.20
Nodes (9): 0. Branch, 1. Base de testes, 2. Hospedagem sob /members, 3. UI kit e layout, 4. Testes finais, 5. Pré-PR, 6. PR, Tasks (+1 more)

### Community 19 - "Proposal"
Cohesion: 0.25
Nodes (7): Capabilities, Impact, Modified Capabilities, New Capabilities, Proposal, What Changes, Why

### Community 20 - "Design"
Cohesion: 0.33
Nodes (5): Context, Decisions, Design, Goals / Non-Goals, Risks / Trade-offs

## Knowledge Gaps
- **103 isolated node(s):** `alata`, `instrumentSans`, `metadata`, `navItems`, `eslintConfig` (+98 more)
  These have ≤1 connection - possible missing edges or undocumented components.
- **3 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `devDependencies` connect `devDependencies` to `package.json`?**
  _High betweenness centrality (0.025) - this node is a cross-community bridge._
- **What connects `alata`, `instrumentSans`, `metadata` to the rest of the system?**
  _103 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `compilerOptions` be split into smaller, more focused modules?**
  _Cohesion score 0.1 - nodes in this community are weakly interconnected._
- **Should `devDependencies` be split into smaller, more focused modules?**
  _Cohesion score 0.125 - nodes in this community are weakly interconnected._
- **Should `genova-church-members — Instruções para Agentes de IA` be split into smaller, more focused modules?**
  _Cohesion score 0.13333333333333333 - nodes in this community are weakly interconnected._
- **Should `package.json` be split into smaller, more focused modules?**
  _Cohesion score 0.125 - nodes in this community are weakly interconnected._