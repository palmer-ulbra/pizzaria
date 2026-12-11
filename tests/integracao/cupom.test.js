import request from "supertest";
import { beforeEach, describe, expect, test } from "vitest";
import { criarApp } from "../../src/app.js";

describe("Fluxo C: Cupom (integração)", () => {
  let app;
  beforeEach(() => {
    app = criarApp();
  });

  test.todo("C2: POST /api/pedidos com o cupom PIZZA50 devolve 400 (R7)");
  test.todo("C3: o mesmo telefone não usa PIZZA10 duas vezes; outro telefone usa (R8)");
});
