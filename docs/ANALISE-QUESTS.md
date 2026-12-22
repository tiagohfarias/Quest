# Análise: de 1.004 quests para 215

Feita e aplicada em 22/12/2026. O jogo de antes está no branch `backup/1004-quests`.

## Resultado

- **215 quests ficam**, com 17.920 perguntas depois de juntar.
- **270 quests são juntadas** a uma das que ficam, porque eram pedaços do mesmo assunto. Elas levaram 4.510 perguntas; outras 622 eram quase iguais e ficaram em `quests-guardadas/repetidas.js`.
- **519 quests ficam guardadas** em `quests-guardadas/`, para voltar aos poucos.
- Das que ficam, 113 têm 100 perguntas ou mais e 78 têm só 12. Essas 78 são o trabalho principal daqui para a frente.

Antes, 831 das 1.004 quests tinham só cerca de 12 perguntas. Como cada partida usa 7, elas começam a se repetir na segunda partida.

## O que a pesquisa mostrou

| Tema | O que os dados dizem | O que isso muda na lista |
|---|---|---|
| Países, mapas e bandeiras | Dominam os quizzes mais jogados do Sporcle, um dos maiores sites de quiz: "Países do Mundo" tem 47 milhões de partidas, "Bandeiras do Mundo" 14,3 milhões ([Sporcle](https://www.sporcle.com/popular/alltime)) | Bandeiras, Capitais e os continentes ficam |
| Pokémon | "151 Pokémon originais" tem 9,5 milhões de partidas ([Sporcle](https://www.sporcle.com/popular/alltime)). É a franquia que mais faturou no mundo ([Wikipedia](https://en.wikipedia.org/wiki/List_of_highest-grossing_media_franchises)) | Uma quest só, grande, em vez de duas |
| Marcas e logos | "Logos de empresas" tem 7,5 milhões de partidas e "Logos de carros" 3,2 milhões ([Sporcle](https://www.sporcle.com/popular/alltime/2)) | Marcas Famosas recebe Design e Logotipos; Carros recebe Montadoras |
| Harry Potter, Marvel, Pixar, Disney, Friends, Simpsons | Todos aparecem entre os 120 quizzes mais jogados. Harry Potter aparece várias vezes ([Sporcle](https://www.sporcle.com/popular/alltime/3)) | Cada um tem quest própria |
| Tabela Periódica | 6,2 milhões de partidas ([Sporcle](https://www.sporcle.com/popular/alltime)) | Fica, separada de Química |
| Futebol | A Copa liderou as buscas de 2026 no Brasil ([Google](https://blog.google/intl/pt-br/produtos/as-buscas-do-ano-2026/)) e os assuntos do TikTok ([ICL](https://iclnoticias.com.br/tiktok-revela-os-assuntos-que-mais-fizeram/)) | É o esporte com mais quests, com 12 clubes |
| Outros esportes | Segundo o Ibope Repucom, vôlei interessa a 87% dos brasileiros conectados ([2022](https://maquinadoesporte.com.br/?p=90137)), 52% se dizem fãs de basquete ([2022](https://maquinadoesporte.com.br/basquete/volume-de-brasileiros-fas-de-basquete-triplica-na-ultima-decada-aponta-pesquisa-sponsorlink/)) e 35% de futebol americano ([2024](https://maquinadoesporte.com.br/nfl/futebol-americano-desperta-o-interesse-de-41-milhoes-de-brasileiros-aponta-pesquisa/)). O interesse feminino por automobilismo cresceu 49% em cinco anos ([2024](https://maquinadoesporte.com.br/?p=178774)) | Vôlei, Basquete, NBA, Futebol Americano e Fórmula 1 ficam; golfe, críquete e rúgbi saem |
| Música | Funk, sertanejo e pagode foram a força do Spotify no Brasil em 2026 ([SBT News](https://sbtnews.sbt.com.br/noticia/cultura/spotify-bad-bunny-e-mais-ouvido-no-mundo-mc-ryan-no-brasil)). Michael Jackson esteve em alta no YouTube ([YouTube](https://blog.youtube/intl/pt-br/culture-and-trends/os-principais-criadores-musicas-e-temas-em-alta-do-youtube-no-brasil-em-2026/)) | Ficam os gêneros brasileiros e poucos artistas gigantes |
| Animes | Jujutsu Kaisen esteve em alta no YouTube no Brasil e, com Demon Slayer, lidera entre fãs brasileiros ([Omelete](https://www.omelete.com.br/mangas-animes/comedia-e-drama-lideram-preferencia-fas-brasileiros-de-anime-aniquim)) | Cinco quests: Animes, Animes Modernos, Naruto, One Piece e Dragon Ball |
| Games | Free Fire e Roblox estão entre os mais populares no celular ([Estado de Minas](https://www.em.com.br/tecnologia/2026/07/7466703-brasil-lidera-jogos-mobile-confira-os-games-mais-populares.html)); GTA 6 esteve em alta no Google e no YouTube | Uma das categorias com mais quests |

## Como escolhi

Cada quest precisava passar em três perguntas, nesta ordem:

1. **Muita gente gosta?** Usei os dados acima e os acessos aos artigos da Wikipédia em português nos últimos 60 dias, para cerca de 450 temas.
2. **Dá para fazer centenas de perguntas?** Temas estreitos, como Frozen ou Lisboa, foram juntados a um tema maior ou guardados.
3. **Rende imagem?** Usei como desempate.

A escolha final é julgamento meu em cima desses dados, não uma conta automática.

## O que mudou na hora de aplicar

Ao ler as perguntas, alguns encaixes da proposta não funcionavam. As 215 quests são as mesmas; mudou só o destino de algumas:

- **Seis foram guardadas em vez de juntadas**, porque encheriam a quest de outro assunto: Lutas e Artes Marciais, Boxe, Lendas do Boxe (iriam para UFC), Esportes Coletivos (Vôlei), Rios e Lagos (Geografia do Brasil) e Prêmio Nobel (Grandes Cientistas).
- **Quatorze foram para uma quest mais adequada.** Por exemplo, Hits dos Anos 90 e 2000 foram para Rock & Pop, e não para Hits dos Anos 80.

## Limites da pesquisa

- O Sporcle tem público principalmente americano. Por isso cruzei com dados do Brasil.
- Não consegui abrir os rankings do QuizUp, do JetPunk e do Racha Cuca, que bloquearam o acesso. Também não achei números por tema do TikTok nem do X no Brasil.
- As listas do Google mostram o que mais cresceu no ano, não o que é mais buscado sempre.
- Os acessos da Wikipédia são um sinal fraco: a eleição de 2026 inflou os temas de política, e o artigo "Bandeira", por exemplo, tem poucos acessos apesar de o quiz ser um sucesso.

## Por onde começar a encher

Primeira leva sugerida, com temas muito fortes que hoje têm cerca de 12 perguntas:

1. **Franquias:** Universo Marvel, Batman, Pixar, Os Simpsons, Friends, Chaves, Naruto, Dragon Ball, One Piece, Animes Modernos.
2. **Games:** Minecraft, Roblox, GTA, Super Mario, Free Fire e Battle Royale.
3. **Futebol:** Flamengo, Corinthians, Palmeiras, São Paulo, Seleção Brasileira, Libertadores, Champions League.
4. **Conhecimento com imagem:** Marcas Famosas, Tabela Periódica, Sistema Solar, Pinturas Famosas, Trânsito e Placas.

Pokémon e Bandeiras também entram já, mesmo sem estar vazias:

- **Pokémon** tem 121 perguntas e pode passar de mil: tipos, evoluções, regiões, golpes, ginásios e "quem é esse Pokémon?".
- **Bandeiras** hoje sorteia só 58 países, mas o projeto já tem as bandeiras de 200. Dá para liberar as outras 142 sem procurar nenhuma imagem.

## Pontos de atenção

- **Só Bandeiras mostra imagem hoje.** A tela da partida já aceita imagem, mas o formato das perguntas escritas à mão ainda não. É um ajuste pequeno no código, e precisa vir antes das perguntas com foto.
- **Free Fire e Battle Royale** é o novo nome de "Fortnite e Battle Royale". Ainda faltam perguntas de Free Fire.
- **Imagens têm dono.** Bandeiras, mapas, fotos de animais com licença livre e pinturas antigas são seguras. Desenhos de Pokémon, cenas de filmes, escudos de clubes e logos são protegidos: antes de abrir o jogo ao público, vale decidir com cuidado como usar.
- **Futebol Feminino** entrou também por causa da Copa de 2027, que será no Brasil.

## A lista, por categoria

"Recebe" são as quests que somem da grade e entregam as perguntas para esta. "Sim" em Imagem marca as que rendem perguntas com imagem.

### Filmes e TV: de 89 para 32

| Quest | Perguntas hoje | Imagem | Recebe |
|---|---|---|---|
| Cinema | 173 |  | Filmes dos Anos 80 e 90, Cinema Clássico, Cinema do Mundo, Diretores de Cinema, Christopher Nolan, Hitchcock, Prêmios e Festivais |
| Séries | 218 |  | Sitcoms Americanas, Séries de Streaming, Round 6 (Squid Game), Wandinha, The Walking Dead e Zumbis, Grey's Anatomy, Bridgerton, Séries de Gângster, Séries Britânicas, Séries Policiais |
| Novelas | 125 |  | Novelas Mexicanas, Novelas do Mundo |
| Desenhos Animados | 155 |  | Desenhos dos Anos 90, Desenhos Clássicos, Avatar: A Lenda de Aang, Desenhos Infantis |
| Super-heróis | 111 |  |  |
| Disney | 130 |  | Princesas Disney, Frozen |
| Star Wars | 117 |  | Star Wars: Personagens |
| Harry Potter | 116 |  |  |
| Animes e Mangás | 143 |  | Studio Ghibli, Mangás, Tokusatsu |
| Oscar | 110 |  |  |
| Filmes de Terror | 112 |  |  |
| Ficção Científica | 159 |  | Matrix e Cyberpunk, Star Trek, Exterminador e Alien, De Volta para o Futuro, Jurassic Park |
| Pixar | 24 |  | Toy Story |
| O Senhor dos Anéis | 12 |  |  |
| Os Simpsons | 12 |  |  |
| Friends | 12 |  |  |
| Chaves e Chapolin | 12 |  |  |
| Cinema Brasileiro | 12 |  |  |
| Dragon Ball | 12 |  |  |
| Naruto | 12 |  |  |
| One Piece | 12 |  |  |
| Game of Thrones | 12 |  |  |
| Stranger Things | 12 |  |  |
| Breaking Bad | 12 |  |  |
| Shrek e DreamWorks | 24 |  | DreamWorks e Illumination |
| Reality Shows | 12 |  |  |
| Bob Esponja | 12 |  |  |
| Doramas e K-dramas | 12 |  |  |
| Universo Marvel (MCU) | 12 |  |  |
| Batman e DC | 12 |  |  |
| Turma da Mônica | 12 |  |  |
| Animes Modernos | 12 |  |  |

### Música: de 73 para 20

| Quest | Perguntas hoje | Imagem | Recebe |
|---|---|---|---|
| Música Brasileira | 228 |  | Pop Brasileiro, Anitta, Axé Music |
| Rock & Pop | 389 |  | Rock Clássico, Rolling Stones e Pink Floyd, Heavy Metal, Grunge e Rock Alternativo, Punk e Grunge, Elvis Presley, Coldplay e U2, Disco e Anos 70, Hits dos Anos 2000, Hits dos Anos 90, Pop Atual |
| Música Clássica | 126 |  | Grandes Compositores, Ópera |
| Beatles | 114 |  |  |
| Rap e Hip-hop | 119 |  | Hip-Hop Americano |
| Sertanejo | 110 |  | Sertanejo Universitário, Feminejo |
| Samba e Pagode | 193 |  | Pagode, Escolas de Samba |
| Instrumentos Musicais | 118 | Sim | Instrumentos do Mundo |
| K-pop | 113 |  | BTS |
| Rock Nacional | 107 |  | Rock BR Anos 80 |
| MPB | 225 |  | Bossa Nova, Tropicália, Jovem Guarda |
| Funk Brasileiro | 101 |  |  |
| Forró e Baião | 102 |  |  |
| Música Gospel | 12 |  |  |
| Michael Jackson | 12 |  |  |
| Queen | 12 |  |  |
| Divas do Pop | 71 |  | Madonna, Beyoncé, Adele, Lady Gaga, Shakira |
| Hits dos Anos 80 | 12 |  |  |
| Rap e Trap Nacional | 12 |  |  |
| Taylor Swift | 12 |  |  |

### Esportes: de 81 para 32

| Quest | Perguntas hoje | Imagem | Recebe |
|---|---|---|---|
| Futebol | 153 |  | Regras do Futebol, Estádios Famosos, Futebol Italiano, Futebol Alemão, Futebol Argentino |
| Olimpíadas | 350 |  | Atletismo, Natação, Ginástica, Esporte Paralímpico, Esportes de Inverno, Lendas do Atletismo, Lendas da Natação, Lendas da Ginástica |
| Fórmula 1 | 126 |  | Fórmula 1 Hoje, Lendas da F1 |
| Basquete | 104 |  |  |
| Tênis | 115 |  | Lendas do Tênis |
| Copa do Mundo | 106 |  |  |
| Vôlei | 100 |  |  |
| Clubes Brasileiros | 111 | Sim | Clubes do Nordeste |
| Futebol Americano | 113 |  |  |
| Lendas do Futebol | 72 | Sim | Pelé, Maradona, Ronaldo e Ronaldinho, Futebol Francês, Grandes Goleiros |
| NBA | 22 |  | Lendas da NBA |
| Flamengo | 12 | Sim |  |
| Corinthians | 12 | Sim |  |
| Palmeiras | 12 | Sim |  |
| São Paulo FC | 12 | Sim |  |
| Santos | 12 | Sim |  |
| Vasco da Gama | 12 | Sim |  |
| Grêmio | 12 | Sim |  |
| Internacional | 12 | Sim |  |
| Cruzeiro | 12 | Sim |  |
| Atlético Mineiro | 12 | Sim |  |
| Botafogo | 12 | Sim |  |
| Fluminense | 12 | Sim |  |
| Copa Libertadores | 12 |  |  |
| Champions League | 24 |  | Real Madrid e Barcelona |
| Futebol Inglês | 12 |  |  |
| Seleção Brasileira | 12 |  |  |
| Futebol Feminino | 12 |  |  |
| Lionel Messi | 12 |  |  |
| Cristiano Ronaldo | 12 |  |  |
| Neymar | 12 |  |  |
| UFC e MMA | 12 |  |  |

### Ciência: de 64 para 13

| Quest | Perguntas hoje | Imagem | Recebe |
|---|---|---|---|
| Ciência | 129 |  | Experimentos Famosos, Ciência Maluca |
| Corpo Humano | 249 |  | Saúde e Medicina, Cérebro e Mente, Ossos e Músculos, Coração e Sangue, Digestão e Estômago, Os Cinco Sentidos |
| Espaço | 145 | Sim | Corrida Espacial, Buracos Negros, Estrelas e Constelações, Agências Espaciais, Exploração Espacial |
| Animais | 456 | Sim | Aves, Insetos, Répteis e Anfíbios, Animais da Savana, Recordes do Reino Animal, Filhotes e Bebês Animais, Fauna Sul-Americana |
| Dinossauros | 236 | Sim | Dinossauros Famosos, Animais Extintos, Era do Gelo |
| Química | 118 |  | Química do Dia a Dia |
| Física | 134 |  | Eletricidade e Magnetismo, Luz, Som e Cores, Física Moderna |
| Biologia | 332 |  | Genética e DNA, Evolução e Darwin, Plantas |
| Oceanos e Vida Marinha | 140 | Sim | Baleias e Golfinhos, Criaturas do Fundo do Mar, Polvos, Lulas e Águas-vivas |
| Matemática | 135 |  | Formas e Geometria, Números Famosos |
| Sistema Solar | 47 | Sim | Marte, A Lua, O Sol, Nossa Estrela |
| Tabela Periódica | 12 |  |  |
| Grandes Cientistas | 23 |  | Mulheres na Ciência |

### Natureza e Animais: de 58 para 5

| Quest | Perguntas hoje | Imagem | Recebe |
|---|---|---|---|
| Tubarões | 101 | Sim |  |
| Grandes Felinos | 109 | Sim |  |
| Animais do Brasil | 122 | Sim | Pantanal e Cerrado |
| Animais Peçonhentos | 131 | Sim | Cobras e Serpentes, Aranhas e Escorpiões |
| Amazônia | 116 |  |  |

### Tecnologia: de 51 para 7

| Quest | Perguntas hoje | Imagem | Recebe |
|---|---|---|---|
| Tecnologia e Internet | 238 |  | História da Computação, História da Internet, Google e Microsoft, Apple, Celulares, Gigantes da Tecnologia |
| Invenções | 129 |  | Invenções do Dia a Dia, Invenções por Acidente |
| Programação | 112 |  |  |
| Redes Sociais e Apps | 118 |  | WhatsApp e E-mail |
| Inteligência Artificial | 106 |  |  |
| Aviação | 108 | Sim |  |
| YouTube e Criadores | 24 |  | Twitch e Streamers |

### Geografia: de 97 para 18

| Quest | Perguntas hoje | Imagem | Recebe |
|---|---|---|---|
| Capitais do Mundo | geradas na hora | Sim |  |
| Bandeiras | geradas na hora | Sim |  |
| Geografia do Brasil | 205 |  | Biomas do Brasil |
| Maravilhas do Mundo | 124 | Sim | Patrimônio Mundial, Estátuas e Monumentos |
| Países da Europa | 148 | Sim | Alemanha, Rússia, Suíça e Áustria, Escandinávia |
| África | 130 | Sim | África do Sul, Egito Hoje, Norte da África |
| Ásia | 134 | Sim | Índia, Coreia do Sul, Sudeste Asiático |
| América Latina | 139 | Sim | Argentina, Chile, Colômbia, Peru |
| Estados Unidos | 137 | Sim | Estados Americanos, Nova York, Los Angeles e Hollywood |
| Cidades do Mundo | 142 | Sim | Paris, Londres, Tóquio |
| Japão | 12 |  |  |
| China | 12 |  |  |
| Portugal | 12 |  |  |
| Itália | 23 |  | Roma e Vaticano |
| França | 12 |  |  |
| México | 12 |  |  |
| Reino Unido | 24 |  | The Crown e Família Real |
| Espanha | 12 |  |  |

### Brasil: de 58 para 8

| Quest | Perguntas hoje | Imagem | Recebe |
|---|---|---|---|
| Capitais do Brasil | 104 | Sim |  |
| Folclore Brasileiro | 212 |  | Festas Populares |
| Culinária Brasileira | 150 |  | Comida Nordestina, Comida Mineira, Doces Brasileiros, Cozinha Baiana |
| TV Brasileira | 137 |  | TV Infantil Brasileira, Programas de Auditório, Humor Brasileiro |
| Cidades Brasileiras | 188 | Sim | Bahia, Minas Gerais, Rio Grande do Sul, Pernambuco, Paraná, Santa Catarina, Ceará |
| São Paulo | 12 |  |  |
| Rio de Janeiro | 12 | Sim |  |
| Carnaval pelo Brasil | 12 |  |  |

### Games: de 56 para 20

| Quest | Perguntas hoje | Imagem | Recebe |
|---|---|---|---|
| Games | 126 |  | Games no Brasil, Jogos Indie |
| Nintendo | 122 |  | Consoles da Nintendo, Kirby, DK e Metroid |
| Pokémon | 128 | Sim | Jogos de Pokémon |
| Jogos Retrô | 115 |  | Fliperamas e Games Retrô |
| Xadrez | 124 | Sim | Lendas do Xadrez |
| Tabuleiro e Cartas | 125 |  | Tabuleiro Moderno, Cartas Colecionáveis |
| História dos Consoles | 130 |  | PlayStation e Xbox, Xbox e Halo |
| Minecraft | 12 |  |  |
| The Legend of Zelda | 12 |  |  |
| Sonic e Sega | 12 |  |  |
| Jogos de Luta | 12 |  |  |
| GTA e Mundo Aberto | 12 |  |  |
| Jogos de Tiro (FPS) | 34 |  | Games de Tiro, Valve, Steam e Half-Life |
| League of Legends | 12 |  |  |
| Super Mario | 12 |  |  |
| Games de Futebol | 12 |  |  |
| Free Fire e Battle Royale | 12 |  |  |
| Games de Terror | 20 |  | Resident Evil |
| Jogos de Celular | 12 |  |  |
| Roblox | 12 |  |  |

### Arte e Cultura: de 47 para 4

| Quest | Perguntas hoje | Imagem | Recebe |
|---|---|---|---|
| Artes Visuais | 221 | Sim | Renascimento, Impressionismo, Arte Brasileira |
| Arquitetura | 138 | Sim | Arranha-céus, Arquitetos Famosos, Castelos e Fortalezas |
| Quadrinhos | 124 | Sim | HQs Europeias e Tirinhas |
| Pinturas Famosas | 58 | Sim | Van Gogh, Leonardo da Vinci, Pintores Modernos, Michelangelo e Rafael |

### Livros e Literatura: de 47 para 4

| Quest | Perguntas hoje | Imagem | Recebe |
|---|---|---|---|
| Machado de Assis | 12 |  |  |
| Contos de Fadas | 24 |  | Fábulas |
| Shakespeare | 12 |  |  |
| Sagas Juvenis | 12 |  |  |

### Idiomas: de 44 para 5

| Quest | Perguntas hoje | Imagem | Recebe |
|---|---|---|---|
| Língua Portuguesa | 142 |  | Ortografia, Sinônimos, Coletivos |
| Inglês | 135 |  | Falsos Amigos, Inglês UK x EUA |
| Espanhol | 114 |  |  |
| Expressões Populares | 134 |  | Gírias e Sotaques, Provérbios do Mundo |
| Japonês Básico | 12 | Sim |  |

### Estilo de vida: de 51 para 8

| Quest | Perguntas hoje | Imagem | Recebe |
|---|---|---|---|
| Moda | 120 | Sim | Grifes e Estilistas, Grandes Estilistas |
| Carros | 128 | Sim | Montadoras e Modelos, Carros Elétricos |
| Cachorros | 116 | Sim | Raças de Cães |
| Gatos | 109 | Sim |  |
| Doces e Sobremesas | 125 | Sim | Sobremesas do Mundo, Bolos e Confeitaria |
| Motos | 23 | Sim | MotoGP |
| Signos e Astrologia | 22 |  | Horóscopo Chinês |
| Trânsito e Placas | 12 | Sim |  |

### Comida e Bebida: de 61 para 6

| Quest | Perguntas hoje | Imagem | Recebe |
|---|---|---|---|
| Cozinha Italiana | 141 | Sim | Pizza, Massas e Macarrão |
| Cozinha Japonesa | 120 | Sim | Sushi |
| Frutas | 113 | Sim |  |
| Chocolate | 110 |  |  |
| Churrasco | 114 |  | Cortes de Carne |
| Fast Food e Lanches | 35 |  | Sanduíches do Mundo, Bebidas e Refrigerantes |

### História: de 68 para 16

| Quest | Perguntas hoje | Imagem | Recebe |
|---|---|---|---|
| Brasil Colônia | 124 |  | Inconfidência Mineira |
| Brasil Império | 128 |  | Guerra do Paraguai, Família Imperial |
| Brasil República | 137 |  | Era Vargas e JK, Revoltas do Brasil, Cangaço |
| Egito Antigo | 128 | Sim | Faraós Famosos, Mitologia Egípcia |
| Roma Antiga | 124 |  | Deuses Romanos |
| Grécia Antiga | 118 |  | Alexandre, o Grande |
| Idade Média | 126 |  | Cruzadas e Cavaleiros, Joana d'Arc |
| 1ª Guerra Mundial | 106 |  |  |
| 2ª Guerra Mundial | 117 |  |  |
| Guerra Fria | 111 |  | União Soviética |
| Presidentes do Brasil | 114 |  |  |
| Mulheres na História | 116 |  | Rainhas e Imperatrizes |
| Vikings | 12 |  |  |
| Ditadura Militar | 12 |  |  |
| Piratas da História | 12 |  |  |
| Titanic | 12 |  |  |

### Conhecimentos gerais: de 59 para 17

| Quest | Perguntas hoje | Imagem | Recebe |
|---|---|---|---|
| História | 345 |  | Revoluções, Napoleão e a França, Revolução Industrial, Grandes Navegações, Pestes e Pandemias |
| Mitologia | 113 |  | Heróis Gregos |
| Literatura | 183 |  | Clássicos da Literatura, Poesia Brasileira, Sherlock Holmes, Agatha Christie, Terror nos Livros, Best-sellers Mundiais, Fantasia nos Livros |
| Culinária | 120 |  | Termos de Cozinha |
| Matemática Rápida | geradas na hora |  |  |
| Filosofia | 108 |  |  |
| Economia e Dinheiro | 136 |  | Bitcoin e Criptomoedas, Finanças Pessoais, Bilionários |
| Religiões do Mundo | 121 |  | Orixás e Mitos Africanos |
| Mitologia Nórdica | 115 |  |  |
| Histórias da Bíblia | 117 |  |  |
| Marcas Famosas | 32 | Sim | Design e Logotipos, Marcas Brasileiras |
| Curiosidades do Mundo | 12 |  |  |
| Recordes Mundiais | 12 |  |  |
| Memes e Internet | 12 |  |  |
| Emojis | 12 | Sim |  |
| Lendas Urbanas | 35 |  | Mistérios do Mundo, Teorias da Conspiração |
| Charadas e Lógica | 36 |  | Ilusões de Ótica, Códigos Secretos |

## Guardadas para depois (519)

Saem da grade, mas as perguntas ficam salvas no projeto para voltarem quando fizer sentido.

**Filmes e TV (18):** 007 James Bond, Piratas do Caribe, Bollywood, Filmes de Ação, Séries Europeias, Indiana Jones, Filmes de Espião, Filmes de Esporte, Barbie e Bonecas, Séries Latinas, Filmes de Carro, Filmes de Desastre, Filmes de Natal, Musicais no Cinema, Faroeste e Westerns, Comédias Românticas, Godzilla e Kaijus, Dublagem.

**Música (21):** Jazz e Blues, Teoria Musical, Reggae, Música Eletrônica, Blues e Soul, Boy Bands e Girl Groups, Trilhas Sonoras, Reggaeton e Música Latina, Salsa e Merengue, Flamenco, Fado e Tango, Country e Folk, Eurovision, J-pop, Festivais de Música, Elton John, Hinos Nacionais, Músicas de Natal, Clipes Famosos, Sucessos Únicos, Canções de Protesto, Afrobeats.

**Esportes (23):** Lutas e Artes Marciais, Ciclismo, Surfe e Skate, Boxe, Golfe, Tiro com Arco e Esgrima, Críquete, Rúgbi, Beisebol, Hóquei no Gelo, Maratonas e Corridas, Sumô e Lutas Tradicionais, Artes Marciais do Mundo, Luta Livre (WWE), Lendas do Boxe, Mascotes Esportivos, Esportes Coletivos, Pingue-pongue, Cavalos e Hipismo, Esportes Radicais, Escalada e Montanhismo, Esportes Aquáticos, Rodeios e Vaquejadas.

**Ciência (24):** Geologia e a Terra, Tempo e Clima, Nutrição, Energia, Micróbios e Vírus, Vulcões e Terremotos, Terremotos e Placas, Vacinas e Doenças, Ecologia, DNA e Herança, Eclipses e Cometas, História da Medicina, Fungos e Cogumelos, Rochas e Minerais, Vida Fora da Terra, Imunidade, Pré-história, Água, Fogo, Calor e Temperatura, Pulmões e Respiração, Remédios e Farmácia, Plástico, Vidro e Materiais, Matemáticos Famosos, Pele, Cabelo e Unhas.

**Natureza e Animais (39):** Cavalos, Primatas, Árvores e Florestas, Aves do Mundo, Bichos de Estimação, Animais Polares, Animais da Austrália, Ursos, Lobos e Raposas, Sapos e Anfíbios, Migração Animal, Recifes de Coral, Aves Exóticas, Animais da Ásia, Animais Ameaçados, Borboletas e Abelhas, Árvores do Mundo, Flores, Desertos, Cavernas e Grutas, Cachoeiras e Lagos, Golfinhos e Focas, Elefantes, Corujas e Aves de Rapina, Roedores, Tartarugas e Jabutis, Animais da Fazenda, Morcegos, Crocodilos e Jacarés, Papagaios e Araras, Peixes de Aquário, Camuflagem Animal, Animais da Noite, Cactos e Suculentas, Animais da Europa, Plantas Carnívoras, Comunicação Animal, Gelo, Geleiras e Antártida, Caatinga e Mangues, Fauna Norte-Americana.

**Tecnologia (31):** Segurança Digital, Robótica, Hardware e PC Gamer, Streaming e Apps, Satélites e GPS, Hackers, Celulares e Apps, Tecnologia Retrô, Trens Famosos, Pontes, Túneis e Canais, Navios e Submarinos, Invenções da Casa, Gadgets e Eletrônicos, Impressão 3D e Fabricação, Nuvem, Dados e Wi-Fi, Baterias, História do Rádio e da TV, Fundadores da Tecnologia, Partes do Computador, Drones, Realidade Virtual, Casa Inteligente, Wikipédia e Enciclopédias, Atalhos de Teclado, Siglas da Tecnologia, Som, Fones e Áudio, Trabalho Remoto, Lâmpadas e Iluminação, Apps do Dia a Dia, Chips e Processadores, Do Orelhão ao 5G.

**Geografia (57):** Rios e Lagos, Montanhas, Ilhas do Mundo, Moedas do Mundo, Austrália, Canadá, Cuba e Caribe, Grécia Hoje, Turquia, Holanda e Bélgica, Irlanda e Escócia, Nova Zelândia e Oceania, Uruguai e Paraguai, Bolívia e Equador, Oriente Médio, Islândia e Groenlândia, Leste Europeu, África Ocidental, África Oriental, Venezuela e Guianas, Nepal e Vizinhos, Ilhas Paradisíacas, Vietnã, Indonésia, Filipinas, Dubai e Emirados, Arábia e Vizinhos, Paraguai, Equador, Ilhas do Caribe, América Central, Áustria e Bélgica, Singapura e Malásia, Barcelona, Berlim, Amsterdã, Las Vegas, Buenos Aires, Cidade do México, Hong Kong e Macau, Veneza e Florença, Praga, Viena e Budapeste, Seul, Sydney, Istambul, Lisboa, Kyoto, Madri, Chicago, São Francisco, Jerusalém, Cidade do Cabo, Pequenos Países, Países Bálticos, Ásia Central, Havaí e Polinésia, Patagônia e Terra do Fogo.

**Brasil (35):** Símbolos do Brasil, Brasília, Amazonas e Pará, Goiás, Mato Grosso e MS, Espírito Santo, Maranhão e Piauí, Paraíba e RN, Alagoas e Sergipe, Estados do Norte, Distrito Federal, Piauí, Rio Grande do Norte, Sergipe, Tocantins, Mato Grosso do Sul, Pará, Capoeira, Praias do Brasil, Cidades Históricas, Acre, Amapá, Roraima, Rondônia, Manaus e Amazonas, São Luís e Lençóis, Paraíba, Alagoas, Cataratas do Iguaçu e Foz, Parques Nacionais, Imigração no Brasil, Inventores Brasileiros, Brasil Holandês, Copa 2014 e Rio 2016, Festas Religiosas.

**Games (22):** RPGs Japoneses, eSports, Simuladores, Assassin's Creed, Games de Corrida, RPGs Ocidentais, Sobrevivência e Sandbox, Quebra-cabeças, Jogos de Festa, God of War, The Last of Us, Elden Ring e Jogos Souls, Jogos Fofos, Mascotes do PlayStation, Clássicos do PC, Games de Esporte, Games de Música, Tabuleiro Antigo, Speedruns, Blizzard, Games no Cinema, Easter Eggs.

**Arte e Cultura (33):** Fotografia, Teatro, Dança, Museus do Mundo, Semana de 22 e Modernismo, Arte de Rua, Circo e Mágica, Escultura, Musicais e Broadway, Arte Japonesa, Arte Moderna, Frida Kahlo e Arte Mexicana, Fotos Históricas, Balé e Dança Clássica, Artesanato do Mundo, Dalí e o Surrealismo, Andy Warhol e a Pop Art, Barroco e Aleijadinho, Arte Africana, Arte Indígena, Cartuns e Charges, Mestres Holandeses, Animação e Stop-motion, Museus do Brasil, Art Nouveau e Déco, Catedrais Góticas, Arte Islâmica e Mosaicos, Cerâmica e Porcelana, Arte Digital e Pixel Art, Expressionismo, Mulheres Artistas, Arte Chinesa e Caligrafia, Arquitetura Moderna.

**Livros e Literatura (32):** Romances Policiais, Sítio do Picapau, Distopias e Ficção, Literatura Latina, Literatura Russa, Literatura Portuguesa, Clássicos Ingleses, Literatura Francesa, Literatura Americana, Poesia do Mundo, Literatura Asiática, Grandes Escritoras, Livros Infantis do Mundo, Dom Quixote, Monstros da Literatura, Aventuras Clássicas, Jorge Amado e Clarice, Autores Brasileiros, Livros que Fazem Pensar, Camões e Pessoa, Cordel e Repente, Austen e as Brontë, Romances Clássicos, Jornais e Jornalismo, Cronistas Brasileiros, Livros no Cinema, Biografias, Primeiras Frases, Prêmios Literários, Bibliotecas, Literatura Africana, Literatura Infantil.

**Idiomas (33):** Francês, Italiano, Alemão, Línguas do Mundo, Latim e Expressões, Palavras de Origem Tupi, Chinês Mandarim, Língua Árabe, Russo e Cirílico, Línguas de Sinais, Coreano Básico, Língua Grega, Línguas da Índia, Línguas Curiosas, Escritas e Alfabetos, Palavras Intraduzíveis, Estrangeirismos, Português PT x BR, Trava-línguas, Nomes de Países, Turco Básico, Hebraico, Línguas da África, Línguas Indígenas, Nomes e Sobrenomes, Onomatopeias, Línguas Nórdicas, Espanhol pelo Mundo, Catalão e Basco, Línguas Celtas, Línguas Mortas, Línguas Asiáticas, Línguas Eslavas.

**Estilo de vida (40):** Café, Jardinagem, Treino e Exercício, Primeiros Socorros, Casa e Cozinha, Sono e Bem-estar, Viagens e Turismo, Profissões, Etiqueta no Mundo, Casa Organizada, Ioga e Meditação, Festas e Casamentos, Mente e Psicologia, Perfumes e Cosméticos, Cabelos e Penteados, Joias e Pedras Preciosas, Tênis e Sneakers, Camping, Hotéis de Luxo, Bebês e Família, Escolas pelo Mundo, Vida Digital, Hobbies e Passatempos, Tatuagens e Piercings, Maquiagem e Pele, Roupas e Tecidos, Supermercado, Dentes e Dentista, Óculos e Visão, Aeroportos, Amizade, Casa, Aluguel e Mudança, Avós, Idosos e Longevidade, Bicicleta e Mobilidade, Bares e Botecos, Banho e Higiene, Feira Livre, Viagens de Carro, Chapéus e Bolsas, Sapatos e Calçados.

**Comida e Bebida (42):** Cozinha Mexicana, Queijos, Temperos e Especiarias, Chás, Cozinha Árabe, Cozinha Chinesa, Cozinha Indiana, Pães e Padaria, Vinhos e Cervejas, Comida Saudável, Cozinha Francesa, Cozinha Tailandesa, Cozinha Coreana, Cozinha Peruana, Cozinha Espanhola, Cozinha Grega e Turca, Cozinhas da África, Comida de Rua do Mundo, Drinks e Coquetéis, Sorvetes e Gelados, Comida Picante, Café da Manhã, Comidas Exóticas, Chefs Famosos, Sopas do Mundo, Cozinha Portuguesa, Cozinha Alemã, Cozinha Argentina, Cozinha Britânica, Peixes e Frutos do Mar, Legumes e Verduras, Molhos e Condimentos, Cozinha do Caribe, Cozinha Amazônica, Cozinha Russa, Cozinha Americana, Salgadinhos de Festa, Castanhas, Nozes e Grãos, Arroz pelo Mundo, Comidas de Festa Junina, Cozinha Gaúcha, Ovos na Cozinha.

**História (38):** Samurais e Japão Antigo, China Antiga, Mesopotâmia, Maias, Astecas e Incas, Povos Indígenas, Escravidão e Resistência, Império Mongol, Império Otomano, Império Britânico, História dos EUA, Apartheid e Mandela, Guerras do Século XX, Ásia Antiga, Grandes Exploradores, Presidentes dos EUA, Gandhi e a Índia, Direitos Civis e Luther King, Pérsia Antiga, Reinos Africanos, Império Bizantino, Rússia Imperial, Guerra Civil dos EUA, Independências Latinas, Os Tudors e Henrique VIII, Era Vitoriana, Habsburgos, Rota da Seda e Marco Polo, Cartago e Aníbal, Exploradores dos Polos, Independência dos EUA, Grandes Discursos, Arqueologia, Guerras Medievais, Celtas e Bárbaros, China Moderna, Japão Moderno, Povos Antigos, Grandes Desastres.

**Conhecimentos gerais (31):** Unidades e Medidas, Prêmio Nobel, Siglas, Datas e Calendário, Datas Festivas, Mitologia Japonesa, Mitologia Hindu, Mitologia Asteca e Maia, Mitos Chineses, Mitos Celtas e Artur, Festas do Mundo, Brinquedos Clássicos, Natal pelo Mundo, Halloween e Monstros, Mágica e Ilusionistas, Parques de Diversão, Cores e Seus Significados, Superstições do Mundo, Relógios e Fusos, Reis e Rainhas de Hoje, Feriados Nacionais, Fobias e Medos, Correios, Cartas e Selos, Emergências, Nomes de Coisas, Brincadeiras de Rua, Roubos e Golpes, Tesouros Perdidos, Animais Famosos, Profissões que Sumiram, Comunicação Antiga.
