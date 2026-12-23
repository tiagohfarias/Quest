> **Registro histórico.** Cópia integral do `PROGRESSO.md` como estava em 17/12/2026, com o que foi feito depois acrescentado no fim. Pode ter informação superada: o estado atual e as pendências ficam em `PROGRESSO.md`. Não precisa ser lido por inteiro; busque pelo título da seção.

---

# Quest — progresso

Atualizado em 17/12/2026. Resume o que já foi feito no jogo e o que ficou pendente, para continuar numa sessão nova.

## O projeto

- **Quest** é um quiz competitivo. O jogo é uma página estática em `jogo/` (HTML, CSS e JavaScript puros, sem build) e tudo roda no navegador: os adversários são 42 jogadores simulados e o progresso fica no `localStorage` (chave `quest:v1`).
- A especificação original está no PDF da raiz: *Especificação de interface e funcionalidades jogo de quiz competitivo 1x1.pdf*.
- `jogo/LEIA-ME.md` descreve o jogo, as perguntas e a parte de conta e login.
- `wrangler.jsonc` aponta os assets para `jogo/`, para um futuro deploy no Cloudflare. O deploy ainda não foi feito.
- **GitHub (17/12/2026):** o projeto está em https://github.com/tiagohfarias/Quest (privado, conta tiagohfarias, branch `main`). Baixar com `git clone https://github.com/tiagohfarias/Quest.git`. Ficam fora do repositório (`.gitignore`): `.certs/` (chave do certificado), `.wrangler/` (cache com dados da conta Cloudflare) e `_skills_origem/`. Ele foi criado como `quest-jogo` e depois renomeado para `Quest` na conta (o link antigo redireciona). Para enviar mudanças: `git add -A`, `git commit -m "..."`, `git push`.
- A ideia do jogo é ter vários modos (1x1, verdadeiro ou falso, 2v2 em equipe...). O foco é **aprender**, e não só premiar quem já sabe.

## Como rodar

| Endereço | Comando | Para quê |
|---|---|---|
| **https://localhost:8443** | `python serve_https.py` (na pasta Quest) | Endereço principal. Necessário para o login do Facebook, que só aceita https |
| http://localhost:8000 | `python -m http.server 8000 -d jogo` | Tudo, menos o login do Facebook |

- As duas configurações estão em `.claude/launch.json` (`quest-https` e `quest`).
- O certificado é autoassinado, fica em `.certs/` (que está no `.gitignore`) e vale até 2029. Na primeira visita o navegador avisa: clique em "Avançado" e depois em "Continuar para localhost".
- O navegador do Paulo é o **Brave**. Em 16/12/2026 o 8443 deu erro de certificado lá; o jogo foi aberto em http://localhost:8000. Os servidores rodam enquanto a sessão do Claude estiver aberta; se cair, rode de novo os comandos acima.
- Depois de mudar um arquivo, recarregue com Ctrl+Shift+R. O navegador costuma guardar o JS antigo em cache.

## O que foi feito

### 1. Login com Google e Facebook
- `js/auth-config.js` guarda os IDs públicos (não são segredos):
  - Google, client ID: `856266783097-jjfn03u7uoqpspl0c4vfrkmoba9a1jo3.apps.googleusercontent.com`
  - Facebook, App ID: `1742902867218608`
- `js/auth.js` cuida do login:
  - **Google:** usa o fluxo de token do Google Identity Services, com botão próprio e pop-up, e lê nome, e-mail e foto em `/userinfo`.
  - **Facebook:** usa o SDK JS, com `FB.login` e depois `/me`.
  - Os dois SDKs são pré-carregados quando a tela abre, para o pop-up não ser bloqueado.
- **Botões:** os dois têm o mesmo estilo (classes `.btn.gg`, branco com o "G" colorido, e `.btn.fb`, azul). Só aparecem quando há um ID configurado e a página está em http(s).
- **Google Cloud** (projeto "Quest", na conta Google do Tiago; o ID do projeto e o e-mail ficam fora do repositório):
  - O consentimento OAuth está como Externo, em **modo de teste**, com a própria conta como usuária de teste.
  - As origens autorizadas são `http://localhost:8000` e `https://localhost:8443`.
  - A chave secreta do cliente não foi guardada. O login pelo navegador não usa.
- **Meta for Developers** (app "Quest"):
  - Caso de uso "Login do Facebook", com a permissão `email` adicionada.
  - Login com o SDK JS ativado. Domínios do SDK: `https://localhost:8000/` e `https://localhost:8443/`. Domínio do app: `localhost`. URL do site: `https://localhost:8443/`.
  - O app **não está publicado**, então só o dono entra.

### 2. Conta (cadastro e entrar)
- **Cadastro:** a primeira etapa do onboarding virou "Crie sua conta" (`js/screens.js`, `screens.onboarding`).
  - Campos: **Nome** (o que todos veem), **E-mail** (obrigatório), **Senha**, **Data de nascimento** (13 anos ou mais) e **País**.
  - Só a senha tem texto de ajuda: "Pelo menos 8 caracteres, com letras e números". Ela também tem o botão "Mostrar" e um medidor de força.
  - Com Google ou Facebook, nome, e-mail e foto vêm da conta e não há senha.
- **ID do jogador:** cada jogador tem um ID público de 8 dígitos.
  - O seu fica em `S.me.code` e `S.account.code`. O dos bots é fixo, gerado por `Q.playerCode(id)` em `core.js`.
  - O ID aparece no perfil ("ID 1102 5619"). A busca de Tópicos encontra jogadores pelo nome ou pelo ID.
- **Módulo de conta** (`js/account.js`, `Q.account`):
  - Validações dos campos.
  - A senha é guardada só como hash **PBKDF2-SHA256** com 210 mil iterações e sal. O texto da senha nunca é salvo.
  - Sessão na chave `quest:session` do `localStorage`.
  - Entrar com e-mail ou ID e senha, trocar a senha, e uma migração que dá um ID às contas antigas que tinham @usuário.
- **Tela "Entrar"** (`screens.login`):
  - Aparece quando a conta existe mas a pessoa saiu. O login social só é oferecido se a conta foi criada assim.
  - "Esqueceu a senha?" explica que, sem servidor, o único jeito é criar uma conta nova, o que apaga o progresso.
- **"Já tem uma conta? Entrar"** no fim do cadastro (15/12/2026): abre uma tela de login. Se a conta existe neste navegador, o jogo já abre direto em "Bem-vindo de volta". Se não existe, a tela avisa que a conta fica só no navegador e no endereço em que foi criada e sugere o outro endereço (8000 ↔ 8443). Função `loginElsewhere` em `screens.js`.
- **Ajustes:** mostram ID, e-mail e forma de login, mais "Trocar senha", "Sair" (mantém o progresso) e "Apagar conta e progresso".

### 3. Países
- `data.js` tem **200 países**: os 193 da ONU mais Vaticano, Palestina, Kosovo, Taiwan, Hong Kong, Macau e Porto Rico, com nomes em pt-BR.
- Os 58 países originais têm capital e região. Os 142 novos têm só o nome e ficam **fora** dos quizzes de Capitais e Bandeiras, que continuam com os 58.
- As 142 bandeiras novas estão em `jogo/assets/flags/*.svg` (flag-icons 7.8.0, MIT) e são registradas no fim de `js/flags.js`.

### 4. Texto da tela inicial
- A frase abaixo do logo agora é **"Jogue, aprenda e evolua a cada pergunta."**. Substituiu "Sete perguntas. Um rival...", que só fazia sentido para o modo 1x1.

### 5. Mais tópicos e categorias (15/12/2026)
- De 18 para **38 tópicos** e de 7 para **11 categorias**. Categorias novas: Tecnologia, Arte e Cultura, Idiomas e Estilo de vida.
- Tópicos novos (15 perguntas cada, 300 no total): Séries, Novelas, Desenhos Animados, Música Clássica, Fórmula 1, Basquete, Tênis, Dinossauros, Química, Tecnologia e Internet, Invenções, Maravilhas do Mundo, Artes Visuais, Arquitetura, Língua Portuguesa, Inglês, Moda, Carros, Filosofia e Economia e Dinheiro.
- Cada um tem cor, ícone Phosphor (19 ícones novos em `js/icons.js`), seis títulos e duas frases para o feed (`TOPIC_LINES` em `js/social.js`).
- 10 jogadores simulados novos, fãs dos tópicos novos (agora são 42).
- A tela "Do que você manja?" agora mostra os tópicos agrupados por categoria, e o botão de continuar fica fixo no rodapé.

### 6. Modo visitante (jogar sem conta) (15/12/2026)
- Botão **"Jogar sem conta"** no fim do cadastro, na tela "Entrar" e em "Bem-vindo de volta".
- **Nada fica salvo:** o estado do visitante fica só na memória (`Q.isGuest()`, chave `quest:guest` no `sessionStorage`) e `Q.save()` não grava nada. Uma conta que já exista no navegador não é tocada. Ao fechar a aba, tudo recomeça.
- **Adversário:** sempre o **Robô de Treino** (`playerById.robo` em `core.js`), que fica fora de rankings, buscas e feed. A partida é a mesma de sempre (7 perguntas, tempo, pontos, última em dobro), sem nível nem título no robô.
- **Início de demonstração:** partida rápida contra o robô, "Como funciona uma partida" em 4 passos, tópicos para testar e uma comparação entre visitante e conta.
- **Limites:** o menu mostra só Início e Tópicos. Perfis, Mensagens, Notificações, Sugerir pergunta e Ajustes mostram "só com uma conta". O feed é só leitura (sem postar, curtir ou comentar) e não dá para seguir tópicos. O resultado da partida tem "Jogar de novo", "Outro tópico" e "Criar conta", sem seguir nem conversar.
- Um aviso fixo no topo e o botão "Criar conta" na barra saem do modo visitante (`Q.app.leaveGuest()`).
- **Correção:** a Matemática Rápida às vezes gerava menos de 7 contas (descartava as repetidas) e a partida travava na última pergunta. Agora gera contas de sobra.

### 7. Conta de teste (15/12/2026)
- Botão **"Entrar com a conta de teste"** no cadastro, em "Entrar" e em "Bem-vindo de volta". Só aparece no computador local (localhost, 127.0.0.1).
- Na primeira vez, cria uma conta pronta neste navegador, já com tópicos e jogadores seguidos. Depois disso, entra nela direto, sem senha.
- Os dados (nome, e-mail, ID e senha) ficam em `jogo/js/conta-teste.js`. Também dá para entrar pelo formulário com esse e-mail e essa senha.
- Se o navegador já tiver outra conta, o botão não aparece, para não apagar essa conta.
- **Antes de publicar o jogo:** apagar `js/conta-teste.js` e a linha dele no `index.html`.

### 8. Cadastro mais fácil (15/12/2026)
- **Data de nascimento digitável** no formato DD/MM/AAAA. As barras entram sozinhas, e o botão de calendário ao lado continua abrindo o seletor (ele preenche o mesmo campo). Datas impossíveis, como 31/02, mostram um aviso.
- **Voltar** e **Pular esta etapa** nas etapas 2 (tópicos) e 3 (pessoas para seguir).
  - Pular os tópicos segue sem escolher nenhum.
  - Pular as pessoas termina o cadastro sem seguir ninguém.
  - Voltar mantém o que já foi preenchido. Na etapa 1 a senha já criada pode ficar em branco.
- **Correção:** ao voltar para uma etapa, os toques nos tópicos contavam em dobro (marcavam e desmarcavam ao mesmo tempo).

### 9. Tela de entrada com Google e Facebook (16/12/2026)
- **Primeira tela nova** (`screens.welcome` em `js/screens.js`), como nos apps: logo, frase, seis ícones de tópicos e o cartão "Crie sua conta ou entre" com **Continuar com Google**, **Continuar com Facebook** e **Continuar com e-mail**. Abaixo: "Já tem uma conta com e-mail? Entrar", a conta de teste (só no localhost) e "Jogar sem conta".
- Frase abaixo do título (pedido do Paulo, 16/12/2026): "Desafie outras pessoas, teste o que você sabe e aprenda algo novo a cada partida." Não cita 1x1, número de tópicos nem tópicos específicos, porque o jogo terá vários modos.
- `app.boot` abre essa tela quando não há conta no navegador (antes abria direto o formulário de cadastro).
- **Google ou Facebook:** o perfil (nome, e-mail, foto) vai para o cadastro já preenchido, com o título "Falta pouco". Só faltam nascimento e país. "Trocar" volta para a tela de entrada.
- **E-mail:** abre o formulário "Crie sua conta", agora sem os botões sociais e com "Voltar" no topo.
- Na tela "Entrar" sem conta neste navegador, Google e Facebook agora seguem para criar a conta, em vez de só avisar que a conta não existe.
- Estilos em `css/styles.css` (bloco "Tela de entrada", no fim).
- Testado em http://localhost:8000: tela, caminho por e-mail e cadastro com perfil social simulado. O pop-up do Google abre com o client ID real; o login de ponta a ponta precisa do clique do próprio Paulo.

### 10. Leva grande de tópicos novos (16/12/2026)
- Pedido do Paulo: o jogo deve passar de **1000 tópicos**. Esta foi a primeira leva grande: de 38 para **146 tópicos** (108 novos, 1.620 perguntas novas, 15 por tópico) e de 11 para **13 categorias** (novas: **Brasil** e **História**).
- **Onde ficam:** `jogo/js/topicos/`. `registrar.js` cria as categorias novas e a função `QTOPICOS([...])`; cada `lote-N.js` (1 a 7) chama essa função com tópicos no formato `{ id, name, cat, color, icon, titles: [6], q: [[pergunta, correta, errada, errada, errada], ...] }`. A primeira alternativa é a correta. Os scripts entram no `index.html` entre `data.js` e `core.js`.
- **Lotes:** 1 Filmes e TV e Música (17), 2 Esportes (9), 3 Ciência (13), 4 Tecnologia, Geografia e Games (22), 5 Arte, Idiomas e Estilo de vida (19), 6 História (14), 7 Conhecimentos gerais e Brasil (14).
- **Ícones:** 105 ícones Phosphor novos em `js/icons-extra.js` (mesma fonte e licença MIT dos outros).
- **Feed:** os tópicos novos não têm frases próprias em `TOPIC_LINES`; `social.js` agora usa as frases genéricas quando o tópico não tem frase própria (antes dava erro).
- **Checagem:** um script conferiu que todo tópico tem 15 perguntas, 4 alternativas diferentes, categoria e ícone válidos, e que nenhuma pergunta nova repete outra do jogo. Perguntas sobre fatos que mudam rápido (campeões atuais, recordes que ainda caem) foram evitadas.
- Testado em http://localhost:8000 no modo visitante: 146 tópicos na tela Tópicos, categorias novas com ícones, partida de Beatles funcionando.
- **Plano para chegar a 1000:** mais umas 8 levas de ~100 tópicos. Ideias de tópicos mais específicos: um por país ou região do mundo, por década da música, por grande autor ou obra, por esporte e liga, por estado brasileiro, por área da ciência e por franquia de jogo ou filme. **Antes de passar de uns 300**, vale adaptar as telas: a tela Tópicos e o "Do que você manja?" mostram todos os tópicos de uma vez, e com centenas de tópicos vão precisar de "ver mais" por categoria ou de subcategorias.

### 12. Terceira leva e correção do "só 38 tópicos" (17/12/2026)

- **Problema:** o Paulo via só 38 tópicos no Brave. Os 38 são os do `data.js` original: o Brave estava usando um `index.html` antigo guardado em cache, sem os arquivos de lotes.
- **Correção:** todos os `.js` e `.css` do `index.html` agora levam `?v=2026121701` e o `index.html` tem meta tags de no-cache. O jogo foi aberto em `http://localhost:8000/?v=2026121701#/topicos` e conferido na tela do Brave do Paulo (já com "Ver mais"). **A cada mudança, troque o `?v=` de todos os arquivos** (o script em python que fez isso usa um regex sobre `src`/`href` de `js/` e `css/`).
- **Tópicos novos:** de 297 para **358** (4.734 perguntas). Lotes 17 a 20: raças de cães, dinossauros, baleias, florestas, aracnídeos, Pantanal, aves, pets, cozinhas árabe, chinesa e indiana, pães, cerveja e vinho, vegano, doces brasileiros; clubes (Flamengo, Corinthians, Palmeiras, São Paulo, Santos, Vasco, Grêmio, Inter, Cruzeiro, Atlético-MG, Botafogo, Fluminense), Libertadores, Champions, futebol inglês, Real x Barça, Seleção; MCU, Batman e DC, Jurassic Park, Matrix, Piratas do Caribe, sitcoms, séries de streaming, novelas mexicanas, TV infantil, Silvio Santos, humor brasileiro, Turma da Mônica, Star Wars personagens; Cuba e Caribe, Chile, Colômbia, Grécia, Turquia, Holanda e Bélgica, Suíça e Áustria, Irlanda e Escócia, Escandinávia, Sudeste Asiático, Marrocos, Oceania, Uruguai e Paraguai, Bolívia e Equador, Oriente Médio, estados americanos.

- **Quarta leva (17/12/2026), pedido do Paulo de temas do mundo todo:** de 358 para **439 tópicos** (5.706 perguntas). Lotes 21 a 28: rock clássico, grunge, sertanejo universitário, rap nacional, pop BR, boy bands, grandes compositores, trilhas de filmes, disco, escolas de samba; Pokémon, games de futebol, Fortnite, consoles Nintendo, PlayStation e Xbox, RPGs japoneses, terror, celular, Roblox, eSports, indies; Goiás, MT e MS, Espírito Santo, Maranhão e Piauí, Paraíba e RN, Alagoas e Sergipe, estados do Norte, DF; Google e Microsoft, PC gamer, streaming, exploração espacial, montadoras, grifes, casa, sono, viagens, datas comemorativas; críquete, rúgbi, beisebol, hóquei, MotoGP, maratonas, sumô, artes marciais, WWE, futebol feminino; cozinhas francesa, tailandesa, coreana, peruana, espanhola, grega e turca, africanas, fast food, comida de rua, sobremesas, drinks; mitologias japonesa, hindu, asteca e maia, orixás, chinesa, celta; festas do mundo, Bollywood, musicais, patrimônios da Unesco; literatura latino-americana, russa, portuguesa, Stephen King; mandarim, árabe, russo, Libras; Da Vinci, Van Gogh, Picasso. Versão dos arquivos: `?v=2026121702`.

- **Quinta leva (17/12/2026):** de 439 para **503 tópicos** (6.474 perguntas). Lotes 29 a 34: Napoleão, mongóis, otomanos, Império Britânico, história dos EUA, Revolução Industrial, Mandela, piratas, rainhas, guerras do século XX, Ásia antiga; animais da savana, polares, da Austrália, do fundo do mar, ursos e lobos, sapos, migrações, recifes, aves exóticas, animais da Ásia; animes modernos, princesas Disney, DreamWorks, filmes de ação, anos 80 e 90, cinema clássico, desenhos clássicos, séries britânicas, novelas do mundo, cinema mundial; Nova York, Paris, Londres, Tóquio, Roma, Islândia, Leste Europeu, África Ocidental e Oriental, Venezuela e Guianas, Nepal e vizinhos; estrelas, buracos negros, ossos, sentidos, luz e som, terremotos, vacinas, ecologia, números, química do dia a dia, DNA; recordes, brinquedos, memes, emojis, profissões, lendas urbanas, charadas, desenhos infantis, Natal pelo mundo, Halloween, YouTube. Versão dos arquivos: `?v=2026121703`.

- **Sexta leva (17/12/2026):** de 503 para **573 tópicos** (7.314 perguntas). Lotes 35 a 41: reggaeton, salsa, flamenco/fado/tango, country, Eurovision, J-pop, festivais, instrumentos do mundo, Taylor Swift, hip-hop; The Sims, Call of Duty, Assassin's Creed, corrida, cartas colecionáveis, tabuleiro moderno, RPGs ocidentais, sobrevivência, Tetris, jogos de festa; clássicos ingleses, literatura francesa, americana e latino-americana, poesia do mundo, Agatha Christie, mangás, HQs europeias, best-sellers, grandes escritoras; coreano, grego, hindi, línguas curiosas, escritas; arte japonesa, arte moderna, Frida Kahlo, fotos históricas, arquitetos; gigantes da tecnologia, história da internet, segurança digital, criptomoedas, celulares e apps; etiqueta pelo mundo, organização da casa, ioga, festas e casamentos, psicologia; Messi, Cristiano Ronaldo, Pelé, Jordan e a NBA, Senna e a F1, tênis, Bolt, natação, boxe, ginástica; pizza, sushi, sorvetes, pimentas, cafés da manhã, comidas exóticas, bebidas, chefs, massas, sopas. Versão dos arquivos: `?v=2026121704`.

- **Correção do "Ver mais" no cadastro (17/12/2026):** na etapa "Do que você manja?" do cadastro, o botão "Ver mais N tópicos" não fazia nada. Causa: o CSS `.pick { display: grid }` vencia o atributo `hidden`, então todos os tópicos já apareciam e o botão não mudava nada. Correção: regra `.pick[hidden], .more-btn[hidden] { display: none; }` em `css/styles.css` e o botão agora alterna entre "Ver mais" e "Ver menos" (`js/screens.js`). Também entrou o lote 42 (Alexandre, Cruzadas, pestes, Titanic, exploradores, presidentes dos EUA, Gandhi, direitos civis, URSS, Pérsia): **583 tópicos**. Versão `?v=2026121705`.

- **Sétima leva (17/12/2026):** de 583 para **655 tópicos** (8.298 perguntas). Lotes 43 a 49: cobras, grandes felinos, insetos, árvores, flores, desertos, cavernas, cachoeiras e lagos, golfinhos e pinguins, ilhas paradisíacas; Piauí, Rio Grande do Norte, Sergipe, Tocantins, Mato Grosso do Sul, Pará, capoeira, gírias, praias e cidades históricas; Vietnã, Indonésia, Filipinas, Dubai, Oriente Médio, Paraguai, Equador, Caribe, América Central, Áustria e Bélgica, Singapura; Round 6, Wandinha, The Walking Dead, Grey's Anatomy, The Crown, Bridgerton, Dark, Peaky Blinders, Avatar, Toy Story, Frozen; evolução, eletricidade, átomos, Marte, Lua, eclipses, mulheres na ciência, história da medicina, tecnologia antiga, NASA; Xbox, God of War, The Last of Us, Elden Ring, Animal Crossing, Kirby e Donkey Kong, Crash e Spyro, Resident Evil, streamers, clássicos do PC; mágica, parques de diversão, cores, invenções por acidente, mascotes de Copa, superstições, horóscopo chinês, trens, provérbios, trânsito. Versão `?v=2026121706`.

- **Oitava leva (17/12/2026):** de 655 para **745 tópicos** (9.378 perguntas). Lotes 50 a 58: Elvis, Madonna, Beyoncé, BTS, Adele, Shakira, Lady Gaga, Elton John, Rolling Stones e Pink Floyd, Anitta; Maradona, Ronaldo e Ronaldinho, Neymar, Zidane e Mbappé, handebol, pingue-pongue e badminton, UFC, estádios, hipismo, esportes radicais; Michelangelo, pinturas famosas, balé, artesanato do mundo, Sherlock Holmes, livros infantis, Dom Quixote, monstros da literatura, palavras intraduzíveis e de outras línguas; elefantes, corujas, aranhas, tartarugas, fazenda, morcegos, crocodilos, papagaios, recordes animais, peixes de aquário; reinos africanos, Bizâncio, czares, faraós, Guerra Civil Americana, arranha-céus, pontes e canais, navios, invenções da casa, gadgets; perfumes, cabelos, joias, tênis, camping, hotéis, bebês e família, escolas pelo mundo, gírias da internet, hobbies; português de Portugal, inglês britânico x americano, falsos amigos, trava-línguas, nomes dos países, Júlio Verne, Jorge Amado e Clarice, autores brasileiros, Kafka e Orwell, fantasia; fungos, coração e sangue, minerais, vida fora da Terra, imunidade, mistérios do mundo, códigos e espiões, relógios e fusos, reis de hoje, feriados do mundo; cozinhas portuguesa, alemã, argentina, britânica, nordestina, mineira, caribenha, frutos do mar, legumes e molhos. Versão `?v=2026121707`.

- **Nona leva (17/12/2026):** de 745 para **765 tópicos** (9.618 perguntas). Lote 59 (cidades): Barcelona, Berlim, Amsterdã, Los Angeles, Las Vegas, Buenos Aires, Cidade do México, Hong Kong e Macau, Veneza e Florença, Praga/Viena/Budapeste. Lote 60 (cinema): Indiana Jones, De Volta para o Futuro, Missão Impossível, Exterminador e Alien, Rocky, Barbie, Narcos e séries latinas, Velozes e Furiosos, filmes de desastre, filmes de Natal. Também troquei 4 tópicos meus que repetiam assuntos antigos com o mesmo nome (Grandes Felinos, História da Internet, Literatura Latino-Americana, Aranhas e Escorpiões) por Animais Ameaçados, Satélites e GPS, Literatura Japonesa e Asiática, Roedores; e renomeei o antigo "geologia" para "Geologia e a Terra". Versão `?v=2026121708`.
- **Décima leva (17/12/2026), meta batida:** de 765 para **1004 tópicos** (12.486 perguntas). Lotes 61 a 84 em `jogo/js/topicos/`, 10 tópicos cada, priorizando as categorias menores. Lote 61: estados do Norte e Nordeste sozinhos. 62 (arte): surrealismo, pop art, barroco, arte africana e indígena, design, cartum, mestres holandeses, animação, museus do Brasil. 63 (idiomas): turco, hebraico, línguas da África e indígenas, nomes pelo mundo, onomatopeias, ortografia, línguas nórdicas, sinônimos, espanhol pelo mundo. 64 (tec/games): impressão 3D, nuvem, baterias, rádio e TV, fundadores, peças do PC, fliperamas, games de esporte e de música, tabuleiros antigos. 65 (letras): fábulas, Camões e Pessoa, cordel, Austen e Brontë, Dickens e Hugo, jornalismo, cronistas, livros jovens que viraram filme, biografias, heróis gregos. 66 (vida): tatuagens, pele, lavanderia, supermercado, dentista, óculos, aeroportos, amizade, mudanças, longevidade. 67 (natureza): polvos, camuflagem, bichos noturnos, cactos, filhotes, megafauna, animais da Europa e da América do Sul, plantas carnívoras, comunicação animal. 68 (gerais): fobias, conspirações, correios, emergências, nomes de coisas, bilionários, brincadeiras de rua, ilusões, grandes roubos, tesouros perdidos. 69 (ciência): experimentos, ancestrais humanos, geometria, água, fogo, digestão, respiração, remédios, o Sol, IgNobel. 70 (hist): Joana d'Arc, Bolívar, Tudors, era vitoriana, Habsburgos, Rota da Seda, Cartago, polos, independência dos EUA, grandes discursos. 71 (br): Inconfidência, cangaço, Canudos, era Vargas, imigração, carnaval, Santos Dumont, marcas brasileiras, holandeses, Copa 2014 e Rio 2016. 72 (comida): cortes de carne, confeitaria, sanduíches, cozinhas amazônica, baiana, russa e americana, técnicas, salgadinhos, castanhas. 73 (cidades): Seul, Sydney, Istambul, Lisboa, Kyoto, Madri, Chicago, São Francisco, Jerusalém, Cidade do Cabo. 74 (cinema e TV): Hitchcock, séries policiais, musicais, faroeste, comédias românticas, Star Trek, kaiju, tokusatsu, Nolan, premiações. 75 (música): Coldplay e U2, pop atual, feminejo, hinos, hits dos anos 90, músicas de Natal, clipes, one-hit wonders, rock BR dos 80, canções de protesto. 76 (esportes): Boca e River, futebol italiano e alemão, regras do futebol, goleiros, F1 atual, lendas do xadrez, clubes do Nordeste, escalada, esportes aquáticos. 77 (tec): drones, realidade virtual, casa inteligente, Wikipédia, atalhos, siglas, áudio, trabalho remoto, invenções do dia a dia, iluminação. 78 (arte): Klimt e Art Nouveau, catedrais góticas, arte islâmica, cerâmica, arte digital, expressionismo, mulheres artistas, arte chinesa, estilistas, arquitetura contemporânea. 79 (idiomas e letras): catalão e basco, gaélico, línguas mortas, tailandês e vietnamita, línguas eslavas, primeiras frases de livros, prêmios literários, bibliotecas, literatura africana, literatura infantil brasileira. 80 (games e vida): speedruns, Blizzard, Valve, games que viraram filmes, easter eggs, bicicleta, botecos, banho e higiene, feiras livres, estradas. 81 (tec, ciência, natureza): mensageiros, apps de transporte, chips, do orelhão ao 5G, materiais, matemáticos, pele e cabelo, geleiras, caatinga e mangues, animais da América do Norte. 82 (hist): arqueologia, Guerra do Paraguai, castelos, Guerra dos Cem Anos e das Rosas, bárbaros, China de Puyi a Mao, Japão moderno, fenícios, grandes desastres, família imperial brasileira. 83 (comida, gerais, vida): arroz, comidas juninas, cozinha gaúcha, ovos, animais famosos, estátuas, profissões que sumiram, chapéus e bolsas, sapatos. 84: pequenos países da Europa, bálticos, Ásia Central, Havaí e Polinésia, Patagônia, dublagem, afrobeats, festas religiosas do Brasil, rodeios, comunicação antiga. Cada lote foi checado contra a lista de nomes existentes; tópicos que repetiam assuntos antigos foram trocados, e perguntas repetidas entre tópicos foram reescritas. Testado no navegador: 1004 tópicos carregam, todos os ícones existem, sem erros no console. Versão `?v=2026121709`.

### 11. Segunda leva: assuntos bem mais específicos e "ver mais" (16/12/2026)
- Pedido do Paulo: muitos tópicos **diferentes entre si**, com subtemas dentro de cada área (ex.: em Música, pagode, MPB, forró, metal...), não os mesmos repetidos em "Recomendados" e "Populares". Meta continua sendo passar de 1000.
- **Resultado desta leva:** de 146 para **297 tópicos** e de 13 para **16 categorias** (novas: **Natureza e Animais**, **Comida e Bebida**, **Livros e Literatura**). Tópicos novos têm 10 a 12 perguntas cada (uma partida usa 7), total do jogo: 4.002 perguntas.
- **Lotes 8 a 16** (`jogo/js/topicos/`): 8 Natureza e Comida (tubarões, felinos, cozinha italiana, japonesa, mexicana, queijos, chocolate, churrasco, chás...), 9 Música (pagode, MPB, bossa nova, funk, forró, reggae, axé, metal, punk, eletrônica, gospel, Michael Jackson, Queen, divas pop, ópera, anos 80, anos 2000, Tropicália, blues e soul, Jovem Guarda), 10 Filmes e TV (Pixar, Senhor dos Anéis, Simpsons, Friends, Chaves, cinema brasileiro, 007, Dragon Ball, Naruto, One Piece, Game of Thrones, Stranger Things, Breaking Bad, Ghibli, Shrek, reality shows, desenhos dos anos 90, Bob Esponja, doramas, diretores), 11 Esportes e Games (ginástica, boxe, lendas do futebol, NBA, Minecraft, Zelda, Sonic, jogos de luta, GTA, FPS, LoL, Mario, games no Brasil...), 12 Países (Japão, China, Índia, Portugal, Itália, França, México, Argentina, Austrália, Reino Unido, Alemanha, Espanha, Canadá, Rússia, Coreia do Sul, Peru, África do Sul, Egito), 13 Estados do Brasil (Bahia, Minas, São Paulo, Rio, RS, Pernambuco, Paraná, Ceará, Santa Catarina, Amazonas e Pará, Brasília, símbolos nacionais), 14 Ciência e Tecnologia (Sistema Solar, tabela periódica, cientistas, cérebro, energia, micróbios, corrida espacial, vulcões, Apple, celulares, robótica, internet, carros elétricos), 15 Literatura e Arte (Machado de Assis, poesia brasileira, contos de fadas, Shakespeare, romances policiais, Sítio do Picapau Amarelo, distopias, clássicos, sagas juvenis, Semana de 22, impressionismo, arte de rua, circo, escultura, arte brasileira), 16 História, Cotidiano, Idiomas e Gerais (vikings, samurais, China antiga, Mesopotâmia, maias/astecas/incas, povos indígenas, escravidão e resistência, ditadura e redemocratização, motos, primeiros socorros, finanças pessoais, signos, japonês básico, palavras tupi, coletivos, marcas, mitologia egípcia, deuses romanos, curiosidades).
- **Tela Tópicos:** agora mostra o total ("297 tópicos para jogar"), uma faixa de atalhos com todas as categorias e a contagem de cada uma, e cada categoria mostra os 12 primeiros tópicos com o botão **"Ver mais N tópicos"** (e "Ver menos"). A busca continua procurando em todos.
- **Cadastro ("Do que você manja?"):** cada categoria mostra 9 tópicos e um botão "Ver mais"; tópicos já escolhidos continuam visíveis.
- Arquivos mexidos nesta leva: `jogo/js/screens.js` (vitrine e cadastro), `jogo/css/styles.css` (estilos no fim do arquivo), `jogo/js/topicos/registrar.js` (3 categorias novas), `jogo/js/icons-extra.js` (115 ícones), `jogo/index.html` (lotes 8 a 16 e `?v=` para o navegador não usar arquivo velho). A tela de login não foi tocada.
- **Checagem:** o script de validação conferiu ids, categorias, ícones, 10+ perguntas por tópico, 4 alternativas diferentes e nenhuma pergunta repetida entre tópicos (sobram só 4 repetições antigas entre Química e Ciência, de antes). Também revisei à mão respostas duvidosas e troquei as que não tinham certeza.
- Testado em http://localhost:8000 no modo visitante: 297 tópicos, 16 atalhos de categoria, "Ver mais" abrindo os 32 de Música, partida de Pagode funcionando.
- **Falta para 1000:** cerca de 700 tópicos. Próximas ideias: mais países e cidades, cada estado brasileiro que falta, clubes de futebol, mais franquias de filmes, séries e games, raças de cães, dinossauros específicos, profissões, cozinhas de mais países, décadas da música, idiomas e expressões, datas comemorativas.

### Idioma do jogo: 249 idiomas (17/12/2026)

- Pedido do Paulo: um ícone de idioma/acessibilidade que deixe trocar o jogo para qualquer idioma do mundo.
- **Onde fica o botão:** ícone de tradução (文A) no canto de cima, à direita, nas telas sem menu (entrada, cadastro, login); com o menu do jogo, vira a linha **"Idioma"** no menu lateral, e no celular também aparece na barra do topo.
- **Seletor:** janela com busca (procura pelo nome no próprio idioma, em português, em inglês ou pelo código), "Sugeridos" (português, inglês, espanhol e os idiomas do navegador) e a lista completa com **249 idiomas**: todos os que o Google Tradutor oferece (o português do Brasil original + 248). Cada idioma aparece escrito nele mesmo (日本語, العربية, Español...) e, embaixo, no idioma atual da tela.
- **Como traduz:** o jogo continua escrito em português. Fora do português, `js/idioma.js` lê os textos da página (e `aria-label`, `title`, `placeholder`, `alt` e o título da aba), manda os que ainda não conhece ao Google Tradutor em lotes (`translate.googleapis.com/translate_a/t`, sem chave) e troca o texto na tela. Um `MutationObserver` repete isso a cada mudança, então telas novas, a partida, avisos e mensagens também saem traduzidos. Ao montar uma partida, as 7 perguntas e as alternativas já são pedidas antes de aparecerem.
- **O que é traduzido:** tudo que aparece na tela: menus, botões, avisos, nomes de tópicos e categorias, **perguntas e alternativas**, feed e mensagens. **O que não é:** o logo "Quest", os créditos do menu, o que a pessoa digita e a própria lista de idiomas. Nomes de jogadores e títulos de filmes/séries podem acabar traduzidos (ex.: "Robô" vira "Robot"), porque a tradução é automática.
- **Primeiro testei o tradutor de sites do Google** (`element.js`), mas ele não traduzia o que o jogo cria depois de abrir (a tela da partida ficava em português). Por isso a tradução é feita pelo próprio `idioma.js`.
- **Guardado no navegador:** a escolha em `localStorage` `quest:lang`; as traduções em `quest:tr:<idioma>` (até 6.000 textos por idioma), então o que já foi visto aparece traduzido na hora e sem internet. Em português nada é enviado ao Google.
- **Limites:** precisa de internet para textos novos; a tradução é automática e pode errar; trocar de idioma recarrega a página. O endpoint `translate_a/t` é gratuito e não oficial: para lançar o jogo de verdade, vale trocar por uma API paga (Google Cloud Translation, DeepL) ou por traduções feitas à mão dos textos da interface nos idiomas principais.
- **Arquivos:** `jogo/js/idioma.js` e `jogo/css/idioma.css` (novos) e duas linhas no `jogo/index.html` (com `?v=idioma3`). Nenhum outro arquivo do jogo foi alterado.
- Testado em http://localhost:8000: espanhol, japonês, coreano e árabe na entrada, no início, em Tópicos, no seletor e numa partida contra o robô; volta ao português; celular (375px) e computador.

### Ícone novo e nome "Quest" com Q maiúsculo (17/12/2026)

- Pedido do Paulo: o ícone antigo (um quadrado amarelo dentro de um quadrado escuro) não dizia nada sobre o jogo.
- **Ícone novo:** um balão de fala amarelo com um "?" escuro, dentro do mesmo quadrado escuro arredondado. O balão é a pergunta do quiz, e a pontinha dele, embaixo à direita, lembra a perninha do Q. Mesma paleta: `--ink` #1C1B22 e `--zap` #FFC61A.
- **Onde aparece:** no logo de todas as telas (entrada, cadastro, login, barra do topo e menu lateral) e no **favicon** da aba.
- **Nome:** o logo agora diz "Quest" com Q maiúsculo em todos esses lugares.
- **Como foi feito:** o desenho é um SVG que vira o fundo de `.logo-mark` em `jogo/css/styles.css` (o `<i>` de dentro saiu); o favicon é o mesmo SVG com o quadrado escuro, embutido no `<link rel="icon">` de `jogo/index.html`. Arquivos mexidos: `jogo/css/styles.css`, `jogo/index.html` (favicon e `?v=`), `jogo/js/app.js`, `jogo/js/screens.js` e um comentário em `jogo/js/idioma.js`. Os dados de tópicos não foram tocados.
- Testado em http://localhost:8000: o ícone fica legível no tamanho do logo e no da aba.
- **Paulo não gostou do balão (17/12/2026).** Montei `jogo/logos.html` (http://localhost:8000/logos.html) com 5 opções para ele escolher: 1 Q Relâmpago (Q amarelo com a perninha em raio, fundo escuro), 2 Roda de Categorias (Q colorido com as cores das categorias), 3 Q Certeiro (fundo amarelo, perninha em ✓ verde), 4 Q Curioso (mascote com olhos, fundo azul), 5 Lupa da Busca (Q em forma de lupa, fundo verde-água). O jogo ainda está com o balão até ele escolher; depois, aplicar a escolhida em `.logo-mark` e no favicon e apagar `logos.html`.
- **Paulo quer um mascote (17/12/2026).** Gostou da ideia da opção 4 (Q com olhos) e pediu um mascote encantador, minimalista e na paleta do jogo. Montei `jogo/mascotes.html` (http://localhost:8000/mascotes.html) com 6 opções, cada uma com 3 expressões (normal, acertou, errou) e a versão logo: 1 Quinho (o próprio Q amarelo), 2 Sofia (coruja azul), 3 Lumi (lampadinha), 4 Bloop (bichinho verde-água com antena), 5 Zuca (raposinha), 6 Pipo (pinguim). Falta ele escolher; depois aplicar no logo, no favicon e, se quiser, nas telas de resultado da partida.
- **Leva 2 de mascotes (17/12/2026).** Paulo pediu mais 6, mantendo os 6 primeiros: criaturas mais charmosas e menos infantis, que atraiam adultos também. Adicionei no topo de `jogo/mascotes.html`: 7 Nox (coruja escura de olhos amarelos), 8 Orbi (planetinha com anel), 9 Lume (vagalume), 10 Theo (gato de óculos), 11 Tuca (tucano), 12 Ink (gotinha de tinta). Estilo novo: olhos em pílula, sem bochechas, formas mais limpas.

### Orbi, o mascote do Quest (17/12/2026)

- **Escolha do Paulo:** o mascote é o **Orbi** (opção 8 de `jogo/mascotes.html`): um planetinha azul (#3E63DD) com anel amarelo (#FFC61A), "o mundo do conhecimento". Ele gostou das três caras (normal, acertou, errou) e do texto de apresentação.
- **`jogo/js/orbi.js` (novo):** `Q.orbi(expr, { size, cls, label })` devolve o SVG do Orbi; `Q.orbiSet(el, expr)` troca a cara com um pulinho; `Q.orbiBody(expr)` devolve só o desenho (usado nas páginas de logo). Expressões: `normal`, `feliz`, `triste` (anel apagado) e `pensa` (olhando para cima).
- **Onde ele aparece no jogo:**
  - **Entrada:** acima do logo, flutuando, com um balão "Oi! Eu sou o Orbi.". Cada clique nele muda a cara e a frase (5 frases).
  - **Partida:** no placar, acima de "1 de 7". Fica pensando durante a pergunta, comemora quando você acerta e fica triste quando erra ou o tempo acaba.
  - **Resultado:** grande, acima de "Vitória!/Derrota/Empate", feliz na vitória, triste na derrota e normal no empate.
- Estilos no fim de `jogo/css/styles.css` (bloco "Orbi"); respeitam "reduzir movimento". Arquivos mexidos: `jogo/js/screens.js` (entrada), `jogo/js/match.js` (placar e resultado), `jogo/index.html` (script novo e `?v=`).
- **Logo escolhido (17/12/2026): opção 1, "Orbi no bloco".** (Depois o bloco escuro foi tirado, ver a seção seguinte.) O Orbi dentro do bloco escuro arredondado (com a borda de baixo, como os botões), ao lado do nome "Quest". Aplicado em todas as telas (entrada, cadastro, login, barra do topo, menu) via `.logo-mark` em `jogo/css/styles.css` (SVG embutido como fundo) e no **favicon** de `jogo/index.html` (Orbi num quadrado escuro).
- **Páginas de opções mantidas** (o Paulo pediu para não apagar as alternativas): `jogo/logos.html` (5 logos antigos), `jogo/mascotes.html` (12 mascotes em duas levas) e `jogo/logos-orbi.html` (6 logos com o Orbi). Não fazem parte do jogo; dá para apagar quando não precisar mais.
- **Histórico do logo:** quadrado amarelo no quadrado escuro (original) → balão com "?" (rejeitado) → 5 logos em Q (Paulo pediu mascote) → 12 mascotes (escolheu o Orbi) → 6 logos com o Orbi (escolheu a 1).
- Testado em http://localhost:8000: entrada (clique no Orbi), partida de visitante (Orbi feliz ao acertar) e tela de vitória.

### Logo sem fundo, Orbi maior e "Tópicos" virou "Quests" (17/12/2026)
- **Logo:** o Orbi saiu do bloco escuro. Agora aparece solto, sem fundo nem sombra, e maior: 38px na barra do topo e no menu (antes 26px) e 52px nas telas de entrada, cadastro e login (antes 36px). O desenho também ocupa mais do quadro (escala 0,98 em vez de 0,8). Margem negativa para não aumentar a altura da barra. Mudança em `.logo-mark` e `.onb-hero .logo-mark` de `jogo/css/styles.css`.
- **Favicon** de `jogo/index.html`: também sem o quadrado escuro, só o Orbi.
- **"Tópicos" → "Quests"** em tudo que o jogador lê: menu lateral e do visitante, título da aba, vitrine ("Quests", "Suas quests", "N quests para jogar", "Ver mais N quests", busca "Buscar quests, jogadores ou ID"), início ("Escolha uma quest para testar"), desafiar ("Escolha 3 quests"), perfil ("Melhores quests", conquista "Nível 10 em uma quest"), sugerir pergunta, composer do feed, botão "Outra quest" no fim da partida, texto do modo visitante, tela de idioma, um post simulado e a meta description. Arquivos: `jogo/js/app.js`, `jogo/js/screens.js`, `jogo/js/match.js`, `jogo/js/social.js`, `jogo/js/idioma.js`, `jogo/index.html`.
- **Não mudou (de propósito):** nomes internos do código (rota `#/topicos`, pasta `js/topicos/`, `D.TOPICS`) e comentários, para não quebrar links salvos nem o carregamento dos lotes.
- `?v=` de `jogo/index.html` subiu para `2026121710` (CSS e JS novos sem precisar de Ctrl+Shift+R).
- A parte de "mais de 100 perguntas por quest" está sendo feita em outra conversa.

### Modo escuro e painel de acessibilidade (17/12/2026)

- Pedido do Paulo: modo escuro e recursos de acessibilidade, mantendo a paleta e o minimalismo.
- **Onde fica:** botão com o bonequinho de acessibilidade ao lado do botão de idioma (canto da tela nas telas de entrada, barra do topo no celular e linha "Acessibilidade" no menu lateral, que mostra o tema atual). Em **Ajustes** há um cartão "Aparência e acessibilidade" que abre o mesmo painel. No celular estreito, para visitantes (barra com "Criar conta"), o botão fica só no menu lateral para não cortar a barra.
- **O que o painel tem:**
  - **Tema:** Automático (segue o claro/escuro do aparelho, é o padrão), Modo claro, Modo escuro. O escuro usa os mesmos neutros quentes invertidos (fundo #16151B, cartões #1F1E25, texto #F3F1EB); o amarelo, o Orbi e as cores das quests não mudam. A partida continua igual (tela cheia na cor da quest).
  - **Tamanho do texto:** Normal, Grande (115%), Maior (130%), Enorme (150%).
  - **Alto contraste:** textos cinza viram quase pretos (ou quase brancos no escuro) e as bordas ficam mais fortes.
  - **Fonte para dislexia:** OpenDyslexic (licença SIL OFL, arquivos em `jogo/assets/fonts/`), só carrega se ligada.
  - **Mais espaço no texto:** mais espaço entre letras, palavras e linhas.
  - **Ler as perguntas em voz alta:** na partida, lê pergunta, alternativas e o resultado com a voz do aparelho, no idioma escolhido no seletor.
  - **Daltonismo:** Padrão, Vermelho e verde (certo azul, errado laranja), Azul e amarelo (verde-azulado e magenta), Tons de cinza. Em todos, a resposta errada ganha listras e a certa um contorno, para não depender só da cor.
  - **Reduzir animações** (além do "reduzir movimento" do sistema, que já era respeitado).
  - ~~**Tempo por pergunta:** 10, 15 ou 20 s.~~ Removido em 17/12/2026 (ver seção abaixo).
  - **Destacar o foco do teclado:** contorno amarelo grosso com halo escuro. O painel também lista os atalhos (Tab, Enter/Espaço, 1 a 4 na partida, Esc).
  - **Restaurar padrão.**
- **Leitor de tela:** na partida, um aviso falado diz "Certo!", "Errado. A resposta certa é: …" ou "Tempo esgotado…". O painel usa campos nativos (rádios e caixas), com rótulos, e é um `<dialog>` que fecha com Esc e devolve o foco ao botão.
- **Idioma:** o painel é escrito em português e o `idioma.js` traduz junto com o resto (testado em espanhol).
- **Guardado no navegador:** `localStorage` `quest:a11y` (só o que mudou do padrão). O tema é aplicado no `<head>`, antes da página aparecer, então não pisca claro.
- **Arquivos:** novos `jogo/js/acessibilidade.js`, `jogo/css/acessibilidade.css`, `jogo/assets/fonts/opendyslexic-400.woff2`, `opendyslexic-700.woff2` e `OpenDyslexic-OFL.txt`. Alterados: `jogo/index.html` (CSS e script novos no `<head>`, `?v=a11y4` em match e screens), `jogo/js/match.js` (tempo por pergunta, pontos e robô proporcionais) e `jogo/js/screens.js` (cartão em Ajustes). Nada em `js/topicos/` ou `js/perguntas/` foi tocado.
- Testado em http://localhost:8000: escuro e claro no início, menu lateral e painel; celular (390px) e computador; partida com fonte para dislexia e modo vermelho-verde; tempo de 20 s; aviso de acerto/erro; painel traduzido em espanhol.

### Total de perguntas na tela de Quests e créditos removidos (17/12/2026)
- **Total de perguntas:** no topo da tela de Quests, a linha agora diz "1.004 quests para jogar · N perguntas". O número é somado na hora a partir de `QDATA.Q` (perguntas originais + lotes + extras de `js/perguntas/`), então sobe sozinho quando entram perguntas novas, sem precisar mexer em nada. Capitais, Bandeiras e Matemática geram perguntas sem fim e não entram na soma.
- **Créditos removidos:** saiu o texto "Ícones: Phosphor · Bandeiras: flag-icons" do pé do menu lateral (com conta e no modo visitante). O `<p class="side-foot">` ficou vazio de propósito, para o botão de Idioma continuar encostado no fim do menu.
- **Arquivos:** `jogo/js/screens.js` (linha do total), `jogo/js/app.js` (rodapé do menu) e `jogo/index.html` (`?v=total1` em screens.js e app.js, para furar o cache). Nada em `js/topicos/` ou `js/perguntas/` foi tocado.

### Tempo por pergunta fixo em 10 s para todos (17/12/2026)
- Pedido do Paulo: tirar do painel de acessibilidade a opção "Tempo por pergunta" (10, 15 ou 20 s), para o jogo ficar padronizado. Com tempos diferentes, um jogador com 10 s e outro com 20 s teriam partidas diferentes.
- **Painel:** a opção saiu, e a seção "Movimento e tempo" virou só "Movimento" (fica o "Reduzir animações"). O cartão de Ajustes também não cita mais "mais tempo por pergunta".
- **Partida:** voltou ao padrão original. Toda pergunta tem 10 s, os pontos são 2 por segundo que sobrou (mínimo 1, em dobro na última) e o robô responde no tempo normal dele.
- **Preferência salva:** quem tinha escolhido 15 ou 20 s tem essa escolha apagada do `localStorage` (`quest:a11y`) na próxima vez que abrir o jogo. As outras escolhas do painel continuam.
- **Arquivos:** `jogo/js/acessibilidade.js` (opção, valor padrão e `timeFactor` removidos; o carregamento descarta chaves antigas), `jogo/js/match.js` (tempo fixo `DURATION`, sem multiplicador), `jogo/js/screens.js` (texto do cartão em Ajustes) e `jogo/index.html` (`?v=tempo1` em acessibilidade.js, screens.js e match.js). Nada em `js/topicos/` ou `js/perguntas/` foi tocado.

### Uma fileira de quests por categoria (17/12/2026)
- Pedido do Paulo: na tela de Quests, cada categoria mostrava duas fileiras (12 quests). Agora mostra **só uma fileira**, e o botão "Ver mais N quests" esconde o resto, então o N ficou maior.
- A fileira se adapta à largura da tela: o jogo mede quantas colunas a grade tem e mostra exatamente esse número de ícones (8 numa tela larga, menos no celular). Ao redimensionar a janela, a conta é refeita. "Ver menos" continua funcionando, e o botão some se a categoria couber inteira numa fileira.
- O cadastro ("Do que você manja?") não mudou: continua com 9 por categoria. A busca também continua mostrando todos os resultados.
- **Arquivos:** `jogo/js/screens.js` (função `fitRows` na tela de Quests, no lugar do limite fixo `CAT_PREVIEW = 12`), `jogo/css/styles.css` (regra `.tile[hidden] { display: none; }`) e `jogo/index.html` (`?v=fileira1` em screens.js e styles.css). Nada em `js/topicos/` ou `js/perguntas/` foi tocado.

### Ícones de quest com tamanho e espaço iguais (17/12/2026)
- Pedido do Paulo: na tela de Quests os ícones tinham tamanhos diferentes e o espaço entre eles variava (rótulos longos, como "Simone Biles e Lendas da Ginástica", mudavam a largura do ícone e faziam um encostar no outro).
- Agora **todo ícone de quest tem 88×88 px**, cada coluna tem **104 px** e o espaço entre colunas é **sempre 12 px**, em todas as fileiras: Suas quests, Recomendados, Populares, as categorias, a busca e o cadastro ("Do que você manja?").
- O nome da quest fica em no máximo **2 linhas**; se for maior, termina com "…" e o nome completo aparece ao passar o mouse.
- A regra de uma fileira por categoria continua: o jogo segue contando as colunas da grade, agora todas com a mesma largura.
- **Arquivos:** `jogo/css/styles.css` (variáveis `--tile-w`, `--tile-ico` e `--tile-gap`; `.tile`, `.tile-ico`, `.grid-tiles`, `.rail`, `.pick` e `.pick-grid`), `jogo/js/core.js` (função `tile` ganhou `title` com o nome) e `jogo/index.html` (`?v=icones1` em styles.css e core.js). Nada em `js/topicos/` ou `js/perguntas/` foi tocado.

### Nomes das quests encurtados e revisados (17/12/2026)
- Pedido do Paulo: nas telas de Quests os nomes longos apareciam cortados com "…" (e no celular não há o "passar o mouse" para ver o nome todo). Escolha dele: **encurtar os nomes para caberem em até 2 linhas** e manter o nome completo na tela de abertura da quest. Também pediu para **rever os nomes que não batem com as perguntas** (exemplo dele: "Simone Biles e Lendas da Ginástica", em que só 2 das 12 perguntas são sobre a Simone Biles).
- **Agora são dois nomes por quest:** `name` (curto, usado nos ícones da grade, no cadastro, na busca, na barra da partida etc.) e `full` (completo, opcional), mostrado no título da tela de abertura da quest, no título da aba do navegador, na dica ao passar o mouse e no rótulo da partida para leitor de tela. Sem `full`, vale o `name`. A busca procura nos dois nomes.
- **267 quests mudaram de nome curto.** Todas as 1.004 quests agora cabem em 2 linhas nos ícones de 104 px **sem quebrar palavra no meio** (antes o navegador hifenizava, como "Bone-cas" e "Fred-die"; a hifenização automática foi desligada nos rótulos). Conferido medindo todos os nomes no navegador: nenhum termina mais com "…" em português, no computador nem no celular (390 px).
- **Nomes revistos pelo conteúdo:** conferi as perguntas das quests com nome de pessoa, obra ou nome longo. Renomeadas porque o nome não refletia as perguntas: Simone Biles e Lendas da Ginástica → **Lendas da Ginástica**; Federer, Nadal, Djokovic e Serena → **Lendas do Tênis**; Usain Bolt e Velocistas → **Lendas do Atletismo**; Kafka, Orwell e Livros que Fazem Pensar → **Livros que Fazem Pensar**; Canudos e Revoltas do Brasil → **Revoltas do Brasil**; Billie Eilish, Ariana e o Pop Atual → **Pop Atual**; Bob Dylan e Canções de Protesto → **Canções de Protesto**; Picasso e Arte Moderna → **Pintores Modernos**; Klimt e a Art Nouveau → **Art Nouveau e Déco**; Munch e o Expressionismo → **Expressionismo** (completo: Expressionismo e Arte Abstrata); Dark e Séries Europeias → **Séries Europeias**; Narcos e Séries Latinas → **Séries Latinas**; Call of Duty e Tiro → **Games de Tiro**; Silvio Santos e Auditório → **Programas de Auditório**; Legião, Titãs e Paralamas → **Rock BR Anos 80**; Bolívar e as Independências da América → **Independências Latinas**. Em outras (Michael Jordan, Ayrton Senna, Missão: Impossível…) o nome curto ficou com o tema geral e o completo manteve a pessoa ou a obra.
- Quests cujo nome já batia com as perguntas (ex.: Queen e Freddie Mercury, Agatha Christie e Mistério) só ganharam um nome curto.
- **Lista completa** (nome antigo, nome na grade e nome na abertura): `NOMES-QUESTS.md`, na pasta Quest.
- **Cadastro ("Do que você manja?"):** o botão de cada quest perdeu o recuo lateral de 4 px, para o texto ter a mesma largura do ícone da grade; assim nenhum nome passa de 2 linhas ali também.
- **Não mudou:** ids das quests (o progresso salvo continua valendo), perguntas, idioma (testado em espanhol: a tradução segue funcionando, inclusive do nome completo) e o cadastro (testado até a escolha das quests). Nenhuma pergunta nova foi feita.
- **Arquivos:** 72 dos 84 `jogo/js/topicos/lote-*.js` (campo `name` encurtado e `full` novo, só no cabeçalho de cada quest), `jogo/js/topicos/registrar.js` (repassa `full`), `jogo/js/core.js` (dica do ícone), `jogo/js/screens.js` (título da abertura, busca, dica no cadastro e no desafio), `jogo/js/match.js` (rótulo da partida), `jogo/js/app.js` (título da aba), `jogo/css/styles.css` (rótulo sem hifenização; `.pick` sem recuo lateral) e `jogo/index.html` (`?v=nomes1` nesses arquivos). Novo: `NOMES-QUESTS.md`.

### Placar da rodada que ficava na tela depois de sair da partida (17/12/2026)
- **Bug relatado pelo Paulo (com print):** às vezes, depois de sair da partida, o cartão branco do placar da rodada ("Rodada 5/7", foto, +0 × +11) ficava parado no meio da tela de Quests.
- **Causa:** o cartão do placar entre rodadas (`.round-flash`) e o aviso "Última pergunta" (`.final-banner`) eram colocados direto no `body`, fora da janela da partida. Eles só saíam depois de uma espera de 0,95 s (ou 1,5 s). Quando o jogador saía nesse intervalo (Esc ou X → "Sair"), `close()` cancelava os timers da partida, a espera nunca terminava e o cartão ficava para sempre na página.
- **Correção (`jogo/js/match.js`):** os dois avisos agora são criados dentro da janela da partida (`me.root`), então somem junto com ela por qualquer caminho de saída. Além disso, `close()` remove qualquer `.round-flash` ou `.final-banner` que tenha sobrado na página. `jogo/index.html`: `match.js?v=placar1`.
- **Testado no navegador:** sair durante a busca de oponente, durante a pergunta, durante a revelação da resposta, durante o placar da rodada (pelo Esc + "Sair") e durante o aviso da última pergunta. Em todos os casos não sobrou nada da partida na tela.
- **Observação (não mudou):** voltar com o botão "voltar" do navegador no meio da partida troca a página por baixo, mas a partida continua aberta por cima, como já era antes.

## Arquivos novos ou alterados

- **Novos:** `jogo/js/auth-config.js`, `jogo/js/auth.js`, `jogo/js/account.js`, `jogo/assets/flags/` (142 SVGs), `serve_https.py`, `.certs/`, `.claude/launch.json`, `PROGRESSO.md`.
- **Novos (16/12/2026):** `jogo/js/topicos/` (registrar.js e lote-1.js a lote-84.js) e `jogo/js/icons-extra.js`.
- **Alterados:** `jogo/index.html` (scripts novos), `jogo/js/screens.js`, `jogo/js/core.js`, `jogo/js/app.js`, `jogo/js/data.js`, `jogo/js/flags.js`, `jogo/css/styles.css` (estilos de login e conta no fim do arquivo), `jogo/LEIA-ME.md` e `.gitignore`.
- A pasta Quest **não é um repositório git**, então não há commits.

## Pendências e ideias

- **Login real de verdade precisa de servidor.** Hoje a conta existe só no navegador em que foi criada, não dá para recuperar a senha por e-mail e ninguém confere os tokens do Google e do Facebook. Caminho sugerido: Cloudflare Workers + D1, já que o wrangler está configurado, ou Firebase/Supabase.
- **Liberar o login para todo mundo.** Google e Facebook pedem uma página de política de privacidade e o endereço público do jogo. O Facebook também pede um ícone 1024×1024 e uma categoria. Até lá, dá para adicionar testadores: no Google em Público-alvo → Usuários de teste, e no Facebook em Funções do app.
- **Testar os dois logins sociais em https://localhost:8443.** Ainda não foram testados de ponta a ponta.
- **Novos modos de jogo:** verdadeiro ou falso, 2v2 em equipe etc.
- **Entrar de outro navegador ou aparelho** só vai funcionar com servidor (ver o primeiro item). Uma alternativa sem servidor seria exportar e importar o progresso por um código ou arquivo.
- **Modo visitante, ideia:** levar o XP do visitante para a conta quando ele se cadastrar. (Decidido em 15/12/2026: o visitante joga partidas sem limite.)
- **Mais perguntas por quest (em andamento, 17/12/2026):** meta de 100+ perguntas em cada quest. Feito com `QMAIS(id, [...])` (em `js/topicos/registrar.js`), um arquivo por quest em `jogo/js/perguntas/<id>.js`, que pula pergunta repetida. Já com 100+ (169): cinema, musicabr, rockpop, futebol, olimpiadas, ciencia, corpo, espaco, animais, brasil, games, historia, mitologia, literatura, culinaria, series, novelas, animacao, classica, f1, basquete, tenis, dinos, quimica, tecnologia, invencoes, maravilhas, arte, arquitetura, portugues, ingles, moda, carros, filosofia, economia, superherois, disney, starwars, harrypotter, anime, oscar, terror, scifi, beatles, rap, sertanejo, samba, jazz, instrumentos, teoriamusical, kpop, rocknacional, copa, volei, natacao, atletismo, lutas, ciclismo, surfeskate, clubesbr, futamericano, fisica, biologia, plantas, oceanos, insetos, aves, genetica, geologia, clima, mat, saude, nutricao, repteis, programacao, redessociais, ia, computacao, aviacao, seguranca, rios, montanhas, europa, africa, asia, americalatina, eua, ilhas, moedas, cidades, nintendo, pokemon, retro, xadrez, tabuleiro, consoles, fotografia, teatro, danca, museus, quadrinhos, renascimento, espanhol, frances, italiano, alemao, expressoes, linguas, latim, cafe, caes, gatos, jardinagem, fitness, doces, colonia, imperio, republica, egito, roma, grecia, medieval, ww1, ww2, guerrafria, navegacoes, revolucoes, presidentesbr, mulheres, religioes, nordica, medidas, nobel, siglas, calendario, biblia, capitaisbr, folclore, culinariabr, festas, tvbrasil, biomas, cidadesbr, tubaroes, felinos, animaisbr, cavalos, peconhentos, amazonia, primatas, extintos, italiana, japonesa, mexicana. frutas, queijos, chocolate, especiarias, churrasco, cha, pagode, mpb, bossanova, funk, forro, reggae, axe, metal, punk. PAUSADO DE NOVO a pedido do Paulo em 17/12/2026 ~22:50 UTC (~28.300 perguntas no total). O arquivo js/perguntas/eletronica.js ficou escrito mas NÃO validado nem ligado no index.html: na retomada, revisar, rodar a validação e incluir a tag. Próximas na ordem: eletronica, gospel, michaeljackson, queen, divaspop, opera, anos80, anos2000, tropicalia, blues...
- **Chegar a 1000 tópicos:** meta batida em 17/12/2026, são 1004 tópicos (seção 12). Para mais, seguir de `lote-85.js`, checando nomes antes.
- **Opcional:** levar os 142 países novos para os quizzes de Capitais e Bandeiras.

## Feito depois de 17/12/2026

### Documentação reorganizada e `?v=` vazios (22/12/2026)

- Criados `CLAUDE.md` (regras) e `docs/HISTORICO.md` (este arquivo). O `PROGRESSO.md` ficou só com o estado atual e as pendências.
- 57 scripts de `jogo/js/perguntas/` (de `jardinagem.js` a `punk.js`) estavam com o `?v=` vazio no `jogo/index.html`. Agora usam `?v=2026122201`.

### Revisão de design, etapa 1 (21/12/2026)

- **Contraste:** `Q.tom(cor)` (em `core.js`) dá a classe `tom-claro` às quests em que o texto claro ficaria abaixo de 3:1 (232 de 1.004). O CSS troca `--on`, a cor do texto sobre a quest, para escuro.
- **Resposta:** a opção tocada fica afundada (`.ans.presa`) e faz som. Os pontos dos dois só entram na revelação; um anel no avatar avisa que o rival respondeu.
- **Números inventados:** saíram seguidores e "partidas hoje" da página da quest; entraram o total real de perguntas e o recorde do jogador. "Populares", que era sorteado, virou "Com mais perguntas".

### Revisão de design, etapa 2 (21/12/2026)

- **Início:** o topo virou um palco (`stage()` em `screens.js`) com a quest, a barra de XP e o "Jogar". Desafios aparecem como duelo (`duel()`), na cor de cada jogador. O visitante usa o mesmo palco.
- **Feed:** no Início virou "Novidades", só leitura, no fim da página. Publicar continua na página da quest e no perfil.
- **Botão principal:** sempre amarelo. Sobre quest de cor clara ele inverte (preto com texto amarelo).
- **Raios de borda:** agora só cinco valores: `--r-xs`, `--r-sm`, `--r-md`, `--r-lg` e `--r-pill`.

### Revisão de design, etapa 3 (21/12/2026)

- **Perfil:** virou carta de jogador (`.pcard`, sobre a base do palco) na cor do jogador, com título, nível, barra de XP e números reais no rodapé.
- **Medalhas:** `medals()` em `screens.js`: bronze, prata e ouro em relevo; as que faltam mostram o progresso ("14 de 50").
- **Ícones:** `tile()` mostra o nível de cada quest já jogada. No nível 10 (`DOMINADA`, em `core.js`) ela ganha moldura dourada e estrela.
- **Quest do dia:** destaque no topo de Quests, sorteado pela data (`questOfDay()`).
- **Correção:** avatares ovais em "Começar conversa", na tela de Mensagens.

### Redesign de Quests e do menu lateral (21/12/2026)

- **Peças das quests:** `piece()` em `core.js` desenha todo `.tile-ico`: cor lisa, base sólida, sobe com o mouse e afunda no clique. Uma versão com gradiente e detalhes de fundo foi testada e descartada: Tiago prefere ícones limpos.
- **Quests:** cada seção é uma prateleira (`.shelf`) com "Ver mais" à direita: uma fileira no computador, duas no celular. "Suas quests" mostra nível e barra de XP (`tile(t, { prog: true })`).
- **Faixas que rolam para o lado:** `faixa()` e `ligarFaixas()` em `screens.js` trocam a barra do navegador por setas nas pontas (categorias, Início e Mensagens).
- **Menu lateral:** cartão na cor do jogador com XP, ícones em peças coloridas; o item atual fica em relevo e mantém a cor da peça. Idioma e acessibilidade ficam em `.side-tools`, no rodapé.
- **Nomes de quest:** sem limite de linhas. Antes, 10 nomes de três linhas eram cortados no celular.

### Direção "o placar" (22/12/2026)

- **Motivo:** tirar a cara de página gerada por IA. O diagnóstico apontou comunidade falsa, a mesma forma em tudo e uma partida genérica.
- **Régua de sete casas:** `trilha()` em `core.js`. Clara é rodada sua, escura é do rival, a última é mais larga. Fica na entrada, na partida, no resultado e no histórico (`s.history[].rounds`). Usa claro e escuro, e não a cor dos jogadores, para nunca sumir sobre a quest nem depender de cor.
- **Rivais são robôs, e o jogo diz isso.** Saíram feed, curtidas, comentários, seguidores e estatísticas inventadas. No lugar, `partidas()` mostra o histórico real e `s.rivais` guarda o retrospecto contra cada um. O chat avisa que as respostas são prontas.
- **Partida:** segundos em número grande, alternativas em duas colunas no computador com a tecla de cada uma, e revisão dos erros no fim. Saíram o radar e o cartão branco entre rodadas.
- **Visual:** azul do Orbi na interface, amarelo só para jogar e vencer, base sólida só no que se toca. Archivo em tudo (estreita nos nomes, larga nos números); Unbounded só no logo; Figtree saiu.
- **Avatares:** ícone da quest preferida (`emblema()`), no lugar das iniciais.
- **Celular:** barra de baixo (`.tabbar`) com Início, Quests, Perfil, Avisos e Mais. "Notificações" virou "Avisos"; a rota `#/notificacoes` não mudou.
- **Alternativas:** `equilibra()` deixa no máximo uma pergunta por partida com a resposta certa mais longa. Numa simulação com todas as quests, chutar sempre a mais longa caiu de 41% para 23% de acerto.
- **Música Eletrônica:** `eletronica.js` revisado (perguntas duplas separadas, erros corrigidos) e ligado no `index.html`.
- **Correção:** abrir uma conversa sem escrever nada deixava a tela de Mensagens em branco.

### Sem a régua de sete casas (22/12/2026)

- Pedido do Tiago: a régua podia confundir, e os pontos no topo já mostram quem está ganhando. `trilha()` saiu da partida, do resultado, do histórico e da entrada. No lugar, a partida mostra "Pergunta 3 de 7".
- **Entrada:** voltou a frase "Jogue, aprenda e evolua a cada pergunta.", onde ficava o exemplo da régua.
- Saiu da entrada a frase sobre 1.004 quests e rivais robôs: o número vai mudar, e no futuro os rivais serão pessoas.
- Os outros textos também deixaram de dizer que os rivais são robôs, a pedido do Tiago. O Robô de Treino do modo visitante ficou.

### De 1.004 para 215 quests (22/12/2026)

- **Motivo:** Tiago e o parceiro querem qualidade antes de quantidade. A pesquisa e a lista estão em `docs/ANALISE-QUESTS.md`.
- **Backup:** branch `backup/1004-quests`, com o jogo de antes.
- **Juntadas:** 270 quests viraram parte de outra. As perguntas (4.510) estão em `js/perguntas/`, com um comentário dizendo de onde vieram. 67 ganharam contexto, porque só faziam sentido na quest de origem ("Round 6: de que cor são os macacões dos guardas?").
- **Repetidas:** 622 perguntas quase iguais a outra ficaram em `quests-guardadas/repetidas.js`.
- **Guardadas:** 519 quests em `quests-guardadas/`, fora do que o jogo carrega.
- **Progresso:** `migraQuests()` em `core.js` usa `js/topicos/juntadas.js` para levar XP, histórico e quests seguidas para a quest que ficou.
- **Free Fire e Battle Royale:** novo nome de "Fortnite e Battle Royale" (o id continua `fortnite`).

### 200 bandeiras e imagens nas perguntas (22/12/2026)

- **Bandeiras:** a quest usa as 200 do projeto, e não só 58. As mais conhecidas (`D.CONHECIDOS`) saem em quase dois terços das perguntas. A bandeira gêmea da resposta certa (Chade e Romênia, Indonésia e Mônaco, Países Baixos e Luxemburgo) não entra nas alternativas.
- **Imagem em qualquer quest:** sexto item da linha, `{ img, alt, credito }`. O formato está em `js/topicos/registrar.js`, e os arquivos ficam em `assets/perguntas/<id>/`.
- **Partida:** as imagens carregam antes da primeira pergunta (espera no máximo 4 segundos), para o relógio não correr com a tela vazia.
- **Trânsito e Placas:** 11 perguntas com placas desenhadas para o jogo. Corrigida a que dizia que a placa de advertência é triangular: no Brasil ela é um losango.

### Pokémon com 1.508 perguntas (22/12/2026)

- **Tamanho:** de 128 para 1.508, em `js/perguntas/pokemon.js`, separadas por assunto. 678 foram escritas à mão (aparência, anime, jogos, líderes, cartas, Pokémon GO, itens, golpes) e 704 montadas a partir dos dados da PokéAPI (evoluções, tipos, fraquezas, regiões, peso, altura e velocidade).
- **Conferência:** nas montadas, a resposta certa e as erradas saem dos dados. Nas escritas à mão, só os nomes, tipos e gerações dos Pokémon foram comparados com os dados; os fatos do anime e dos jogos não foram conferidos um a um em fonte externa.
- **Perguntas "Qual destes…":** `QMAIS` aceita o mesmo texto com outra resposta certa, porque nelas o que muda são as alternativas.
- **Termos:** nesta quest, os tipos passaram a ser sempre "Planta" e "Terrestre" (antes misturavam com "Grama" e "Terra"), e o fenômeno de Paldea virou "Terastalização".
- **Repetidas:** duas perguntas iguais a outras foram para `quests-guardadas/repetidas.js`.

### Free Fire e Battle Royale com 278 perguntas (22/12/2026)

- **Tamanho:** de 12 para 278, em `js/perguntas/fortnite.js`: 184 novas de Free Fire (básico, modos, mapas, personagens, pets, armas, gírias, campeonatos e parcerias) e 82 de Fortnite, PUBG, Apex Legends, Warzone e do gênero.
- **Fontes:** Wikipédia, Esportelândia, Esports.net, Vandal e buscas. O site Free Fire Mania bloqueia leitura automática e não foi lido.
- **O que ficou de fora:** números que a Garena muda a cada atualização (dano, recarga, pontos de patente) e nomes de habilidade em que as fontes discordam.
- **Pode envelhecer:** as perguntas do bloco de campeonatos valem até o mundial de 2026; as que contam títulos dizem isso no texto.

### Mais perguntas em 97 quests (22/12/2026)

- **Pedido do Tiago:** encher todas de uma vez, em lotes, sem parar para escolher a próxima.
- **Tamanho:** cerca de 4.300 perguntas novas. Nenhuma quest tem mais só 12; a menor tem 45. Tabela Periódica passou de 100.
- **Conferência:** uma ferramenta barrou formato errado e perguntas iguais ou muito parecidas com as que já existiam. Os resultados de futebol de 2025 e 2026 foram pesquisados; o resto veio de conhecimento próprio, com uma releitura, e ainda não foi conferido um a um em fonte externa.
- **Pode envelhecer:** campeões, contagem de títulos e recordes citam o ano sempre que possível.
- **Correções em perguntas antigas:** a que dizia que Casimiro é streamer de Free Fire e Minecraft; as do Palmeiras com Abel Ferreira, que ficaram desatualizadas com a Libertadores de 2026.

### Todas as quests com 100 perguntas ou mais (22/12/2026)

- **Pedido do Tiago:** seguir com a segunda volta até 100 em cada quest.
- **Tamanho:** 96 quests completadas, com 3.930 perguntas novas. O jogo passou de 23.918 para 27.848.
- **Sem lista fixa:** Bandeiras, Capitais e Matemática Rápida criam as perguntas na hora, por isso não entram na conta de 100.
- **Teste:** 12.900 partidas simuladas no navegador (60 por quest), todas com 7 perguntas e 4 alternativas diferentes, e uma partida completa em Memes e Internet.
- **Conferência:** a ferramenta barrou formato errado e perguntas repetidas ou muito parecidas. Foram pesquisados só fatos recentes, como o Carnaval de 2026 e a Moto2 de 2025; o resto veio de conhecimento próprio.
- **Pode envelhecer:** campeões, recordes, youtubers e memes.

### Perguntas conferidas, com 295 correções (22/12/2026)

- **Pedido do Tiago:** conferir as perguntas em fontes externas.
- **O que foi lido:** cerca de 14.500 das 27.848. Entraram todas as que têm data, número, recorde ou nome de pessoa e lugar, todas as de Pokémon, o resto das quests de música, TV, esporte e cultura do Brasil e uma amostra de 400 das demais.
- **Fatos corrigidos (63):** só os casos duvidosos foram buscados, na Wikipédia, em jornais, na ONU e na World Athletics. Alguns estavam errados (Nelson Freire morreu em 2021, "Ladrão" é do Djonga, Maria Rita é filha de César Camargo Mariano); outros mudaram em 2025 e 2026 (Mbappé é o maior artilheiro das Copas, Sawe correu a maratona abaixo de 2 horas, a Apple trocou de CEO, 12 por 8 virou pré-hipertensão).
- **Pokémon:** 712 perguntas de tipo, evolução, região, pedra, peso, altura e velocidade foram comparadas com as tabelas do PokeAPI, sem nenhum erro.
- **Resposta entregue (232):** perguntas que traziam a resposta no próprio enunciado foram reescritas. Ficaram algumas de propósito, como as de charadas e de idiomas.
- **Contagem:** nenhuma quest perdeu perguntas.
- **Pode envelhecer:** recordes, cargos, contagem de títulos e maior cidade do mundo.

### Segunda parte da conferência, com 226 correções (22/12/2026)

- **Pedido do Tiago:** ler as cerca de 13 mil perguntas que faltavam. Com isso, as 27.848 foram lidas.
- **Fatos corrigidos (cerca de 30):** os casos duvidosos foram buscados em fontes externas. Três recordes do atletismo caíram em 2026: Alison dos Santos nos 400 m com barreiras, Ja'Kobe Tharp nos 110 m com barreiras e Josh Kerr na milha. Outros erros: Anita Garibaldi aparecia como italiana, Rubião como o filósofo de "Quincas Borba", a Estrela como dona do War, a graúna como amarela e Halo e Forza Horizon como exclusivos do Xbox.
- **Resposta entregue ou enunciado confuso (o restante):** perguntas reescritas para não trazer a resposta e para ficar claras.
- **Contagem:** nenhuma quest perdeu perguntas.
- **Limite:** foi uma leitura, com busca externa só do que pareceu duvidoso. Ainda pode haver erro.
