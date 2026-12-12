# genova-church-members — Instruções para Agentes de IA

> Documentação para humanos: [README.md](README.md).
> Campos "A definir" devem ser preenchidos pelo dono do projeto. Não invente valores.

## Propósito
App **Members** da suíte Genova Church: cadastro de membros da IPB Jardim Alvorada, em substituição à planilha.
Regras de negócio: PRD `../docs/prd/genova-church.md` (fora deste repositório), Specs 03 a 07. O PRD é a fonte da verdade; em conflito entre código e PRD, pergunte.

## Stack
Next.js 16.5.0 (App Router), React 19.3.1, TypeScript, Tailwind CSS 4.3.3, ESLint, npm.
Planejado no PRD, ainda não configurado: Supabase (Postgres), Web Component `<genova-members-app>`, UI kit compartilhado.

## Comandos
| Ação | Comando |
| ---- | ------- |
| Instalar | `npm install` |
| Build | `npm run build` |
| Lint | `npm run lint` |
| Testes | A definir |
| Executar | `npm run dev` |

## Regras de operação
1. **Regra Zero:** nunca presuma. Requisito ambíguo vira pergunta curta ao usuário.
2. **Autorização:** nunca `commit`, `push` ou criar PR sem "sim" explícito do usuário na conversa.
3. **Nunca sobrescreva** arquivo existente sem perguntar.
4. **graphify:** com `graphify-out/graph.json` presente, consulte `graphify query "<pergunta>"` antes de varrer arquivos. Após alterar código, rode `graphify update .`.

## Fluxo de especificação
OpenSpec (`openspec/`).

## Convenções
- Next.js 16 tem mudanças incompatíveis com versões anteriores: consulte `node_modules/next/dist/docs/` antes de escrever código.
- Paleta e medidas do UI kit: §3 do PRD base.

## Restrições
- Só este app grava no schema `members`; a regra é garantida pelo banco.
- Membro nunca é apagado, apenas desativado.
- LGPD: sem autenticação, nunca publicar com dados reais em endereço público.
- Este app nunca importa nem chama código de outro app.
- Doulos e Guia de Negócios são sistemas de terceiros: não integrar nem copiar código.
