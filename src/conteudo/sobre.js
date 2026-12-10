// =====================================================================
// PÁGINA "SOBRE" — história, atividades, diretoria e ideais
// =====================================================================

export const CAPA_SOBRE = {
  foto: '/fotos/clube/sobre-capa.jpg',
  titulo: 'Nossa história',
  texto: 'Conheça a trajetória, as pessoas e os ideais que movem o Clube Amazônia.',
}

export const HISTORIA = {
  introducao: [
    'Tudo começou com um desejo de alguns jovens da Igreja Central de Barueri: ter um Clube de Desbravadores ativo, à altura do que os juvenis e adolescentes da igreja esperavam.',
    'Em 19 de janeiro de 2002, jovens e líderes se reuniram para tirar a ideia do papel. Alguns já tinham dirigido outros clubes, como Reginaldo Morais e Roberto Gomes (Clube Silvestre) e Jarbas Borges (Marechal Rondon). Outros nunca tinham feito parte de um clube, mas queriam ajudar de algum jeito.',
    'O clube nasceu em 3 de março de 2002, dia da primeira reunião e das primeiras inscrições: vinte desbravadores e oito membros de diretoria. O primeiro nome pensado foi Marines, de um navio americano. Até que, depois de algumas reuniões, veio a pergunta de um desbravador:',
  ],
  citacao: { texto: '…por que não Amazônia?', autor: 'Aron Antunes, desbravador, 2002' },
  depoisDaCitacao: 'O clube gostou na hora: um nome com a cara do Brasil, do amor à natureza e dos Desbravadores.',
  foto: '/fotos/historia/antigas/04-00.jpg',
  legendaFoto: 'Campori Gente Guerreira, 2003',
  // Marcos que aparecem também na página inicial (pelo ano).
  naInicio: ['2002', '2010', '2019', '2026'],
  // Linha do tempo. Marco com "foto" vira um bloco grande; sem foto, vira
  // uma nota curta sobre a linha. "antiga: true" mostra a foto como cópia
  // revelada (menor, com borda), que disfarça foto de baixa qualidade.
  marcos: [
    {
      ano: '2002',
      titulo: 'A fundação',
      texto: 'Vinte desbravadores e oito membros de diretoria na primeira reunião. Ainda em 2002 o clube foi apresentado à Prefeitura de Barueri, que cedeu a EMEF Maria Elisa Couto Challuppe para as reuniões de toda semana.',
      foto: '/fotos/historia/antigas/01-01.jpg',
      antiga: true,
      legenda: 'Caminhada ao Pico Cruzeiro do Sul, 2002',
    },
    {
      ano: '2004',
      titulo: 'A primeira investidura',
      texto: 'Os primeiros desbravadores recebem suas classes. No mesmo ano, o clube volta do Campori Mais que Ouro com padrão Ouro.',
      foto: '/fotos/historia/antigas/06-00.jpg',
      antiga: true,
      legenda: '1ª investidura, 2004',
    },
    { ano: '2005', titulo: 'Uma pausa', texto: 'O clube encerra suas atividades.' },
    {
      ano: '2010',
      titulo: 'O recomeço',
      texto: 'A igreja convida Régis José dos Santos para reativar o clube. A primeira reunião, em 7 de fevereiro, tem cinco crianças. No Campori daquele mesmo ano, o Amazônia leva 54 pessoas.',
      foto: '/fotos/historia/recomeco.jpg',
      antiga: true,
      legenda: 'O clube depois do recomeço',
    },
    {
      ano: '2017',
      titulo: 'Uma perda',
      texto: 'Falece o diretor Régis. O diretor associado Márcio Henrique da Silva assume a direção.',
    },
    {
      ano: '2019',
      titulo: 'Cinco estrelas',
      texto: 'Segunda participação no Campori Sul-Americano, de novo com padrão 5 estrelas. No Campori da Associação Paulistana, a maior pontuação do evento.',
      foto: '/fotos/historia/marco-2019.jpg',
      legenda: 'O clube reunido em campori',
    },
    {
      ano: '2020',
      titulo: 'Reuniões pela tela',
      texto: 'Na pandemia, as classes, o Cantinho de Unidade, a Classe Bíblica e até as brincadeiras passam para o Zoom. Foi um tempo difícil, e o clube continuou de pé.',
    },
    {
      ano: '2023',
      titulo: 'Fé Invencível',
      texto: 'Depois de 45 inscritos no XIX Campori em 2022, o clube conquista Ouro Plus no VIII Campori da União Central Brasileira e fecha o ranking com 6 estrelas.',
      foto: '/fotos/historia/marco-2023.jpg',
      legenda: 'Clube Amazônia em campori',
    },
    {
      ano: '2026',
      titulo: 'Hoje',
      texto: 'Com Guilherme Miranda Neves na direção, quatro unidades seguem a trilha começada em 2002.',
      foto: '/fotos/historia/hoje.jpg',
      legenda: 'A placa do clube no acampamento',
    },
  ],
}

// Álbum de antigamente: fotos tiradas das páginas do álbum do clube.
// Para acrescentar, coloque a foto em public/fotos/historia/antigas/ e
// some o nome na lista do capítulo certo.
const antigas = (nomes, legenda) => nomes.map((n) => ({ src: `/fotos/historia/antigas/${n}.jpg`, legenda, formato: 'horizontal' }))

export const ALBUM_ANTIGO = [
  {
    titulo: 'Os primeiros anos',
    periodo: '2002 a 2005',
    fotos: [
      ...antigas(['01-00', '01-02', '01-03'], 'Caminhada ao Pico Cruzeiro do Sul, 2002'),
      ...antigas(['02-00'], 'Dia Mundial dos Desbravadores, 2002'),
      ...antigas(['03-01', '03-02', '03-03', '03-04', '03-05'], 'Campori Gente Guerreira, 2003'),
      ...antigas(['07-02', '07-03'], '1ª investidura, 2004'),
      ...antigas(['08-00', '08-01', '08-02', '08-03'], 'Campori Mais que Ouro, 2004'),
    ],
  },
  {
    titulo: 'Depois do recomeço',
    periodo: 'a partir de 2010',
    fotos: antigas(
      ['09-00', '09-01', '09-03', '10-00', '10-01', '10-02', '10-03', '10-04', '11-00', '11-01', '11-02', '11-03', '12-02', '12-04', '12-05', '12-06', '13-00', '13-03', '14-00', '14-02', '14-03', '14-04', '14-05'],
      '',
    ),
  },
]

// Quadro de conquistas. "padrao" define a cor do selo.
export const CONQUISTAS = [
  {
    nivel: 'Campori Sul-Americano',
    quem: 'Divisão Sul-Americana',
    lista: [
      { ano: 2019, edicao: 'V', tema: 'A Melhor Aventura', padrao: '5 estrelas' },
      { ano: 2014, edicao: 'IV', tema: 'Encontro Marcado na Eternidade', padrao: 'Padrão A' },
    ],
  },
  {
    nivel: 'Campori da União',
    quem: 'União Central Brasileira',
    lista: [
      { ano: 2023, edicao: 'VIII', tema: 'Fé Invencível', padrao: 'Ouro Plus' },
      { ano: 2017, edicao: 'VII', tema: 'Um Chamado de Coragem', padrao: 'Padrão A' },
      { ano: 2012, edicao: 'VI', tema: 'Grito da Vitória', padrao: 'Padrão A' },
    ],
  },
  {
    nivel: 'Campori da Associação',
    quem: 'Associação Paulistana',
    lista: [
      { ano: 2022, edicao: 'XIX', tema: '+ Que Vencedores', padrao: 'Ouro Plus' },
      { ano: 2019, edicao: 'XVIII', tema: 'O Libertador', padrao: 'Ouro Plus', destaque: 'Maior pontuação do Campori' },
      { ano: 2016, edicao: 'XVII', tema: 'Campeão da Verdade', padrao: 'Ouro Plus' },
      { ano: 2015, edicao: 'XVI', tema: 'Princípios', padrao: 'Ouro Plus' },
      { ano: 2014, edicao: 'XV', tema: 'O Último Desafio', padrao: 'Prata' },
      { ano: 2011, edicao: 'XII', tema: 'Mensageiros da Esperança', padrao: 'Padrão A' },
      { ano: 2010, edicao: 'XI', tema: 'Embaixadores da Esperança', padrao: 'Padrão A' },
      { ano: 2005, edicao: 'VII', tema: 'Coragem a Toda Prova', padrao: 'Bronze' },
      { ano: 2004, edicao: 'VI', tema: 'Mais que Ouro', padrao: 'Ouro' },
      { ano: 2003, edicao: 'V', tema: 'Gente Guerreira', padrao: 'Padrão B' },
    ],
  },
]

// Ranking anual da Associação.
export const RANKING = [
  { ano: 2012, padrao: 'Ouro' },
  { ano: 2013, padrao: 'Prata' },
  { ano: 2014, padrao: 'Ouro' },
  { ano: 2015, padrao: 'Bronze' },
  { ano: 2018, padrao: '4 estrelas' },
  { ano: 2019, padrao: 'Ouro' },
  { ano: 2020, padrao: '6 estrelas' },
  { ano: 2021, padrao: '5 estrelas' },
  { ano: 2022, padrao: '5 estrelas' },
  { ano: 2023, padrao: '6 estrelas' },
]

// Diretorias que já passaram pelo clube (a atual fica em DIRETORIA, abaixo).
export const DIRETORIAS_ANTERIORES = [
  {
    periodo: '2002',
    nome: 'Diretoria pioneira',
    cargos: [
      ['Diretor', 'Roberto Nunes Gomes'],
      ['Diretor associado', 'Jarbas Alves Borges'],
      ['Diretora associada', 'Nilda Borges'],
      ['Capelão', 'Reginaldo Morais'],
      ['Conselheiros', 'Robson Santos, Vanusa Santos, Reginaldo Morais e Ana Paula Gomes'],
      ['Instrutores', 'Rafael Borges e toda a diretoria'],
    ],
  },
  {
    periodo: '2010',
    nome: 'Diretoria do recomeço',
    cargos: [
      ['Diretor', 'Régis José dos Santos'],
      ['Diretor associado', 'Márcio Henrique da Silva'],
      ['Diretora associada', 'Marjory dos Santos Vilar Garcia'],
      ['Tesouraria', 'Márcio Henrique da Silva'],
      ['Secretaria', 'Ana Paula Ferreira Vilar Garcia'],
      ['Capelão', 'Henrique dos Santos Vilar Garcia'],
      ['Conselheiros', 'Jaqueline dos Santos César e Márcio Henrique da Silva'],
      ['Instrutores', 'Toda a diretoria'],
    ],
  },
  {
    periodo: '2017 a 2021',
    nome: 'Diretoria 2017–2021',
    cargos: [
      ['Diretor', 'Márcio Henrique da Silva'],
      ['Diretor associado', 'Jordan Daniel Asin Neves'],
      ['Diretora associada', 'Marjory dos Santos Vilar Garcia'],
      ['Tesouraria', 'Eliana Cristina Aguiar'],
      ['Secretaria', 'Ana Paula Ferreira Vilar Garcia'],
      ['Capelão', 'Rodinei Faria Santos'],
      ['Conselheiros', 'Jordan Asin, Vânia, Beatriz Aguiar, Maycon, Maira Tolentino, Caroline e Julia Coutinho'],
      ['Instrutores', 'Toda a diretoria'],
    ],
  },
  {
    periodo: '2022',
    nome: 'Diretoria 2022',
    cargos: [
      ['Diretora', 'Vânia Miranda da Rocha Neves'],
      ['Diretor associado', 'Maycon Matheus de Souza Oliveira'],
      ['Diretora associada', 'Givânia Ferreira Alves'],
      ['Tesouraria', 'Guilherme Miranda das Neves'],
      ['Secretaria', 'Gabriella Sviantek Ribeiro'],
      ['Capelão', 'Arthur'],
      ['Conselheiros', 'Thales Barretos, Jéssica Carla, Thais Gandea e Givânia'],
      ['Instrutores', 'Toda a diretoria'],
    ],
  },
]

// Desbravadores do clube que viraram diretores regionais.
export const REGIONAIS = [
  { periodo: '2013–2014', nome: 'Henrique Garcia' },
  { periodo: '2016–2017', nome: 'Diógenes Moisés' },
]

// O que fazemos (página Sobre). "desenho" escolhe a ilustração:
// acampamento, especialidade, classes, servico, ordem ou fe.
// Para usar uma imagem oficial no lugar (ex.: o emblema de uma
// especialidade), coloque o arquivo em public/fotos/clube/ e acrescente
// imagem: '/fotos/clube/nome-do-arquivo.png' na atividade.
export const ATIVIDADES = [
  { desenho: 'acampamento', titulo: 'Acampamentos', texto: 'Aventuras ao ar livre, técnicas de campo e muita convivência.' },
  { desenho: 'especialidade', titulo: 'Especialidades', texto: 'Aprender habilidades novas em natureza, ciência, artes e muito mais.' },
  { desenho: 'classes', titulo: 'Classes', texto: 'Da Amigo à Guia: etapas de crescimento pessoal, físico e espiritual para cada idade.' },
  { desenho: 'servico', titulo: 'Serviço comunitário', texto: 'Ações que levam ajuda e esperança para a comunidade.' },
  { desenho: 'ordem', titulo: 'Ordem unida', texto: 'Disciplina, trabalho em equipe e apresentações.' },
  { desenho: 'fe', titulo: 'Fé e amizade', texto: 'Valores cristãos vividos no dia a dia do clube.' },
]

// Diretoria: só a liderança principal do clube. Os conselheiros de cada
// unidade aparecem na página da própria unidade (src/conteudo/unidades.js),
// e os instrutores não entram nesta lista.
//
// Troque os nomes e coloque as fotos em public/fotos/diretoria/
// (foto quadrada, rosto centralizado). Pode acrescentar quantas pessoas
// quiser, copiando uma linha e criando a foto com o mesmo nome de arquivo:
// elas viram cartões no carrossel da página "Sobre".
export const DIRETORIA = [
  { nome: 'Guilherme Miranda Neves', cargo: 'Diretor (2026 e 2027)', foto: '/fotos/diretoria/diretor.jpg' },
  { nome: '(Nome da diretora associada)', cargo: 'Diretora Associada', foto: '/fotos/diretoria/diretora-associada.jpg' },
  { nome: '(Nome da secretária)', cargo: 'Secretária', foto: '/fotos/diretoria/secretaria.jpg' },
  { nome: '(Nome do tesoureiro)', cargo: 'Tesoureiro', foto: '/fotos/diretoria/tesoureiro.jpg' },
  { nome: '(Nome do capelão)', cargo: 'Capelão', foto: '/fotos/diretoria/capelao.jpg' },
]

// Ideais oficiais dos Desbravadores (fonte: adventistas.org/pt/desbravadores/ideais).
export const IDEAIS = {
  voto: 'Pela graça de Deus, serei puro, bondoso e leal; guardarei a lei do Desbravador, serei servo de Deus e amigo de todos.',
  lei: [
    'Observar a devoção matinal',
    'Cumprir fielmente a parte que me corresponde',
    'Cuidar de meu corpo',
    'Manter a consciência limpa',
    'Ser cortês e obediente',
    'Andar com reverência na casa de Deus',
    'Ter sempre um cântico no coração',
    'Ir aonde Deus mandar',
  ],
  alvo: 'A mensagem do advento a todo o mundo na minha geração',
  lema: 'O amor de Cristo me motiva',
  objetivo: 'Salvar do pecado e guiar no serviço',
}
