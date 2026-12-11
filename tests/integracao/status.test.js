import request from "supertest";
import { beforeEach, describe, expect, test } from "vitest";
import { criarApp } from "../../src/app.js";

describe("Fluxo D: Status e cancelamento (integração)", () => {
  let app;
  beforeEach(() => {
    app = criarApp();
  });

  test.todo("D2: cancelar um pedido recebido devolve 200 com status cancelado (R10)");
  test.todo("D3: cancelar um pedido que saiu para entrega devolve 409 (R10)");
});
