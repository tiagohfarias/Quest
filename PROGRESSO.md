# Quest — estado atual e pendências

Ao concluir uma pendência, tire-a daqui e registre o que foi feito no fim de `docs/HISTORICO.md`.

## Estado atual (22/12/2026)

- 1.004 quests em 16 categorias e cerca de 28.400 perguntas.
- Funcionam: partida 1x1 contra robôs, histórico de partidas, modo visitante, conta local, 249 idiomas (tradução automática), modo escuro e acessibilidade.
- Sem servidor e sem deploy: a conta existe só no navegador em que foi criada.

## Pendências

### Mais perguntas por quest (pausado em 17/12/2026)

- Meta: 100 ou mais por quest. 170 quests já têm arquivo extra ligado no `index.html`.
- Formato: `jogo/js/perguntas/<id>.js` com `QMAIS('<id>', [...])`, e a tag dele no `index.html`.
- Próximas, nesta ordem: gospel, michaeljackson, queen, divaspop, opera, anos80, anos2000, tropicalia, blues e as demais.

### Respostas certas compridas demais

- Em 36% das perguntas a resposta certa é a mais longa. A partida já limita isso a uma por jogo; falta reescrever as alternativas. Piores: seguranca, expressoes, jardinagem, peconhentos, mexicana.

### Login

- Testar Google e Facebook de ponta a ponta em https://localhost:8443.
- Login real com servidor: recuperar senha por e-mail, conferir os tokens e entrar de outro aparelho. Sugestão: Cloudflare Workers + D1, ou Firebase/Supabase.
- Abrir a todos: os dois pedem política de privacidade e endereço público; o Facebook, também ícone 1024×1024 e categoria. Até lá, só testadores cadastrados.

### Deploy no Cloudflare

- Se abrir ao público antes de ter rivais reais, avisar no jogo que eles são simulados.
- Conferir o nome em `wrangler.jsonc`: está `uest`, provável erro de digitação.
- Trocar o tradutor de `js/idioma.js`, que usa um endpoint não oficial do Google. Opções: API paga ou textos traduzidos à mão.
