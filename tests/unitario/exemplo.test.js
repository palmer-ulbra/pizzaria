import { describe, expect, test } from "vitest";
import { SABORES, calcularFrete } from "../../src/regras.js";

// Ponto de partida: um teste unitário chama a função direto, sem servidor e sem navegador.

describe("exemplos unitários", () => {
  test("o cardápio tem 6 sabores", () => {
    expect(SABORES).toHaveLength(6);
  });

  test("pedido de R$ 50,00 paga frete de R$ 8,00", () => {
    expect(calcularFrete(5000)).toBe(800); // valores em centavos
  });
});
