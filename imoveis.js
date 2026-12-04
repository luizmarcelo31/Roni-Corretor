/*
 * ============================================================
 *  VITRINE DE IMÓVEIS — é só editar este arquivo
 * ============================================================
 *
 *  Cada imóvel é um bloco { ... } separado por vírgula.
 *  A ordem aqui é a ordem em que aparecem no site
 *  (os vendidos vão automaticamente para o final).
 *
 *  Campos:
 *    slug        identificador único, sem acento nem espaço. Vira o link do imóvel:
 *                https://ronicorretor.vercel.app/#imovel-SLUG
 *    status      'disponivel' | 'reservado' | 'vendido'
 *    destaque    true = card grande com foto vertical (use em 1 imóvel só)
 *    tipo        'casa' | 'terreno'                       (filtro "Casas / Terrenos")
 *    bairro      'nova-caruaru' | 'rendeiras' | 'jardins-dos-ipes' | 'rua-barao' | 'outros'
 *    faixa       'ate200' | '200a300' | '300a500' | 'acima500' | 'consulta'
 *    preco       número em reais, usado no simulador e no Google (0 = sob consulta)
 *    local       texto pequeno acima do título
 *    titulo      título do card
 *    precoAntigo texto riscado ('' para não mostrar)
 *    precoAtual  preço em destaque
 *    precoNota   texto pequeno ao lado do preço ('' para não mostrar)
 *    selo        etiqueta sobre a foto: { texto: '...', corte: true }  (corte = cor de desconto)
 *    diferencial { titulo: '...', texto: '...' }  ou  null   (titulo pode ser '')
 *    descricao   parágrafo do card
 *    specs       lista de etiquetas: ['Casa', 'Condomínio fechado']
 *    fotos       lista de fotos. A primeira é a capa. No "Ver mais" vira galeria.
 *                Coloque a foto original em originais/imoveis/ e rode
 *                ferramentas/otimizar-imagens.ps1 para gerar a versão leve.
 *                Foto que não existir é escondida sozinha.
 *    mapa        região para o mapa do "Ver mais" (bairro, não o endereço exato) ou null
 *    whatsapp    { botao: 'texto do botão', mensagem: 'mensagem que já vai escrita' }
 */
window.IMOVEIS = [
  {
    slug: 'casa-rua-barao',
    status: 'disponivel',
    destaque: true,
    tipo: 'casa',
    bairro: 'rua-barao',
    faixa: '300a500',
    preco: 350000,
    local: 'Salgado · Caruaru',
    titulo: 'Casa na Rua Barão',
    precoAntigo: 'De R$ 500 mil',
    precoAtual: 'R$ 350 mil',
    precoNota: 'R$ 150 mil abaixo',
    selo: { texto: 'Caiu R$ 150 mil', corte: true },
    diferencial: { titulo: '', texto: 'Negociação direta de inventário com R$ 150 mil abaixo da avaliação para pagamento à vista.' },
    descricao: 'Imóvel de alto potencial de valorização na Rua Barão. Condição exclusiva para quem busca compra segura com ganho imediato de patrimônio.',
    specs: ['Casa', 'Somente à vista'],
    fotos: [
      'public/images/imoveis/casa-rua-barao.jpg'
      // Adicione aqui mais fotos da galeria (ex.: 'public/images/imoveis/casa-rua-barao-interna.jpg')
    ],
    mapa: 'Salgado, Caruaru - PE',
    whatsapp: {
      botao: 'Quero os detalhes',
      mensagem: 'Oi Roni! Vi no site a casa da Rua Barão de R$ 500 mil por R$ 350 mil (só à vista). Me passa os detalhes.'
    }
  },
  {
    slug: 'casa-nova-caruaru',
    status: 'disponivel',
    destaque: false,
    tipo: 'casa',
    bairro: 'nova-caruaru',
    faixa: '200a300',
    preco: 279000,
    local: 'Nova Caruaru',
    titulo: 'Casa em Nova Caruaru com terreno ao lado',
    precoAntigo: 'De R$ 295 mil',
    precoAtual: 'R$ 279 mil',
    precoNota: 'R$ 16 mil a menos',
    selo: { texto: 'Caiu R$ 16 mil', corte: true },
    diferencial: { titulo: 'Diferencial raro', texto: 'casa pronta com terreno vizinho incluso na escritura.' },
    descricao: 'Espaço de sobra para área gourmet, piscina ou ampliação futura, com R$ 16 mil de redução no valor atual.',
    specs: ['Casa', 'Terreno ao lado incluso'],
    fotos: ['public/images/imoveis/casa-nova-caruaru.jpg'],
    mapa: 'Nova Caruaru, Caruaru - PE',
    whatsapp: {
      botao: 'Quero o vídeo',
      mensagem: 'Oi Roni! Vi no site a casa em Nova Caruaru de R$ 295 mil por R$ 279 mil. Ainda está disponível? Me manda o vídeo dela.'
    }
  },
  {
    slug: 'terreno-rendeiras',
    status: 'disponivel',
    destaque: false,
    tipo: 'terreno',
    bairro: 'rendeiras',
    faixa: 'ate200',
    preco: 200000,
    local: 'Rendeiras',
    titulo: 'Terreno na Rendeiras, 10x20',
    precoAntigo: '',
    precoAtual: 'R$ 200 mil',
    precoNota: '',
    selo: { texto: '10 × 20', corte: false },
    diferencial: null,
    descricao: 'Lote plano de 200 m² em região residencial consolidada. Ideal para construir um projeto sob medida ou investir em valorização.',
    specs: ['10 × 20 · 200 m²', 'Terreno'],
    fotos: ['public/images/imoveis/terreno-rendeiras.jpg'],
    mapa: 'Rendeiras, Caruaru - PE',
    whatsapp: {
      botao: 'Quero a localização',
      mensagem: 'Oi Roni! Vi no site o terreno nas Rendeiras (10x20) por R$ 200 mil. Pode me mandar a localização e mais fotos?'
    }
  },
  {
    slug: 'casa-jardins-dos-ipes',
    status: 'disponivel',
    destaque: false,
    tipo: 'casa',
    bairro: 'jardins-dos-ipes',
    faixa: '200a300',
    preco: 290000,
    local: 'Cond. Jardins dos Ipês',
    titulo: 'Casa no Condomínio Jardins dos Ipês',
    precoAntigo: '',
    precoAtual: 'R$ 290 mil',
    precoNota: '',
    selo: { texto: 'Condomínio', corte: false },
    diferencial: null,
    descricao: 'Segurança de condomínio fechado e portaria 24h abaixo de R$ 300 mil — combinação rara e muito procurada por famílias.',
    specs: ['Casa', 'Condomínio fechado'],
    fotos: ['public/images/imoveis/casa-jardins-dos-ipes.jpg'],
    mapa: 'Condomínio Jardins dos Ipês, Caruaru - PE',
    whatsapp: {
      botao: 'Quero o vídeo',
      mensagem: 'Oi Roni! Vi no site a casa no Condomínio Jardins dos Ipês por R$ 290 mil. Me manda o vídeo e as condições.'
    }
  },
  {
    slug: 'lotes-boa-ventura',
    status: 'disponivel',
    destaque: false,
    tipo: 'terreno',
    bairro: 'outros',
    faixa: 'consulta',
    preco: 0,
    local: 'Loteamento Boa Ventura',
    titulo: 'Lotes no Boa Ventura',
    precoAntigo: '',
    precoAtual: 'Sob consulta',
    precoNota: '',
    selo: { texto: 'Restam 3', corte: true },
    diferencial: { titulo: 'Disponibilidade final', texto: 'de 130 unidades lançadas, restam apenas 3 lotes disponíveis.' },
    descricao: 'Última janela para garantir unidade no loteamento antes do encerramento da tabela. Solicite o mapa atualizado pelo WhatsApp.',
    specs: ['Lote', 'Últimas unidades'],
    fotos: ['public/images/imoveis/loteamento-boa-ventura.jpg'],
    mapa: null,
    whatsapp: {
      botao: 'Consultar os lotes',
      mensagem: 'Oi Roni! Vi no site que restam 3 lotes no Boa Ventura. Qual o valor e as condições deles?'
    }
  },
  {
    slug: 'casa-alto-padrao',
    status: 'disponivel',
    destaque: false,
    tipo: 'casa',
    bairro: 'outros',
    faixa: 'acima500',
    preco: 1300000,
    local: 'Caruaru',
    titulo: 'Casa grande com R$ 300 mil de desconto',
    precoAntigo: 'De R$ 1,6 milhão',
    precoAtual: 'R$ 1,3 milhão',
    precoNota: 'R$ 300 mil a menos',
    selo: { texto: 'Caiu R$ 300 mil', corte: true },
    diferencial: { titulo: 'Redução expressiva', texto: 'R$ 300 mil de ajuste sobre o valor inicial de R$ 1,6 milhão.' },
    descricao: 'Residência de alto padrão com condição diferenciada de fechamento — uma oportunidade pontual fora da curva de mercado.',
    specs: ['Casa', 'Acima de R$ 1 milhão'],
    fotos: ['public/images/imoveis/casa-alto-padrao-caruaru.jpg'],
    mapa: null,
    whatsapp: {
      botao: 'Quero conhecer',
      mensagem: 'Oi Roni! Vi no site a casa de R$ 1,6 milhão por R$ 1,3 milhão. Quero conhecer.'
    }
  }
];
