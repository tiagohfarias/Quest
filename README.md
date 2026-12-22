# Quest

Jogo de quiz competitivo 1x1, feito em HTML, CSS e JavaScript puro, sem instalação.

## Como rodar

1. Instale o [Python 3](https://www.python.org/downloads/) (se ainda não tiver).
2. Baixe o projeto:

   ```
   git clone https://github.com/tiagohfarias/Quest.git
   cd Quest/jogo
   ```

3. Suba um servidor local dentro da pasta `jogo`:

   ```
   python -m http.server 8000
   ```

4. Abra no navegador: http://localhost:8000

O jogo precisa ser aberto por `localhost` (não clicando direto no `index.html`), senão o navegador bloqueia partes como a proteção de senha.

## O que tem aqui

- `jogo/` — o jogo completo (HTML, CSS, JS, fontes, bandeiras e ícones). Detalhes em `jogo/LEIA-ME.md`.
- `PROGRESSO.md` — estado atual e pendências.
- `docs/HISTORICO.md` — histórico do que já foi feito.
- `docs/IDEIAS.md` — ideias para o futuro.
- `NOMES-QUESTS.md` — nomes dos tópicos.
- `Especificação ... .pdf` — especificação original de interface.
- `serve_https.py` — servidor https em `localhost:8443` (só necessário para testar o login do Facebook; precisa de um certificado próprio em `.certs/`, que não vai para o GitHub).
- `wrangler.jsonc` — configuração para publicar no Cloudflare.
- `.claude/skills/` — skills de design usadas com o Claude.

## Conta de teste

Rodando em `localhost`, a tela de entrada mostra "Entrar com a conta de teste". Os dados ficam em `jogo/js/conta-teste.js`.
