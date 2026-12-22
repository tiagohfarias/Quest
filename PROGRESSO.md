# Quest — estado atual e pendências

Estado do jogo em 17/12/2026. O que já foi feito, com detalhes, está em `docs/HISTORICO.md`.
Ao concluir uma pendência, tire-a daqui e registre o que foi feito no fim do histórico.

## Estado atual

- 1.004 quests em 16 categorias e cerca de 28.300 perguntas.
- Funcionam: partida 1x1 contra jogadores simulados, modo visitante, conta local, 249 idiomas (tradução automática), modo escuro e painel de acessibilidade.
- Código em https://github.com/tiagohfarias/Quest (privado, branch `main`).
- Sem servidor e sem deploy: a conta existe só no navegador em que foi criada.

## Pendências

### Mais perguntas por quest (pausado em 17/12/2026)

- Meta: 100 ou mais perguntas em cada quest. 169 quests já têm arquivo extra ligado no `index.html`.
- Formato: um arquivo `jogo/js/perguntas/<id>.js` por quest, com `QMAIS('<id>', [...])`, e a tag dele no `index.html`.
- **`eletronica.js`:** escrito (101 perguntas), mas não validado nem ligado. Falta revisar as respostas, rodar a validação e incluir a tag.
- Próximas, nesta ordem: gospel, michaeljackson, queen, divaspop, opera, anos80, anos2000, tropicalia, blues e as demais.

### Login

- Testar Google e Facebook de ponta a ponta em https://localhost:8443.
- Login real com servidor: recuperar senha por e-mail, conferir os tokens e entrar de outro aparelho. Caminho sugerido: Cloudflare Workers + D1, ou Firebase/Supabase.
- Liberar para todo mundo: os dois pedem política de privacidade e o endereço público do jogo. O Facebook também pede ícone 1024×1024 e categoria. Até lá, só entram testadores cadastrados.

### Deploy no Cloudflare

- Remover `jogo/js/conta-teste.js` e a linha dele no `index.html`.
- Conferir o nome em `wrangler.jsonc`: está `uest`, provável erro de digitação.
- Trocar o tradutor: o endpoint gratuito do Google usado em `js/idioma.js` não é oficial. Opções: API paga ou textos traduzidos à mão.

## Ideias

- Novos modos: verdadeiro ou falso, 2v2 em equipe.
- Levar o XP do visitante para a conta quando ele se cadastrar.
- Exportar e importar o progresso por código ou arquivo, sem servidor.
- Usar os 142 países novos nos quizzes de Capitais e Bandeiras.
- Mais quests: seguir de `lote-85.js`, conferindo antes se o nome já existe.
