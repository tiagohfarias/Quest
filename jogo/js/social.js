/* Quest — conteúdo social simulado: posts semeados, comentários e respostas no chat. */
(function () {
  'use strict';
  const { D, rng, pick, playerById, topicById, levelInfo, titleFor } = Q;

  const TOPIC_LINES = {
    cinema: ['Revi Central do Brasil ontem. Fernanda Montenegro é outro nível.', 'Quem mais confunde ano de lançamento de filme dos anos 90?'],
    musicabr: ['Errei Pixinguinha achando que era Cartola. Vergonha.', 'Playlist de Clube da Esquina pra estudar: recomendo demais.'],
    rockpop: ['Quem coloca Pink Floyd numa pergunta de 10 segundos não tem coração.', 'Rock in Rio 85 tem pergunta toda semana e eu sempre chuto 1990.'],
    futebol: ['Klose com 16 gols em Copa. Ainda dói.', 'Pergunta do pênalti: 11 metros. Eu chutei 12. Literalmente.'],
    olimpiadas: ['Rebeca Andrade merece uma quest só dela.', 'Maratona é 42,195 km. O 195 é o que pega.'],
    ciencia: ['Au vem de aurum. Nunca mais erro.', 'pH 7 neutro, abaixo ácido. Anotado na mão.'],
    corpo: ['Estribo! Menor osso do corpo! Finalmente.', '23 pares, não 46. A pegadinha clássica.'],
    espaco: ['Ganimedes é maior que Mercúrio, sabiam?', 'Vênus é mais quente que Mercúrio por causa da atmosfera. Eu errei duas vezes.'],
    animais: ['Polvo tem três corações e eu nem um pra perder assim.', 'Onça-pintada é o maior felino das Américas. Puma ficou chateado.'],
    capitais: ['Camberra, não Sydney. Repete comigo.', 'Berna é a capital da Suíça e eu chutei Zurique com toda a confiança.'],
    bandeiras: ['Irlanda e Costa do Marfim na mesma rodada deveria ser proibido.', 'Bandeira da Romênia apareceu e eu travei.'],
    brasil: ['Pico da Neblina > Pico da Bandeira. Anotado.', 'Fernando de Noronha é Pernambuco. Sempre achei que era RN.'],
    games: ['A Tectoy carregou minha infância.', 'Minecraft passou Tetris e ninguém me avisou.'],
    historia: ['Salvador foi capital por mais de 200 anos.', '1453 cai toda hora. Decorem.'],
    mitologia: ['Curupira com os pés pra trás sempre me pega.', 'Perseu e Teseu, nunca lembro quem fez o quê.'],
    literatura: ['Heterônimos do Pessoa: Caeiro, Reis, Campos. De nada.', 'Releitura de Vidas Secas esse mês. Recomendo.'],
    culinaria: ['Tucupi vem da mandioca. Aprendi aqui.', 'Homus é grão-de-bico, e a pergunta ainda tentou me enganar com lentilha.'],
    matematica: ['15% de cabeça em 3 segundos é esporte.', '13 × 7 sob pressão parece cálculo diferencial.'],
    series: ['Terminei a temporada inteira num fim de semana. Sem arrependimentos.', 'Central Perk ou MacLaren\'s? Errei os dois na mesma partida.'],
    novelas: ['Odete Roitman caiu na última rodada e eu acertei com orgulho.', 'Glória Perez escreveu metade das minhas tardes.'],
    animacao: ['Dory é cirurgião-azul. Eu achava que era só "peixe azul".', 'Divertida Mente: Tristeza é azul, Medo é roxo. Anotado.'],
    classica: ['88 teclas no piano. Contei no meu pra ter certeza.', 'Villa-Lobos merecia uma pergunta por partida.'],
    f1: ['Bandeira amarela: sem ultrapassar. Aprendi perdendo.', 'Fittipaldi foi o primeiro campeão brasileiro, não o Piquet!'],
    basquete: ['Aro a 3,05 m. Eu chutei 3 metros cravados.', 'Oscar Mão Santa no Pan de 87. Arrepio só de lembrar.'],
    tenis: ['Guga e o coração no saibro. Sempre acerto essa.', '15, 30, 40. Quem inventou isso?'],
    dinos: ['Aves são dinossauros. Meu papagaio ganhou outro respeito.', 'Pterossauro não é dinossauro. Me pegou de novo.'],
    quimica: ['Ag é prata, Au é ouro. Nunca mais confundo.', 'Nitrogênio é o gás mais abundante no ar, não oxigênio!'],
    tecnologia: ['Um byte, oito bits. O básico que eu errei.', 'Saudade do Orkut, que era do Google.'],
    invencoes: ['Landell de Moura merecia mais fama.', 'Salk é a injeção, Sabin é a gotinha. Agora vai.'],
    maravilhas: ['Petra fica na Jordânia. Eu jurava que era no Egito.', 'Salto Ángel na Venezuela. Iguaçu ficou com ciúme.'],
    arte: ['Abaporu é da Tarsila, não da Anita. Repete comigo.', 'Errei Munch achando que era Van Gogh. Grito interno.'],
    arquitetura: ['Niemeyer fez os prédios, Lúcio Costa fez o plano. Anotado.', 'Lina Bo Bardi e o MASP: amo essa pergunta.'],
    portugues: ['"Mau" é o contrário de bom, "mal" é o contrário de bem. Pronto.', 'Alcateia de lobos! Eu fui de manada.'],
    ingles: ['"Pretend" é fingir. Os falsos cognatos estão me perseguindo.', '"Actually" não é atualmente. Errei de novo.'],
    moda: ['Sola vermelha é Louboutin. Agora sei.', 'Biquíni com nome de atol nuclear. A moda é estranha.'],
    carros: ['Fiat 147 foi o primeiro a álcool. Meu avô tinha um!', 'Quatro anéis da Audi. Contei no estacionamento.'],
    filosofia: ['Hobbes escreveu o Leviatã. Fiquei na dúvida com Locke.', 'Só sei que nada sei, e perdi por isso.'],
    economia: ['Selic é a taxa básica, IPCA é a inflação. Agora fixou.', 'Juros compostos são juros sobre juros. Simples assim.']
  };
  const GENERIC = [
    'Fechei 7 de 7 em {t} hoje. Quem me desafia?',
    'Perdi na última pergunta, a que vale dobro. De novo.',
    'Dica pra quem começou agora em {t}: velocidade conta tanto quanto acertar.',
    'Procurando rival à altura em {t}. Topa?',
    'As perguntas de {t} hoje estavam pesadas.',
    'Quatro pontos. Perdi por quatro pontos.',
    'Virei na última rodada. Melhor sensação do jogo.'
  ];
  const COMMENTS = ['Kkkk acontece', 'Bora revanche?', 'Essa eu também errei', 'Boa demais!', 'Me desafia que eu te mostro', 'Verdade', 'Que virada!', 'Anotado', 'Nunca mais esqueço essa'];
  const HOUR = 3600e3;
  const t0 = Date.now();

  const cache = {};
  function seedPosts(tid) {
    if (cache[tid]) return cache[tid];
    const r = rng('posts:' + tid), t = topicById[tid];
    const fans = D.PLAYERS.filter((p) => p.favs.includes(tid));
    const others = D.PLAYERS.filter((p) => !p.favs.includes(tid));
    const out = []; let age = r() * 2;
    for (let i = 0; i < 9; i++) {
      const author = r() < .65 && fans.length ? pick(fans, r) : pick(others, r);
      age += .5 + r() * 9;
      const kind = r(); let post;
      const base = { id: `s:${tid}:${i}`, author: author.id, topic: tid, ts: t0 - age * HOUR, likesBase: Math.floor(r() * 48), comments: [] };
      if (kind < .62) {
        const line = TOPIC_LINES[tid] && r() < .45 ? pick(TOPIC_LINES[tid], r) : pick(GENERIC, r).replace('{t}', t.name);
        post = { ...base, type: 'text', text: line };
      } else if (kind < .82) {
        const lvl = 4 + Math.floor(r() * 30);
        post = { ...base, type: 'level', level: lvl, title: titleFor(tid, lvl) };
      } else {
        const opp = pick(D.PLAYERS.filter((p) => p.id !== author.id), r);
        const a = 90 + Math.floor(r() * 70), b = 30 + Math.floor(r() * (a - 40));
        post = { ...base, type: 'win', opp: opp.id, score: [a, b] };
      }
      const nc = Math.floor(r() * 3.4);
      for (let k = 0; k < nc; k++) post.comments.push({ author: pick(D.PLAYERS, r).id, text: pick(COMMENTS, r), ts: post.ts + (k + 1) * 600e3 });
      out.push(post);
    }
    return (cache[tid] = out);
  }
  function allSeeded() { return D.TOPICS.flatMap((t) => seedPosts(t.id)); }

  // Respostas no chat
  const REPLIES = {
    hello: ['Opa! Tudo certo?', 'E aí! Bora jogar?', 'Fala! Vi teu nome no ranking.'],
    challenge: ['Fechado. Me desafia em {f} que eu aceito.', 'Só se for em {f}, aí eu tenho chance.', 'Bora! Mas pega leve na última pergunta.'],
    gg: ['Boa partida! Revanche já já.', 'Jogou muito. Da próxima eu levo.', 'Aquela pergunta final foi cruel.'],
    generic: ['Haha verdade', 'Tô jogando {f} agora, depois te chamo', 'Já viu o ranking de {f} hoje?', 'Pode crer', 'Sério? Nunca tinha pensado nisso']
  };
  function reply(pid, text) {
    const p = playerById[pid], f = topicById[p.favs[0]].name;
    const s = text.toLowerCase();
    let pool = REPLIES.generic;
    if (/^(oi|ol[aá]|e a[ií]|opa|fala|salve|bom dia|boa tarde|boa noite)/.test(s)) pool = REPLIES.hello;
    else if (/desaf|partida|jogar|revanche|bora/.test(s)) pool = REPLIES.challenge;
    else if (/gg|boa|parab|jogou/.test(s)) pool = REPLIES.gg;
    return pick(pool).replace('{f}', f);
  }
  function opener(pid) { const p = playerById[pid]; return `Oi! Vi que você também joga ${topicById[p.favs[0]].name}. Bora uma partida?`; }

  Q.social = { seedPosts, allSeeded, reply, opener, COMMENTS };
})();
