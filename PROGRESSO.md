# Quest — estado atual e pendências

Ao concluir uma pendência, tire-a daqui e registre o que foi feito no fim de `docs/HISTORICO.md`.

## Estado atual (22/12/2026)

- 215 quests em 16 categorias e cerca de 19.300 perguntas. Eram 1.004: a redução está explicada em `docs/ANALISE-QUESTS.md`, e as 519 retiradas estão em `quests-guardadas/`.
- Funcionam: partida 1x1 contra robôs, histórico de partidas, modo visitante, conta local, 249 idiomas (tradução automática), modo escuro e acessibilidade.
- Sem servidor e sem deploy: a conta existe só no navegador em que foi criada.

## Pendências

### Mais perguntas por quest

- Meta: 100 ou mais por quest, com imagens. 113 das 215 já chegaram lá; 77 ainda têm só 12.
- Formato: `jogo/js/perguntas/<id>.js` com `QMAIS('<id>', [...])`, e a tag dele no `index.html`.
- Próximas: a primeira leva está em `docs/ANALISE-QUESTS.md`, na seção "Por onde começar a encher".
- Perguntas com imagem: o formato está em `js/topicos/registrar.js`. Já usam: Bandeiras e Trânsito e Placas.
- Capitais ainda sorteia só 56 países: falta escrever a capital dos outros em `js/data.js`.
- "Free Fire e Battle Royale" ainda tem poucas perguntas de Free Fire.
- Pokémon já tem 1.508, todas em texto: os desenhos dos Pokémon têm direitos autorais, e falta decidir se o jogo vai usá-los.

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
