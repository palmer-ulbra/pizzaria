import { expect, test } from "@playwright/test";

// Ponto de partida: um teste E2E usa o app como o cliente usa, pelo navegador.
// Prefira getByRole e getByLabel: eles acham os elementos pelo que a pessoa vê.
// Valor solto na tela, sem papel nem rótulo (um preço, por exemplo)? Use
// getByText("R$ 40,00") ou page.locator(".classe") com a classe que está no HTML.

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
