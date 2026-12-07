// Os dados das prendas devem estar num ficheiro na pasta src/data.
// Cada elemento da lista deve ter uma key única.
export const PRENDAS_NATAL = [
  {
    id: 1,
    nome: "Café em grão de edição 'Sobrevivência à Aula das 9h'",
    responsavelId: "andre",
    responsavel: "André",
    destinatario: "João",
    preco: 14.50,
    loja: "Fábrica Coffee Roasters",
    descricao: "Indispensável para compilar código sem adormecer no teclado."
  },
  {
    id: 2,
    nome: "Tampões de ouvidos para open space",
    responsavelId: "andre",
    responsavel: "André",
    destinatario: "Diogo",
    preco: 19.90,
    loja: "Wells",
    descricao: "Para focar no React mesmo quando alguém debuga em voz alta."
  },
  {
    id: 3,
    nome: "Caneca térmica 'Funciona na Minha Máquina'",
    responsavelId: "raquel",
    responsavel: "Raquel",
    destinatario: "Bruna",
    preco: 12.00,
    loja: "FNAC",
    descricao: "Mantém o chá quente até ao próximo git pull."
  },
  {
    id: 4,
    nome: "Tapete de rato XXL anti-frustração",
    responsavelId: "raquel",
    responsavel: "Raquel",
    destinatario: "Daniela",
    preco: 24.99,
    loja: "Worten",
    descricao: "Espaço extra para mover o rato quando o CSS não centraliza."
  },
  {
    id: 5,
    nome: "Manual de sobrevivência a 'npm install' às sextas",
    responsavelId: "abacelar",
    responsavel: "Abacelar",
    destinatario: "Raquel",
    preco: 16.00,
    loja: "Bertrand",
    descricao: "Inclui capítulo especial sobre dependências partidas e fé."
  },
  {
    id: 6,
    nome: "Kit anti-bug de iluminação LED para secretária",
    responsavelId: "abacelar",
    responsavel: "Abacelar",
    destinatario: "Claudia",
    preco: 29.90,
    loja: "IKEA",
    descricao: "Diz a lenda que luz quente reduz erros de sintaxe em 12%."
  },
  {
    id: 7,
    nome: "Bússola para encontrar o ; em falta",
    responsavelId: "gabriel",
    responsavel: "Gabriel",
    destinatario: "Isabella",
    preco: 9.50,
    loja: "Flying Tiger",
    descricao: "Aponta sempre para a linha onde te esqueceste de fechar algo."
  },
  {
    id: 8,
    nome: "Almofada ergonómica para chorar sobre flexbox",
    responsavelId: "gabriel",
    responsavel: "Gabriel",
    destinatario: "Leonardo",
    preco: 21.50,
    loja: "FNAC",
    descricao: "Absorve lágrimas de alinhamento vertical com suavidade."
  },
  {
    id: 9,
    nome: "Vale de 30 minutos de paciência extra",
    responsavelId: "leonel",
    responsavel: "Leonel",
    destinatario: "Licínia",
    preco: 0.00,
    loja: "Edição Caseira CESAE",
    descricao: "Resgatável quando o componente não atualiza o estado à primeira."
  },
  {
    id: 10,
    nome: "Pacote de pastilhas de hortelã para code review",
    responsavelId: "leonel",
    responsavel: "Leonel",
    destinatario: "Lídia",
    preco: 4.20,
    loja: "Continente",
    descricao: "Frescura garantida ao comentar 'isto pode ser simplificado'."
  },
  {
    id: 11,
    nome: "Garrafa de água gigante 'Hidrata ou Reinicia'",
    responsavelId: "lucas",
    responsavel: "Lucas",
    destinatario: "Nuno",
    preco: 15.90,
    loja: "Decathlon",
    descricao: "2 litros para manter o cérebro ligado durante o projeto."
  },
  {
    id: 12,
    nome: "Cronómetro Pomodoro de bolso",
    responsavelId: "lucas",
    responsavel: "Lucas",
    destinatario: "Patric",
    preco: 11.99,
    loja: "Amazon",
    descricao: "25 minutos a programar, 5 minutos a fingir que não viste o relógio."
  },
  {
    id: 13,
    nome: "Autocolante 'Não é um bug, é uma feature'",
    responsavelId: "paulo",
    responsavel: "Paulo",
    destinatario: "Roberta",
    preco: 3.50,
    loja: "Worten",
    descricao: "Ideal para colar no portátil antes da apresentação final."
  },
  {
    id: 14,
    nome: "Cartão de sócio honorário do Clube do Grinch",
    responsavelId: "paulo",
    responsavel: "Paulo",
    destinatario: "Wilson",
    preco: 5.00,
    loja: "Loja do Grinch",
    descricao: "Para o Wilson manter a tradição de não oferecer nada a ninguém."
  }
];

// Cada elemento da lista deve ter uma key única.
export const RESPONSAVEIS = [
  { id: "andre", nome: "André" },
  { id: "raquel", nome: "Raquel" },
  { id: "abacelar", nome: "Abacelar" },
  { id: "gabriel", nome: "Gabriel" },
  { id: "leonel", nome: "Leonel" },
  { id: "lucas", nome: "Lucas" },
  { id: "paulo", nome: "Paulo" },
  { id: "wilson", nome: "Wilson" } // Sem prendas para testar mensagem de lista vazia, e porque sou um Grinch! xD
];