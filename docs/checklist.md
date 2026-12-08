# Checklist de testes 🍕

Preparada pelo tech lead a partir da análise de risco. Cada item diz **o que** testar, **em
qual nível** e **qual regra** da [especificação](especificacao.md) garante o resultado esperado.

Cada pessoa do time fica com um fluxo (A, B, C ou D). Para cada item:

1. escreva o teste no arquivo indicado;
2. rode e preencha a coluna **Resultado**: ✅ passou ou ❌ falhou;
3. se falhou, confira se **o teste** está certo. Se o teste está certo, o app está errado:
   registre o defeito em [defeitos.md](defeitos.md) e deixe o teste vermelho. **Não altere o
   código do app.**

| Nível | Pasta | Ferramenta | Roda com |
| --- | --- | --- | --- |
| Unitário | `tests/unitario/` | vitest, importando de `src/regras.js` | `npm test` |
| Integração | `tests/integracao/` | vitest + supertest, com `criarApp()` | `npm test` |
| E2E | `tests/e2e/` | Playwright | `npm run test:e2e` |

Os arquivos `exemplo` de cada pasta mostram como começar.

## Fluxo A: Montar pizza (`montar-pizza`)

| # | Nível | O que testar | Regra | Resultado |
| --- | --- | --- | --- | --- |
| A1 | Unitário | `precoDaPizza` de uma pizza só de Muçarela é R$ 40,00 | R2 | |
| A2 | Unitário | `precoDaPizza` de Muçarela + Quatro queijos é R$ 52,00, e de Muçarela + Calabresa + Margherita é R$ 44,00 | R2 | |
| A3 | Unitário | `precoDaPizza` de Calabresa com borda recheada é R$ 50,00 | R3 | |
| A4 | Unitário | Valor-limite de `pizzaValida`: 0 sabores → `false`; 1 sabor → `true`; 3 sabores → `true`; 4 sabores → `false` | R1 | |
| A5 | Integração | `POST /api/pedidos` com uma pizza de 4 sabores devolve `400` | R1 | |
| A6 | E2E | Montar Calabresa + Portuguesa com borda; no carrinho a pizza aparece a R$ 56,00 | R2, R3 | |

## Fluxo B: Carrinho e frete (`carrinho`)

| # | Nível | O que testar | Regra | Resultado |
| --- | --- | --- | --- | --- |
| B1 | Unitário | `calcularFrete` com subtotal de R$ 79,99 é R$ 8,00 | R5 | |
| B2 | Unitário | `calcularFrete` com subtotal de exatamente R$ 80,00 é zero | R5 | |
| B3 | Unitário | `calcularTotal` com subtotal R$ 100,00, desconto R$ 10,00 e frete zero é R$ 90,00 | R6 | |
| B4 | Integração | `POST /api/pedidos` com 10 pizzas devolve `201` | R4 | |
| B5 | Integração | `POST /api/pedidos` com 11 pizzas devolve `400` | R4 | |
| B6 | E2E | Com 2 pizzas de Quatro queijos no carrinho, a tela mostra "Frete grátis" e total R$ 104,00 | R5, R11 | |

## Fluxo C: Cupom (`cupom`)

| # | Nível | O que testar | Regra | Resultado |
| --- | --- | --- | --- | --- |
| C1 | Unitário | `calcularDesconto("PIZZA10", 9000)` é R$ 9,00 | R7 | |
| C2 | Unitário | `orcar` de uma Muçarela com `FRETEGRATIS` tem frete zero e total R$ 40,00 | R7 | |
| C3 | Unitário | `calcularDesconto` sem cupom é zero | R7 | |
| C4 | Integração | `POST /api/pedidos` com o cupom `PIZZA50` devolve `400` | R7 | |
| C5 | Integração | O mesmo telefone usa `PIZZA10` duas vezes: a 2ª devolve `409`; outro telefone com `PIZZA10` devolve `201` | R8 | |
| C6 | E2E | Pedido de 2 Quatro queijos com `PIZZA10`: a tela do pedido mostra desconto de R$ 10,40 e total R$ 93,60 | R6, R7, R11 | |

## Fluxo D: Status e cancelamento (`status`)

| # | Nível | O que testar | Regra | Resultado |
| --- | --- | --- | --- | --- |
| D1 | Unitário | `proximoStatus` segue recebido → preparando → saiu → entregue | R9 | |
| D2 | Unitário | `proximoStatus` de "entregue" e de "cancelado" é `null` | R9 | |
| D3 | Integração | Avançar um pedido já entregue devolve `409` | R9 | |
| D4 | Integração | Cancelar um pedido recebido devolve `200` com status "cancelado" | R10 | |
| D5 | Integração | Cancelar um pedido que saiu para entrega devolve `409` | R10 | |
| D6 | E2E | Fazer um pedido pela tela e cancelar: o status vira "cancelado" e o botão de cancelar some | R10 | |

## Item aberto (o time todo)

| # | O que fazer | Resultado |
| --- | --- | --- |
| X1 | Escrevam **2 testes** que vocês acham que faltaram nesta checklist. Para cada um, uma linha: por que ele importa e qual regra cobre. | |
| X2 | | |
