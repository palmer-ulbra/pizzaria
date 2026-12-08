// Carrinho guardado no navegador: lista de pizzas { sabores: [ids], borda }.
const CHAVE = "carrinho";

export const carrinho = {
  ler: () => JSON.parse(localStorage.getItem(CHAVE) ?? "[]"),
  salvar: (pizzas) => localStorage.setItem(CHAVE, JSON.stringify(pizzas)),
  adicionar: (pizza) => carrinho.salvar([...carrinho.ler(), pizza]),
  remover: (indice) => carrinho.salvar(carrinho.ler().filter((_, i) => i !== indice)),
  esvaziar: () => localStorage.removeItem(CHAVE),
};

export const reais = (centavos) =>
  (centavos / 100).toLocaleString("pt-BR", { style: "currency", currency: "BRL" });

export function atualizarContador() {
  document.querySelector("#contador").textContent = carrinho.ler().length;
}

export async function api(metodo, rota, corpo) {
  const res = await fetch(rota, {
    method: metodo,
    headers: { "content-type": "application/json" },
    body: corpo && JSON.stringify(corpo),
  });
  return { ok: res.ok, dados: await res.json() };
}
