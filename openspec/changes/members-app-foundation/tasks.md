# Tasks

Commit, push e PR exigem "sim" explícito do usuário a cada execução.

## 0. Branch

- [x] 0.1 Confirmar que `genova-church-ui` tem a tag `v0.1.0` (`git ls-remote --tags`); sem a tag, parar
- [x] 0.2 Criar o worktree `worktrees/feature/members-app-foundation` a partir de `develop` (skill `openspec-worktree`) e verificar com `git worktree list`
- [x] 0.3 Levar esta pasta de mudança para o worktree e verificar com `openspec validate members-app-foundation`

## 1. Base de testes

- [x] 1.1 Adicionar Vitest e Playwright com os scripts `test` e `test:e2e`; verificar com um teste de fumaça verde em cada um
- [x] 1.2 Commit e push do grupo (após autorização)

## 2. Hospedagem sob /members

- [x] 2.1 Configurar `basePath: '/members'`; verificar com teste e2e de `/members` e dos arquivos sob o prefixo
- [x] 2.2 Criar a página 404 em português com link para o início; verificar com teste e2e de `/members/nao-existe`
- [x] 2.3 Commit e push do grupo (após autorização)

## 3. UI kit e layout

- [x] 3.1 Instalar `genova-church-ui#v0.1.0`, configurar `transpilePackages`, `@source` e tokens; verificar com `npm run build`
- [x] 3.2 Substituir layout e página do scaffold por `AppLayout`, `lang="pt-BR"`, título "Membros" e página inicial vazia; remover os SVGs de exemplo; verificar com testes e2e em 1280 px e 375 px
- [x] 3.3 Integrar `ThemeScript` e `ThemeSelector`; verificar com testes e2e dos três cenários de tema
- [x] 3.4 Criar `loading` e `error` com "Tentar novamente"; verificar com teste do componente de erro
- [x] 3.5 Commit e push do grupo (após autorização)

## 4. Testes finais

- [x] 4.1 Executar `npm run lint`, `npm test`, `npm run test:e2e` e `npm run build` na sessão atual, todos verdes

## 5. Pré-PR

- [x] 5.1 Atualizar `README.md` e `AGENTS.md` (arquitetura sem Shell, `/members`, comandos de teste) e gravar a decisão no MemoryGraph; verificar com `memorygraph search --tags "project:genova-church-members"`
- [x] 5.2 Rodar `graphify update .`, `git fetch` e `git merge origin/develop`, resolver conflitos e repetir os testes de 4.1

## 6. PR

- [x] 6.1 Commit final, push e PR de `feature/members-app-foundation` para `develop` via GitHub (após autorização)

## Workflow follow-up

- Arquivar a mudança com `/openspec-archive-change`, fazer o merge e limpar o worktree.
