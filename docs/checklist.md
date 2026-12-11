# Checklist de testes 🍕

Preparada pelo tech lead a partir da análise de risco. Cada item diz **o que** testar, **em
qual nível** e **qual regra** da [especificação](especificacao.md) garante o resultado esperado.

O time divide os 4 fluxos (A, B, C e D) entre si. Para cada item:

1. escreva o teste no arquivo do seu fluxo, na pasta do nível (ex.: o A1 vai em
   `tests/unitario/montar-pizza.test.js`): troque o `test.todo` (ou `test.fixme`, no E2E) do
   item por um teste de verdade;
2. rode e preencha a coluna **Resultado**: ✅ passou ou ❌ falhou;
3. se falhou, confira se **o teste** está certo. Se o teste está certo, o app está errado:
   registre o defeito em [defeitos.md](defeitos.md) e deixe o teste vermelho. **Não altere o
   código do app.**
4. **um commit por item**, do seu computador, com o teste e a linha da checklist juntos:
   `git commit -m "A1: ✅"` (se falhou: `"<item>: ❌ DEF-nn"`). Depois, `git pull --rebase` e
   `git push`. Os commits ao longo da aula mostram o trabalho de cada um.

| Nível | Pasta | Ferramenta | Roda com |
| --- | --- | --- | --- |
| Unitário | `tests/unitario/` | vitest, importando de `src/regras.js` | `npm test` |
| Integração | `tests/integracao/` | vitest + supertest, com `criarApp()` | `npm test` |
| E2E | `tests/e2e/` | Playwright | `npm run test:e2e` |

Cada fluxo já tem um arquivo pronto em cada pasta: `montar-pizza` (A), `carrinho-frete` (B),
`cupom` (C) e `status` (D). Os arquivos `exemplo` mostram como escrever um teste.

## Fluxo A: Montar pizza

| # | Nível | O que testar | Regra | Resultado |
| --- | --- | --- | --- | --- |
| A1 | Unitário | `precoDaPizza` de Muçarela + Quatro queijos é R$ 52,00, e de Muçarela + Calabresa + Margherita é R$ 44,00 | R2 | |
| A2 | Unitário | Valor-limite de `pizzaValida`: 0 sabores → `false`; 1 sabor → `true`; 3 sabores → `true`; 4 sabores → `false` | R1 | |
| A3 | Integração | `POST /api/pedidos` com uma pizza de 4 sabores devolve `400` | R1 | |
| A4 | E2E | Montar Calabresa + Portuguesa com borda; no carrinho a pizza aparece a R$ 56,00 | R2, R3 | |

## Fluxo B: Carrinho e frete

| # | Nível | O que testar | Regra | Resultado |
| --- | --- | --- | --- | --- |
| B1 | Unitário | `calcularFrete` com subtotal de R$ 79,99 é R$ 8,00 | R5 | |
| B2 | Unitário | `calcularFrete` com subtotal de exatamente R$ 80,00 é zero | R5 | |
| B3 | Integração | `POST /api/pedidos` com 11 pizzas devolve `400` | R4 | |
| B4 | E2E | Com 2 pizzas de Quatro queijos no carrinho, a tela mostra "Frete grátis" e total R$ 104,00 | R5, R11 | |

## Fluxo C: Cupom

| # | Nível | O que testar | Regra | Resultado |
| --- | --- | --- | --- | --- |
| C1 | Unitário | `calcularDesconto("PIZZA10", 9000)` é R$ 9,00 | R7 | |
| C2 | Integração | `POST /api/pedidos` com o cupom `PIZZA50` devolve `400` | R7 | |
| C3 | Integração | O mesmo telefone usa `PIZZA10` duas vezes: a 2ª devolve `409`; outro telefone com `PIZZA10` devolve `201` | R8 | |
| C4 | E2E | Pedido de 2 Quatro queijos com `PIZZA10`: a tela do pedido mostra desconto de R$ 10,40 e total R$ 93,60 | R6, R7, R11 | |

## Fluxo D: Status e cancelamento

| # | Nível | O que testar | Regra | Resultado |
| --- | --- | --- | --- | --- |
| D1 | Unitário | `proximoStatus` segue recebido → preparando → saiu → entregue | R9 | |
| D2 | Integração | Cancelar um pedido recebido devolve `200` com status "cancelado" | R10 | |
| D3 | Integração | Cancelar um pedido que saiu para entrega devolve `409` | R10 | |
| D4 | E2E | Fazer um pedido pela tela e cancelar: o status vira "cancelado" e o botão de cancelar some | R10 | |
