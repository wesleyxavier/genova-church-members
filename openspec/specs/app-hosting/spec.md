# app-hosting Specification

## Purpose

Definir como o app Members é servido de forma independente, sob um caminho próprio, atrás de um proxy reverso compartilhado com os outros apps.

## Requirements

### Requirement: App servido sob /members
O app SHALL servir todas as páginas e arquivos estáticos sob o caminho `/members`.

#### Scenario: Acesso à página inicial
- **WHEN** o usuário abre `/members`
- **THEN** o app exibe a página inicial de Membros com estilos, ícones e scripts carregados

#### Scenario: Arquivos sob o prefixo
- **WHEN** a página `/members` é carregada
- **THEN** todos os arquivos pedidos à mesma origem começam com `/members/`

### Requirement: Independência de execução
O app SHALL funcionar sozinho, sem depender de Shell, de outro app ou do proxy reverso.

#### Scenario: Execução isolada
- **WHEN** apenas o app Members está em execução e o usuário abre `/members`
- **THEN** a página funciona por completo

### Requirement: Página não encontrada
O app SHALL exibir uma página de erro em português para caminhos inexistentes sob `/members`.

#### Scenario: Caminho inexistente
- **WHEN** o usuário abre `/members/nao-existe`
- **THEN** o app responde 404 e oferece um link para a página inicial de Membros
