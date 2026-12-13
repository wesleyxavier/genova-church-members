# app-layout Specification

## Purpose

Definir a casca visual do app Members: navegação responsiva, tema e estados de carregamento e erro, com a identidade comum da suíte.

## Requirements

### Requirement: Navegação responsiva
O app SHALL exibir menu lateral em telas largas e barra inferior em celular, com o item "Membros" marcado como ativo na página inicial.

#### Scenario: Desktop
- **WHEN** a página inicial é aberta em uma tela de 1280 px de largura
- **THEN** o menu lateral aparece e a barra inferior não aparece

#### Scenario: Celular
- **WHEN** a página inicial é aberta em uma tela de 375 px de largura
- **THEN** a barra inferior aparece e o menu lateral não aparece

### Requirement: Escolha de tema
O app SHALL oferecer os temas Automático, Claro e Escuro, com Automático como padrão.

#### Scenario: Automático segue o sistema
- **WHEN** nenhum tema foi escolhido e o sistema está em modo escuro
- **THEN** o app usa o tema escuro

#### Scenario: Escolha persiste
- **WHEN** o usuário escolhe Escuro e recarrega a página
- **THEN** o app continua escuro, sem piscar o tema claro

#### Scenario: Armazenamento indisponível
- **WHEN** o navegador bloqueia o armazenamento local
- **THEN** o app usa o tema Automático e a troca de tema funciona até o recarregamento

### Requirement: Carregamento e falha
O app SHALL exibir uma tela de carregamento durante a navegação e uma mensagem de erro com opção de tentar novamente quando uma página falha.

#### Scenario: Falha ao montar a página
- **WHEN** uma página lança um erro
- **THEN** o app mostra a mensagem em português e o botão "Tentar novamente", mantendo a navegação
