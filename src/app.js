import express from "express";
import { CUPONS, SABORES, orcar, pizzaValida, proximoStatus } from "./regras.js";

const MAX_PIZZAS = 11;

// Cada chamada cria um app com os dados zerados (os pedidos ficam só na memória).
export function criarApp() {
  const pedidos = [];
  const cuponsUsados = new Set(); // "telefone:CUPOM"

  const app = express();
  app.use(express.json());
  app.use(express.static("public"));

  app.get("/api/sabores", (_req, res) => res.json(SABORES));

  function validarPizzas(pizzas) {
    if (!Array.isArray(pizzas) || pizzas.length < 1 || pizzas.length >= MAX_PIZZAS + 1) {
      return "O pedido precisa ter de 1 a 10 pizzas.";
    }
    if (!pizzas.every(pizzaValida)) return "Cada pizza precisa ter de 1 a 3 sabores do cardápio.";
  }

  app.post("/api/orcamento", (req, res) => {
    const { pizzas } = req.body ?? {};
    const erro = validarPizzas(pizzas);
    if (erro) return res.status(400).json({ mensagem: erro });
    res.json(orcar(pizzas));
  });

  app.post("/api/pedidos", (req, res) => {
    const { telefone, pizzas, cupom } = req.body ?? {};
    if (!telefone) return res.status(400).json({ mensagem: "Informe o telefone." });
    const erro = validarPizzas(pizzas);
    if (erro) return res.status(400).json({ mensagem: erro });
    if (cupom && !CUPONS.includes(cupom)) return res.status(400).json({ mensagem: "Cupom inválido." });
    if (cupom && cuponsUsados.has(`${telefone}:${cupom}`)) {
      return res.status(409).json({ mensagem: "Este cupom já foi usado por este telefone." });
    }

    if (cupom) cuponsUsados.add(`${telefone}:${cupom}`);
    const pedido = { id: pedidos.length + 1, telefone, cupom: cupom ?? null, status: "recebido", ...orcar(pizzas, cupom) };
    pedidos.push(pedido);
    res.status(201).json(pedido);
  });

  function acharPedido(req, res, next) {
    req.pedido = pedidos.find((p) => p.id === Number(req.params.id));
    if (!req.pedido) return res.status(404).json({ mensagem: "Pedido não encontrado." });
    next();
  }

  app.get("/api/pedidos", (_req, res) => res.json(pedidos));

  app.get("/api/pedidos/:id", acharPedido, (req, res) => res.json(req.pedido));

  // A cozinha avança o pedido uma etapa por vez.
  app.post("/api/pedidos/:id/avancar", acharPedido, (req, res) => {
    const proximo = proximoStatus(req.pedido.status);
    if (!proximo) return res.status(409).json({ mensagem: `Pedido ${req.pedido.status} não avança.` });
    req.pedido.status = proximo;
    res.json(req.pedido);
  });

  app.post("/api/pedidos/:id/cancelar", acharPedido, (req, res) => {
    if (req.pedido.status === "entregue" || req.pedido.status === "cancelado") {
      return res.status(409).json({ mensagem: `Pedido ${req.pedido.status} não pode ser cancelado.` });
    }
    req.pedido.status = "cancelado";
    res.json(req.pedido);
  });

  return app;
}
