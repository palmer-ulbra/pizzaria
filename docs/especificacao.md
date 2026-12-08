# Especificação: Pizzaria 🍕

O que o app **deveria** fazer. Todo teste compara o app com esta página: o resultado
esperado vem daqui, nunca do código.

Valores em centavos na API e no código: `4000` = R$ 40,00.

## Cardápio

| id | Sabor | Preço |
| --- | --- | --- |
| 1 | Muçarela | R$ 40,00 |
| 2 | Calabresa | R$ 42,00 |
| 3 | Margherita | R$ 44,00 |
| 4 | Frango com catupiry | R$ 46,00 |
| 5 | Portuguesa | R$ 48,00 |
| 6 | Quatro queijos | R$ 52,00 |

## Regras de negócio

| Regra | O que diz |
| --- | --- |
| **R1** | Uma pizza tem **de 1 a 3 sabores**, todos do cardápio. |
| **R2** | O preço da pizza é o do **sabor mais caro** entre os escolhidos. |
| **R3** | A **borda recheada** soma **R$ 8,00** ao preço da pizza. |
| **R4** | Um pedido tem **de 1 a 10 pizzas** e exige **telefone**. |
| **R5** | O frete custa **R$ 8,00** e é **grátis quando o subtotal for de R$ 80,00 ou mais**. |
| **R6** | **Total = subtotal − desconto + frete.** |
| **R7** | Cupons: `PIZZA10` dá **10% de desconto no subtotal**; `FRETEGRATIS` **zera o frete**. Um cupom por pedido. Cupom que não existe é recusado. |
| **R8** | Cada telefone usa **cada cupom uma vez só**, mesmo que o pedido seja cancelado depois. |
| **R9** | Status do pedido: **recebido → preparando → saiu → entregue**, uma etapa por vez. Pedido entregue ou cancelado não avança. |
| **R10** | O cliente só pode **cancelar** o pedido enquanto ele está **recebido**. |
| **R11** | As telas mostram os mesmos valores que a API calcula. |

## Respostas de erro da API

| Código | Quando |
| --- | --- |
| `400` | dado inválido: pizza fora de R1, pedido fora de R4, cupom que não existe |
| `404` | pedido que não existe |
| `409` | conflito: cupom já usado (R8), pedido que não pode avançar (R9) ou ser cancelado (R10) |

## Rotas

| Método | Rota | Corpo | Resposta |
| --- | --- | --- | --- |
| GET | `/api/sabores` | | lista de sabores |
| POST | `/api/orcamento` | `{ pizzas }` | `{ itens, subtotal, desconto, frete, total }`, sem criar pedido |
| POST | `/api/pedidos` | `{ telefone, pizzas, cupom? }` | `201` + o pedido |
| GET | `/api/pedidos` | | todos os pedidos (usado pela cozinha) |
| GET | `/api/pedidos/:id` | | o pedido |
| POST | `/api/pedidos/:id/avancar` | | o pedido na próxima etapa (usado pela cozinha) |
| POST | `/api/pedidos/:id/cancelar` | | o pedido cancelado |

Uma pizza é `{ "sabores": [1, 6], "borda": true }`. Exemplo de pedido:

```json
{ "telefone": "51999990000", "pizzas": [{ "sabores": [1, 6], "borda": true }], "cupom": "PIZZA10" }
```

Resposta:

```json
{
  "id": 1, "telefone": "51999990000", "cupom": "PIZZA10", "status": "recebido",
  "itens": [{ "sabores": ["Muçarela", "Quatro queijos"], "borda": true, "preco": 6000 }],
  "subtotal": 6000, "desconto": 600, "frete": 800, "total": 6200
}
```

## Telas

| Tela | O que faz |
| --- | --- |
| `/` (Monte sua pizza) | escolher sabores e borda, adicionar ao carrinho |
| `/carrinho.html` | ver as pizzas com preço, subtotal, frete e total; informar telefone e cupom; confirmar |
| `/pedido.html?id=N` | ver status, pizzas, subtotal, desconto, frete e total; cancelar o pedido |
| `/cozinha.html` | a cozinha vê todos os pedidos e avança o status de cada um, uma etapa por clique |
