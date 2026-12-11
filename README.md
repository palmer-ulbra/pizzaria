# Pizzaria 🍕: trabalho prático da AS

> O app sai amanhã às 9h. Vocês são o time de QA. Ele pode ir para produção?

Um app de pedido de pizza:

**testes (vitest, supertest, Playwright) → telas HTML/JS → API (Express) → memória**

Precisa de Node 22 ou mais novo. Nenhum banco: os pedidos ficam na memória e somem quando o
servidor para.

## Rodar

```bash
npm install
npx playwright install chromium   # só na 1ª vez: baixa o navegador dos testes E2E
npm start                          # http://localhost:3000
npm test                           # testes unitários e de integração
npm run test:e2e                   # testes E2E (sobe o servidor sozinho, na porta 3100)
```

## O trabalho

| Arquivo | O que é |
| --- | --- |
| [docs/especificacao.md](docs/especificacao.md) | o que o app **deveria** fazer: as regras R1 a R11 |
| [docs/checklist.md](docs/checklist.md) | o que testar, em qual nível, e onde anotar o resultado |
| [docs/defeitos.md](docs/defeitos.md) | o relatório de defeitos (modelo para preencher) |
| [docs/parecer.md](docs/parecer.md) | o parecer GO / NO-GO do time (modelo para preencher) |

**Não alterem o código do app** (`src/` e `public/`). O trabalho é testar, não corrigir.

## Onde está cada coisa

| Arquivo | O que faz |
| --- | --- |
| `src/regras.js` | as regras de negócio, em funções puras: o alvo dos testes unitários |
| `src/app.js` | as rotas da API; `criarApp()` devolve um app com os dados zerados |
| `public/` | as telas: montar pizza, carrinho, pedido e cozinha |
| `tests/unitario/` | testes unitários (vitest) |
| `tests/integracao/` | testes de integração (vitest + supertest) |
| `tests/e2e/` | testes E2E (Playwright) |

Cada pasta de testes tem um arquivo por fluxo, pronto para completar (`montar-pizza`,
`carrinho-frete`, `cupom` e `status`), e um arquivo `exemplo` que mostra como escrever um teste.

## Dicas

- Valores em centavos: `4000` = R$ 40,00.
- Integração: chamem `criarApp()` dentro de cada teste (ou num `beforeEach` com chaves:
  `beforeEach(() => { app = criarApp(); })`) para cada teste começar do zero.
- E2E: todos os testes usam o mesmo servidor. Se dois testes usam cupom, usem **telefones
  diferentes**, senão o segundo esbarra na regra R8.
- Para mexer na API na mão:

```bash
curl -X POST localhost:3000/api/pedidos -H 'content-type: application/json' \
  -d '{"telefone":"51999990000","pizzas":[{"sabores":[1,6],"borda":true}]}'
curl -X POST localhost:3000/api/pedidos/1/avancar     # a cozinha avança o pedido
```

  Ou pela tela: em `/cozinha.html`, cada clique em **Avançar** leva o pedido para a próxima
  etapa.
