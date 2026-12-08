import request from "supertest";
import { describe, expect, test } from "vitest";
import { criarApp } from "../../src/app.js";

// Ponto de partida: um teste de integração chama a API de verdade (rotas + regras), sem navegador.
// criarApp() devolve um app com os dados zerados: cada teste começa do zero.

describe("exemplos de integração", () => {
  test("GET /api/sabores lista os 6 sabores", async () => {
    const res = await request(criarApp()).get("/api/sabores");

    expect(res.status).toBe(200);
    expect(res.body).toHaveLength(6);
  });

  test("POST /api/pedidos cria um pedido com status recebido", async () => {
    const res = await request(criarApp())
      .post("/api/pedidos")
      .send({
        telefone: "51999990000",
        pizzas: [{ sabores: [1], borda: false }],
      });

    expect(res.status).toBe(201);
    expect(res.body.status).toBe("recebido");
    expect(res.body.id).toBe(1);
  });

  test("dá para criar e depois avançar o mesmo pedido", async () => {
    const app = criarApp(); // o mesmo app nas duas chamadas: o pedido criado continua lá
    await request(app)
      .post("/api/pedidos")
      .send({ telefone: "51999990000", pizzas: [{ sabores: [1] }] });

    const res = await request(app).post("/api/pedidos/1/avancar");

    expect(res.status).toBe(200);
    expect(res.body.status).toBe("preparando");
  });
});
