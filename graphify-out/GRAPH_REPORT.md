# Graph Report - genova-church-members  (2026-12-12)

## Corpus Check
- 8 files · ~1,533 words
- Verdict: corpus is large enough that graph structure adds value.

## Summary
- 68 nodes · 61 edges · 11 communities (8 shown, 3 thin omitted)
- Extraction: 100% EXTRACTED · 0% INFERRED · 0% AMBIGUOUS
- Token cost: 0 input · 0 output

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

## God Nodes (most connected - your core abstractions)
1. `compilerOptions` - 16 edges
2. `genova-church-members — Instruções para Agentes de IA` - 8 edges
3. `scripts` - 5 edges
4. `genova-church-members` - 5 edges
5. `paths` - 2 edges
6. `geistSans` - 1 edges
7. `geistMono` - 1 edges
8. `metadata` - 1 edges
9. `eslintConfig` - 1 edges
10. `nextConfig` - 1 edges

## Surprising Connections (you probably didn't know these)
- None detected - all connections are within the same source files.

## Import Cycles
- None detected.

## Communities (11 total, 3 thin omitted)

### Community 0 - "compilerOptions"
Cohesion: 0.12
Nodes (17): compilerOptions, allowJs, esModuleInterop, incremental, isolatedModules, jsx, lib, module (+9 more)

### Community 1 - "devDependencies"
Cohesion: 0.22
Nodes (9): devDependencies, eslint, eslint-config-next, tailwindcss, @tailwindcss/turbopack, @types/node, @types/react, @types/react-dom (+1 more)

### Community 2 - "genova-church-members — Instruções para Agentes de IA"
Cohesion: 0.25
Nodes (8): Comandos, Convenções, Fluxo de especificação, genova-church-members — Instruções para Agentes de IA, Propósito, Regras de operação, Restrições, Stack

### Community 3 - "package.json"
Cohesion: 0.25
Nodes (7): dependencies, next, react, react-dom, name, private, version

### Community 4 - "genova-church-members"
Cohesion: 0.29
Nodes (5): Como executar, genova-church-members, Objetivo, Regras de domínio, Stack

### Community 5 - "layout.tsx"
Cohesion: 0.40
Nodes (3): geistMono, geistSans, metadata

### Community 6 - "scripts"
Cohesion: 0.40
Nodes (5): scripts, build, dev, lint, start

## Knowledge Gaps
- **51 isolated node(s):** `geistSans`, `geistMono`, `metadata`, `eslintConfig`, `nextConfig` (+46 more)
  These have ≤1 connection - possible missing edges or undocumented components.
- **3 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `compilerOptions` connect `compilerOptions` to `tsconfig.json`?**
  _High betweenness centrality (0.076) - this node is a cross-community bridge._
- **Why does `devDependencies` connect `devDependencies` to `package.json`?**
  _High betweenness centrality (0.060) - this node is a cross-community bridge._
- **Why does `scripts` connect `scripts` to `package.json`?**
  _High betweenness centrality (0.033) - this node is a cross-community bridge._
- **What connects `geistSans`, `geistMono`, `metadata` to the rest of the system?**
  _51 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `compilerOptions` be split into smaller, more focused modules?**
  _Cohesion score 0.11764705882352941 - nodes in this community are weakly interconnected._