/* Quest — conta de teste para desenvolvimento.
   O botão "Entrar com a conta de teste" só aparece quando o jogo roda no próprio computador
   (localhost ou 127.0.0.1). Ele cria esta conta neste navegador, já com tópicos escolhidos,
   ou entra nela se já existir. Também dá para entrar pelo formulário com o e-mail (ou ID) e a senha abaixo.
   Remova este arquivo (e a linha dele no index.html) antes de publicar o jogo. */
window.QTEST = {
  name: 'Conta de Teste',
  email: 'teste@quest.test',
  code: '10000001',
  password: 'quest-teste-123',
  birth: '2000-01-01',
  country: 'br',
  topics: ['capitais', 'futebol', 'cinema', 'ciencia', 'games'],
  follow: ['marina', 'rafa', 'caio', 'santi']
};
