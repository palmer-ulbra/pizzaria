import request from "supertest";
import { beforeEach, describe, expect, test } from "vitest";
import { criarApp } from "../../src/app.js";

describe("Fluxo B: Carrinho e frete (integração)", () => {
  let app;
  beforeEach(() => {
    app = criarApp();
  });

  test.todo("B3: POST /api/pedidos com 11 pizzas devolve 400 (R4)");
});
