# Quest

Quiz competitivo em português. É uma página estática em `jogo/`, com HTML, CSS e JavaScript puros, sem build.
Tudo roda no navegador: os adversários são simulados e o progresso fica no `localStorage` (chave `quest:v1`).

## Rodar

Na raiz do projeto:

- `python serve_https.py`: https://localhost:8443. Necessário para o login do Facebook; precisa do certificado em `.certs/`.
- `python -m http.server 8000 -d jogo`: http://localhost:8000. Serve para todo o resto.

## Regras críticas

- **Cache:** ao alterar um `.js` ou `.css`, troque o `?v=` dele em `jogo/index.html`. Nunca deixe o `?v=` vazio.
- **Nunca commitar:** `.certs/`, `.wrangler/` e `_skills_origem/`.
- **Antes do deploy:** remova `jogo/js/conta-teste.js` e a linha dele em `jogo/index.html`.
- **Nomes internos:** o texto visível diz "Quests", mas mantenha a rota `#/topicos`, a pasta `js/topicos/` e `D.TOPICS`. Não renomeie.

## Onde consultar (só quando necessário)

- Estado atual e pendências ficam em `PROGRESSO.md`; a tabela de nomes das quests fica em `NOMES-QUESTS.md`.
- O histórico do que já foi feito fica em `docs/HISTORICO.md`. É longo: busque pela seção em vez de ler inteiro.
