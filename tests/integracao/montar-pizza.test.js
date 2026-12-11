import request from "supertest";
import { beforeEach, describe, expect, test } from "vitest";
import { criarApp } from "../../src/app.js";

describe("Fluxo A: Montar pizza (integração)", () => {
  let app;
  beforeEach(() => {
    app = criarApp();
  });

  test.todo("A3: POST /api/pedidos com uma pizza de 4 sabores devolve 400 (R1)");
});
