// Regras de negócio da pizzaria. Funções puras: recebem dados, devolvem resultado.
// Valores em centavos: 4000 = R$ 40,00.

export const SABORES = [
  { id: 1, nome: "Muçarela", preco: 4000 },
  { id: 2, nome: "Calabresa", preco: 4200 },
  { id: 3, nome: "Margherita", preco: 4400 },
  { id: 4, nome: "Frango com catupiry", preco: 4600 },
  { id: 5, nome: "Portuguesa", preco: 4800 },
  { id: 6, nome: "Quatro queijos", preco: 5200 },
];

export const BORDA_RECHEADA = 800;
export const FRETE = 800;
export const FRETE_GRATIS_A_PARTIR_DE = 8000;
export const CUPONS = ["PIZZA10", "FRETEGRATIS"];
export const STATUS = ["recebido", "preparando", "saiu", "entregue"];

const sabor = (id) => SABORES.find((s) => s.id === id);

// Uma pizza é { sabores: [ids], borda: true|false }.
export function pizzaValida(pizza) {
  const ids = pizza?.sabores;
  return Array.isArray(ids) && ids.length >= 1 && ids.length <= 3 && ids.every((id) => sabor(id));
}

export function precoDaPizza(pizza) {
  const maisCaro = Math.max(...pizza.sabores.map((id) => sabor(id).preco));
  return maisCaro + (pizza.borda ? BORDA_RECHEADA : 0);
}

export function calcularFrete(subtotal) {
  return subtotal > FRETE_GRATIS_A_PARTIR_DE ? 0 : FRETE;
}

export function calcularDesconto(cupom, subtotal) {
  return cupom === "PIZZA10" ? Math.round(subtotal * 0.1) : 0;
}

export function calcularTotal({ subtotal, desconto, frete }) {
  return subtotal - desconto + frete;
}

// Próximo status do pedido, ou null quando não há próximo (entregue ou cancelado).
export function proximoStatus(status) {
  const i = STATUS.indexOf(status);
  return i === -1 || i === STATUS.length - 1 ? null : STATUS[i + 1];
}

// Junta tudo: preço de cada pizza, subtotal, desconto, frete e total.
export function orcar(pizzas, cupom) {
  const itens = pizzas.map((p) => ({
    sabores: p.sabores.map((id) => sabor(id).nome),
    borda: Boolean(p.borda),
    preco: precoDaPizza(p),
  }));
  const subtotal = itens.reduce((soma, i) => soma + i.preco, 0);
  const desconto = calcularDesconto(cupom, subtotal);
  const frete = cupom === "FRETEGRATIS" ? 0 : calcularFrete(subtotal);
  return { itens, subtotal, desconto, frete, total: calcularTotal({ subtotal, desconto, frete }) };
}
