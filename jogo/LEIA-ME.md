# Quest — quiz competitivo 1x1

Abra o arquivo `index.html` em qualquer navegador moderno (Chrome, Edge, Firefox). Não precisa instalar nada nem ter internet: fontes, ícones e bandeiras já estão dentro da pasta.

## O que já funciona

- **Primeira abertura:** nome, país, escolha de pelo menos 3 tópicos (agrupados por categoria) e sugestões de jogadores para seguir.
- **1004 tópicos** em 16 categorias (Filmes e TV, Música, Esportes, Ciência, Natureza e Animais, Tecnologia, Geografia, Brasil, Games, Arte e Cultura, Livros e Literatura, Idiomas, Estilo de vida, Comida e Bebida, História e Conhecimentos gerais), cada um com cor e ícone próprios e seis títulos temáticos por faixa de nível.
- **Partida 1x1:** busca de oponente, tela de confronto com "VS", 7 perguntas de 10 segundos, pontos por velocidade (até 20), última pergunta em dobro, resposta afundada até a revelação (o placar só sobe nela), verde/vermelho na resposta e a escolha do rival marcada, transição com os pontos da rodada.
- **Resultado:** vitória, derrota ou empate, XP com barra enchendo, subida de nível e de título, revanche, seguir, conversar e jogar de novo.
- **Progressão:** nível e título por tópico, nível geral, conquistas e estatísticas.
- **Social:** rankings (Amigos, País, Mundo), feed do início e de cada tópico com posts, curtidas e comentários, perfis com seguir/desafiar/mensagem, chat, notificações (desafios, seguidores, mensagens).
- **Extras:** busca de tópicos e jogadores, sugestão de perguntas, ajustes de perfil, som e notificações.
- **Atalhos:** teclas 1 a 4 respondem; Esc sai da partida.

## Jogar sem conta

O botão "Jogar sem conta" abre o modo visitante: uma prévia do jogo contra o Robô de Treino, sem e-mail. Dá para jogar em todos os tópicos e ver rankings e feed, mas nada fica salvo, e perfis, mensagens, notificações e ajustes pedem uma conta. O botão "Criar conta" sai do modo visitante.

## Conta

O cadastro pede nome, e-mail, senha, data de nascimento (13 anos ou mais) e país, com todos os 193 países da ONU e mais sete territórios. Cada jogador recebe um ID de 8 dígitos, que aparece no perfil e serve para buscar ou entrar (e-mail ou ID + senha). Também dá para criar a conta com Google ou Facebook, e aí não precisa de senha. Em Ajustes dá para trocar a senha e sair; ao voltar, o jogo pede para entrar. A senha nunca é guardada: fica só um hash PBKDF2-SHA256 com sal. Sem servidor, a conta existe só no navegador em que foi criada e não há como recuperar a senha por e-mail.

## Login com Google e Facebook

Os botões "Continuar com o Google" e "Continuar com Facebook" aparecem na primeira tela assim que você colar os IDs em `js/auth-config.js` (o próprio arquivo explica onde conseguir cada um). Eles preenchem nome, e-mail e foto do perfil. Para os dois funcionarem, abra o jogo em **https://localhost:8443** rodando `python serve_https.py` na pasta Quest. O Facebook só aceita login em páginas https. O certificado é local e autoassinado, então o navegador avisa na primeira vez: clique em "Avançado" e depois em "Continuar para localhost". Sem servidor, o token não é conferido.

## Perguntas

- 12.486 perguntas escritas à mão (10 a 15 por tópico). Os tópicos mais novos ficam em `js/topicos/lote-1.js` a `lote-84.js`. A tela Tópicos mostra 12 por categoria com "Ver mais".
- Capitais do Mundo, Bandeiras (com imagem) e Matemática Rápida são geradas na hora, então nunca se repetem do mesmo jeito.
- Para adicionar perguntas, edite `js/data.js`: cada linha é `['pergunta', 'certa', 'errada', 'errada', 'errada']`.
- Para criar um tópico novo: acrescente-o em `TOPICS` e as perguntas em `Q` (`js/data.js`), duas frases em `TOPIC_LINES` (`js/social.js`) e o ícone Phosphor "-fill" em `js/icons.js`.

## O que é simulado

Tudo roda no navegador, sem servidor. Os adversários são 42 jogadores fictícios controlados pelo jogo, cada um com nível de habilidade, país e tópicos preferidos. O progresso fica salvo no próprio navegador (localStorage). Partidas online de verdade entre pessoas, login por rede social e um feed compartilhado precisam de um servidor (por exemplo Node.js com WebSocket, ou Firebase/Supabase) — a estrutura do código já separa os dados (`data.js`, `social.js`) para facilitar essa troca.

## Arquivos

- `index.html` — página única
- `css/styles.css` — visual (cores, tipografia, componentes, animações)
- `js/data.js` — tópicos, títulos, perguntas e jogadores
- `js/topicos/` — tópicos extras em lotes (`registrar.js` define o formato; cada `lote-N.js` chama `QTOPICOS([...])`)
- `js/icons-extra.js` — ícones Phosphor dos tópicos novos
- `js/core.js` — estado salvo, XP/níveis, geração de perguntas, sons
- `js/social.js` — posts, comentários e respostas do chat
- `js/screens.js` — telas
- `js/match.js` — a partida
- `js/app.js` — menu e navegação

Créditos: ícones [Phosphor](https://phosphoricons.com) (MIT), bandeiras [flag-icons](https://flagicons.lipis.dev) (MIT), fontes Unbounded e Figtree (OFL).
