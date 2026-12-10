# Relatório de defeitos 🐞

Um bloco por defeito encontrado. Copiem o modelo (DEF-01) quantas vezes precisarem. Antes de
entregar, apaguem este parágrafo e o exemplo.

Severidade: **crítica** (para o negócio ou perde dados), **alta** (fluxo principal errado,
prejuízo), **média** (errado, mas tem contorno ou afeta poucos casos), **baixa** (incômodo,
sem prejuízo).

---

## Exemplo preenchido (de outro sistema: o MatriculaJá, das aulas)

> Só para mostrar o nível de detalhe esperado. Não é um defeito da Pizzaria.

### DEF-00: turma com vagas esgotadas aceita mais uma matrícula

| Campo | Preenchimento |
| --- | --- |
| Item da checklist | na Pizzaria, o código do item (ex.: A1) |
| Teste que expõe | `tests/integracao/matriculas.test.js`, "recusa matrícula em turma cheia" |
| Regra violada | RN-1 |
| Passos para reproduzir | 1. Criar uma turma com `vagas_totais = 2`. 2. Matricular dois alunos (`POST /matriculas`, os dois recebem `201`). 3. Matricular um terceiro aluno na mesma turma. |
| Resultado esperado | `409` com a mensagem `Turma sem vaga disponível`, e a turma continua com 2 vagas ocupadas (RN-1: só aceita se `vagas_ocupadas < vagas_totais`) |
| Resultado obtido | `201`: a matrícula foi criada e a turma ficou com 3 vagas ocupadas de 2 |
| Evidência | `expected 201 to be 409` no `npm test`; `GET /turmas/7` devolve `{ "vagas_totais": 2, "vagas_ocupadas": 3 }` |
| Severidade | **alta**: fluxo principal (matrícula) errado; a turma fica com mais alunos que lugares, e alguém vai ser desmatriculado depois |

---

## DEF-01: <título curto: o que está errado, onde>

| Campo | Preenchimento |
| --- | --- |
| Item da checklist | <ex.: A1> |
| Teste que expõe | <arquivo e nome do teste> |
| Regra violada | <ex.: R2> |
| Passos para reproduzir | 1. … 2. … 3. … |
| Resultado esperado | <o que a regra manda> |
| Resultado obtido | <o que o app fez> |
| Evidência | <saída do teste, print ou resposta da API> |
| Severidade | <crítica, alta, média ou baixa> e por quê |
