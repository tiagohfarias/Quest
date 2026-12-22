# Quest

Quiz competitivo em português. É uma página estática em `jogo/`, com HTML, CSS e JavaScript puros, sem build.
Tudo roda no navegador: os adversários são simulados e o progresso fica no `localStorage` (chave `quest:v1`).

## Rodar (na raiz do projeto)

- `python -m http.server 8000 -d jogo`: http://localhost:8000, para o uso normal.
- `python serve_https.py`: https://localhost:8443, só para o login do Facebook; exige certificado em `.certs/`.

## Regras críticas

- **Cache:** ao alterar um `.js` ou `.css`, troque o `?v=` dele em `jogo/index.html`. Nunca deixe o `?v=` vazio.
- **Nunca commitar:** `.certs/`, `.wrangler/` e `_skills_origem/`.
- **Antes do deploy:** remova `jogo/js/conta-teste.js` e a linha dele em `jogo/index.html`.
- **Nomes internos:** o texto visível diz "Quests", mas mantenha a rota `#/topicos`, a pasta `js/topicos/` e `D.TOPICS`. Não renomeie.

## Visual

- Cor de quest só para quest, azul (`--marca`) na interface, amarelo (`--zap`) só para jogar e vencer.
- Base sólida só no que se toca. Na partida, os pontos no topo já mostram quem ganha: sem placar por rodada.
- Nada de atividade social inventada. Os rivais são robôs só durante o desenvolvimento; no futuro serão pessoas.
- Nos textos do jogo, diga "rivais", não "robôs" (exceção: o Robô de Treino do modo visitante). Na entrada, não cite o número de quests.
- Antes de abrir ao público sem rivais reais, avise de novo no jogo que eles são simulados.
- A frase da entrada, "Jogue, aprenda e evolua a cada pergunta.", fica.

## Onde consultar (só quando necessário)

- `PROGRESSO.md`: estado atual e pendências.
- `NOMES-QUESTS.md`: tabela de nomes das quests.
- `docs/IDEIAS.md`: ideias para o futuro.
- `docs/HISTORICO.md`: o que já foi feito. É longo: busque pela seção em vez de ler inteiro.
