import { expect, test } from "@playwright/test";

// Ponto de partida: um teste E2E usa o app como o cliente usa, pelo navegador.
// Prefira getByRole e getByLabel: eles acham os elementos pelo que a pessoa vê.
// Os valores do carrinho e do pedido (e o status) têm rótulo: page.getByLabel("Frete").
// Use { exact: true } quando um rótulo está dentro de outro ("Total" e "Subtotal").

test("a página inicial mostra os sabores para montar a pizza", async ({
  page,
}) => {
  await page.goto("/");

  await expect(
    page.getByRole("heading", { name: "Monte sua pizza" }),
  ).toBeVisible();
  await expect(page.getByRole("checkbox", { name: /Calabresa/ })).toBeVisible();
});

test("adicionar uma pizza atualiza o contador do carrinho", async ({
  page,
}) => {
  await page.goto("/");
  await page.getByRole("checkbox", { name: /Muçarela/ }).check();
  await page.getByRole("button", { name: "Adicionar ao carrinho" }).click();

  await expect(page.getByRole("link", { name: "Carrinho (1)" })).toBeVisible();
});
