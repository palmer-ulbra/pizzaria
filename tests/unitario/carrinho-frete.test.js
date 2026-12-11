import { describe, expect, test } from "vitest";
import { calcularFrete } from "../../src/regras.js";

describe("Fluxo B: Carrinho e frete (unitário)", () => {
  test.todo("B1: subtotal de R$ 79,99 paga frete de R$ 8,00 (R5)");
  test.todo("B2: subtotal de exatamente R$ 80,00 tem frete grátis (R5)");
});
