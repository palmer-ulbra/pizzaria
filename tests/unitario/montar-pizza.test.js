import { describe, expect, test } from "vitest";
import { pizzaValida, precoDaPizza } from "../../src/regras.js";

describe("Fluxo A: Montar pizza (unitário)", () => {
  test.todo("A1: o preço da pizza é o do sabor mais caro (R2)");
  test.todo("A2: valor-limite de pizzaValida: 0, 1, 3 e 4 sabores (R1)");
});
