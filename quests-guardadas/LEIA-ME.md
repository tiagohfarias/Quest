# Quests guardadas

519 quests que saíram do jogo em 22/12/2026, com todas as perguntas (9.855). Esta pasta fica fora de `jogo/`, então nada daqui é carregado nem publicado.

- Um arquivo por categoria, no mesmo formato dos lotes do jogo.
- `repetidas.js`: 622 perguntas quase iguais a outra que já estava na quest que as recebeu.

## Trazer uma quest de volta

1. Recorte o bloco `{ id: '...', ... }` do arquivo da categoria.
2. Cole dentro do `QTOPICOS([...])` de um lote em `jogo/js/topicos/`.
3. Troque o `?v=` desse lote em `jogo/index.html`.

O ícone já está em `jogo/js/icons-extra.js`, e quem tinha XP nela continua com ele.

O jogo completo de antes, com as 1.004 quests, está no branch `backup/1004-quests`.
