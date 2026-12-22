# Quest — quiz competitivo 1x1

Abra o arquivo `index.html` em qualquer navegador moderno (Chrome, Edge, Firefox). Não precisa instalar nada nem ter internet: fontes, ícones e bandeiras já estão dentro da pasta.

## O que já funciona

- **Primeira abertura:** nome, país, escolha de pelo menos 3 tópicos (agrupados por categoria) e sugestões de rivais para seguir.
- **215 tópicos** em 16 categorias (Filmes e TV, Música, Esportes, Ciência, Natureza e Animais, Tecnologia, Geografia, Brasil, Games, Arte e Cultura, Livros e Literatura, Idiomas, Estilo de vida, Comida e Bebida, História e Conhecimentos gerais), cada um com cor e ícone próprios e seis títulos temáticos por faixa de nível.
- **Partida 1x1:** sorteio do rival, confronto, 7 perguntas de 10 segundos, pontos por velocidade (até 20) e última pergunta em dobro.
- **Resultado:** placar, revanche, outro rival ou outra quest, XP e a revisão das perguntas que você errou.
- **Progressão:** nível e título por tópico, nível geral, conquistas e estatísticas.
- **Rivais:** ranking (Seguidos, País, Mundo), perfil com o seu retrospecto contra cada um, desafios e chat com respostas prontas. O histórico de partidas aparece no Início, no perfil e em cada quest.
- **Extras:** busca de quests e rivais, sugestão de perguntas (guardada no navegador), ajustes de perfil, som e avisos.
- **Atalhos:** teclas 1 a 4 respondem; Esc sai da partida.

## Jogar sem conta

O botão "Jogar sem conta" abre o modo visitante: uma prévia do jogo contra o Robô de Treino, sem e-mail. Dá para jogar em todos os tópicos e ver rankings, mas nada fica salvo, e perfis, mensagens, avisos e ajustes pedem uma conta. O botão "Criar conta" sai do modo visitante.

## Conta

O cadastro pede nome, e-mail, senha, data de nascimento (13 anos ou mais) e país, com todos os 193 países da ONU e mais sete territórios. Cada jogador recebe um ID de 8 dígitos, que aparece no perfil e serve para buscar ou entrar (e-mail ou ID + senha). Também dá para criar a conta com Google ou Facebook, e aí não precisa de senha. Em Ajustes dá para trocar a senha e sair; ao voltar, o jogo pede para entrar. A senha nunca é guardada: fica só um hash PBKDF2-SHA256 com sal. Sem servidor, a conta existe só no navegador em que foi criada e não há como recuperar a senha por e-mail.

## Login com Google e Facebook

Os botões "Continuar com o Google" e "Continuar com Facebook" aparecem na primeira tela assim que você colar os IDs em `js/auth-config.js` (o próprio arquivo explica onde conseguir cada um). Eles preenchem nome, e-mail e foto do perfil. Para os dois funcionarem, abra o jogo em **https://localhost:8443** rodando `python serve_https.py` na pasta Quest. O Facebook só aceita login em páginas https. O certificado é local e autoassinado, então o navegador avisa na primeira vez: clique em "Avançado" e depois em "Continuar para localhost". Sem servidor, o token não é conferido.

## Perguntas

- Cerca de 17.900 perguntas (de 12 a mais de 200 por tópico). Os tópicos ficam em `js/data.js` e nos lotes de `js/topicos/`; as perguntas extras, em `js/perguntas/`. Em cada partida, no máximo uma pergunta tem a resposta certa como a mais comprida (`equilibra()` em `js/core.js`).
- Capitais do Mundo, Bandeiras (com imagem) e Matemática Rápida são geradas na hora, então nunca se repetem do mesmo jeito.
- Para adicionar perguntas, edite `js/data.js`: cada linha é `['pergunta', 'certa', 'errada', 'errada', 'errada']`. Para mostrar uma imagem, acrescente `{ img, alt, credito }` no fim da linha.
- Para criar um tópico novo: acrescente-o em `TOPICS` e as perguntas em `Q` (`js/data.js`) e o ícone Phosphor "-fill" em `js/icons.js`.

## O que é simulado

Tudo roda no navegador, sem servidor. Os adversários são 42 robôs com nome, nível de habilidade, país e tópicos preferidos; os textos do jogo dizem só "rivais". O progresso fica salvo no próprio navegador (localStorage). Partidas online de verdade entre pessoas e login conferido precisam de um servidor (por exemplo Node.js com WebSocket, ou Firebase/Supabase) — a estrutura do código já separa os dados (`data.js`, `social.js`) para facilitar essa troca.

## Arquivos

- `index.html` — página única
- `css/styles.css` — visual (cores, tipografia, componentes, animações)
- `js/data.js` — tópicos, títulos, perguntas e jogadores
- `js/topicos/` — tópicos extras em lotes (`registrar.js` define o formato; cada `lote-N.js` chama `QTOPICOS([...])`)
- `js/icons-extra.js` — ícones Phosphor dos tópicos novos
- `js/core.js` — estado salvo, XP/níveis, geração de perguntas, sons
- `js/social.js` — respostas prontas do chat
- `js/screens.js` — telas
- `js/match.js` — a partida
- `js/app.js` — menu e navegação

Créditos: ícones [Phosphor](https://phosphoricons.com) (MIT), bandeiras [flag-icons](https://flagicons.lipis.dev) (MIT), fontes Archivo, Unbounded e OpenDyslexic (OFL).
