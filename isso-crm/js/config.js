// =====================================================================
//  Isso! CRM — configurações (é aqui que você personaliza)
// =====================================================================

export const CONFIG = {
  APP_NAME: 'Isso! CRM',

  // Conexão com o Supabase (Project Settings > API).
  // Vazio = MODO DEMONSTRAÇÃO, com dados de exemplo salvos só no navegador.
  // A "anon key" é pública por natureza: quem protege os dados é o banco (RLS).
  SUPABASE_URL: 'https://okyiixvdizsfufcrzwkn.supabase.co',
  SUPABASE_ANON_KEY: 'sb_publishable_2WbHDMivBA3TZhPSfexJ2Q_8eMTK61D',

  // De onde o contato chegou (a maioria chega pelo WhatsApp do site ou do Instagram)
  ORIGENS: [], // preenchido pelo perfil (veja ORIGENS_PADRAO e PERFIS)

  // Sem teste com prazo: quem se cadastra continua com acesso (cobrança combinada fora do sistema)
  DIAS_TESTE: 0,

  // WhatsApp da agência, para o cliente falar com vocês (ex.: '5531999999999')
  WHATSAPP_AGENCIA: '',

  // Preenchidos pelo perfil da clínica (veja PERFIS abaixo)
  SLOGAN: '', WHATSAPP_MSG: '', WHATSAPP_CONFIRMA: '', WHATSAPP_RETORNO: '', PROCEDIMENTOS: [], MOTIVOS_PERDA: [],
};

// =====================================================================
//  PERFIS — cada tipo de profissional vê o CRM com a sua linguagem.
//  A estrutura é a mesma; mudam nomes, etapas, listas e mensagens.
// =====================================================================
export const ORIGENS_PADRAO = [
  'WhatsApp pelo Instagram',
  'WhatsApp pelo site',
  'Direct do Instagram',
  'Anúncio',
  'Google',
  'Indicação',
  'Outro',
];

// =====================================================================
//  FICHA DO LEAD — campos extras de cada nicho (ficam em pacientes.extras)
//  tipo: texto | email | url | insta | data | cpf | cnpj | cep | dinheiro | numero | opcoes | texto-longo
//  grupo: título da seção na ficha
// =====================================================================
const F = (k, rot, tipo = 'texto', extra = {}) => ({ k, rot, tipo, ...extra });
const ENDERECO = (g = 'Endereço') => [
  F('cep', 'CEP', 'cep', { grupo: g }),
  F('endereco', 'Endereço (rua e número)', 'texto', { grupo: g, span: 2 }),
  F('complemento', 'Complemento', 'texto', { grupo: g }),
  F('bairro', 'Bairro', 'texto', { grupo: g }),
  F('cidade', 'Cidade / UF', 'texto', { grupo: g }),
];
const PAGAMENTO = ['À vista (Pix/dinheiro)', 'Cartão de crédito parcelado', 'Cartão de débito', 'Boleto / carnê', 'Financiamento', 'Convênio', 'A definir'];
const PESSOA = (g) => [
  F('email', 'E-mail', 'email', { grupo: g }),
  F('nascimento', 'Data de nascimento', 'data', { grupo: g }),
  F('cpf', 'CPF', 'cpf', { grupo: g }),
  F('instagram', 'Instagram', 'insta', { grupo: g }),
];

export const PERFIS = {
  odonto: {
    id: 'odonto', rotulo: 'Dentista', area: 'Odontologia', selo: 'Odonto',
    slogan: 'O CRM do consultório odontológico',
    local: 'consultório', Local: 'Consultório', localDo: 'do consultório', noLocal: 'no consultório',
    profissionais: 'dentistas', registro: 'CRO', registroEx: 'Ex.: CRO-MG 12345',
    t: { pessoa: 'paciente', pessoas: 'pacientes', novo: 'Novo paciente', novos: 'novos', o: 'o',
         aval: 'avaliação', avals: 'avaliações', trat: 'tratamento', trats: 'tratamentos', fechado: 'fechado', fechados: 'fechados' },
    etapas: { novo: ['Novo paciente', 'Novos'], contato: ['Em conversa', 'Conversa'], agendado: ['Avaliação marcada', 'Marcada'],
              compareceu: ['Orçamento apresentado', 'Orçamento'], fechou: ['Fechou tratamento', 'Fechou'], perdido: ['Não fechou', 'Não fechou'] },
    procedimentos: ['Lentes de contato dental', 'Facetas em resina', 'Clareamento', 'Implante', 'Protocolo (prótese sobre implante)',
      'Prótese', 'Alinhadores invisíveis', 'Aparelho ortodôntico', 'Canal (endodontia)', 'Limpeza e profilaxia',
      'Restauração', 'Extração de siso', 'Harmonização orofacial', 'Avaliação geral'],
    motivos: ['Preço', 'Não respondeu', 'Vai pensar / sem urgência', 'Fechou com outro dentista', 'Medo ou insegurança', 'Queria convênio', 'Outro'],
    campos: [
      ...PESSOA('Dados do paciente'),
      F('indicado_por', 'Indicado por', 'texto', { grupo: 'Dados do paciente', ph: 'Nome de quem indicou' }),
      F('queixa', 'Queixa principal / o que quer melhorar', 'texto-longo', { grupo: 'Atendimento', span: 2, ph: 'Ex.: dente escurecido, quer sorriso mais branco para o casamento' }),
      F('dentista', 'Dentista responsável', 'texto', { grupo: 'Atendimento' }),
      F('ultima_consulta', 'Última ida ao dentista', 'opcoes', { grupo: 'Atendimento', opcoes: ['Menos de 6 meses', '6 meses a 1 ano', '1 a 2 anos', 'Mais de 2 anos', 'Não lembra'] }),
      F('pagamento', 'Forma de pagamento', 'opcoes', { grupo: 'Atendimento', opcoes: PAGAMENTO }),
      F('convenio', 'Convênio odontológico', 'texto', { grupo: 'Atendimento', ph: 'Particular ou nome do plano' }),
      ...ENDERECO(),
    ],
    msg: 'Olá, {nome}! Tudo bem? Aqui é da {clinica} 😊 Vi sua mensagem e já vou te ajudar.',
    confirma: 'Olá, {nome}! Passando para confirmar sua consulta de avaliação {quando} aqui na {clinica}. Podemos confirmar? 😊',
    exProc: 'Ex.: lentes de contato dental', exObs: 'Ex.: tem medo de dentista, prefere horário à noite, quer parcelar…',
    exNota: 'Anotar (ex.: enviei o plano de tratamento)', pitch: 'Do “oi, quanto custa a lente?” no WhatsApp até o tratamento fechado.',
  },
  medicina: {
    id: 'medicina', rotulo: 'Médico(a)', area: 'Medicina', selo: 'Medicina',
    slogan: 'O CRM do consultório médico',
    local: 'consultório', Local: 'Consultório', localDo: 'do consultório', noLocal: 'no consultório',
    profissionais: 'médicos', registro: 'CRM', registroEx: 'Ex.: CRM-MG 12345',
    t: { pessoa: 'paciente', pessoas: 'pacientes', novo: 'Novo paciente', novos: 'novos', o: 'o',
         aval: 'consulta', avals: 'consultas', trat: 'tratamento', trats: 'tratamentos', fechado: 'fechado', fechados: 'fechados' },
    etapas: { novo: ['Novo paciente', 'Novos'], contato: ['Em conversa', 'Conversa'], agendado: ['Consulta marcada', 'Marcada'],
              compareceu: ['Consultou / orçamento', 'Consultou'], fechou: ['Fechou tratamento', 'Fechou'], perdido: ['Não fechou', 'Não fechou'] },
    procedimentos: ['Consulta particular', 'Retorno', 'Check-up', 'Toxina botulínica', 'Preenchimento', 'Bioestimulador',
      'Tratamento a laser', 'Protocolo de emagrecimento', 'Terapia hormonal', 'Soroterapia', 'Transplante capilar',
      'Pequena cirurgia', 'Cirurgia plástica'],
    motivos: ['Preço', 'Não respondeu', 'Vai pensar / sem urgência', 'Fechou com outro médico', 'Queria convênio', 'Medo ou insegurança', 'Outro'],
    campos: [
      ...PESSOA('Dados do paciente'),
      F('indicado_por', 'Indicado por', 'texto', { grupo: 'Dados do paciente', ph: 'Nome de quem indicou' }),
      F('queixa', 'Motivo da consulta / queixa', 'texto-longo', { grupo: 'Atendimento', span: 2, ph: 'Ex.: quer avaliar flacidez, dores frequentes, check-up anual' }),
      F('medico', 'Médico(a) responsável', 'texto', { grupo: 'Atendimento' }),
      F('tipo_atendimento', 'Tipo de atendimento', 'opcoes', { grupo: 'Atendimento', opcoes: ['Particular', 'Convênio', 'Reembolso', 'A definir'] }),
      F('convenio', 'Convênio / plano', 'texto', { grupo: 'Atendimento', ph: 'Nome do plano e número da carteirinha' }),
      F('pagamento', 'Forma de pagamento', 'opcoes', { grupo: 'Atendimento', opcoes: PAGAMENTO }),
      F('modalidade', 'Modalidade', 'opcoes', { grupo: 'Atendimento', opcoes: ['Presencial', 'Teleconsulta'] }),
      ...ENDERECO(),
    ],
    msg: 'Olá, {nome}! Tudo bem? Aqui é do {clinica} 😊 Vi sua mensagem e já vou te ajudar.',
    confirma: 'Olá, {nome}! Passando para confirmar sua consulta {quando} aqui no {clinica}. Podemos confirmar? 😊',
    exProc: 'Ex.: consulta particular, check-up', exObs: 'Ex.: tem plano de saúde, prefere horário à noite, quer parcelar…',
    exNota: 'Anotar (ex.: enviei o orçamento do procedimento)', pitch: 'Do “oi, tem horário pra consulta?” no WhatsApp até o tratamento fechado.',
  },
  pediatria: {
    id: 'pediatria', rotulo: 'Pediatra', area: 'Pediatria', selo: 'Pediatria',
    slogan: 'O CRM do consultório de pediatria',
    local: 'consultório', Local: 'Consultório', localDo: 'do consultório', noLocal: 'no consultório',
    profissionais: 'pediatras', registro: 'CRM', registroEx: 'Ex.: CRM-MG 12345',
    retornoConsulta: true,
    t: { pessoa: 'paciente', pessoas: 'pacientes', novo: 'Novo contato', novos: 'novos', o: 'o',
         aval: 'consulta', avals: 'consultas', trat: 'atendimento', trats: 'atendimentos', fechado: 'realizado', fechados: 'realizados' },
    etapas: { novo: ['Novo contato', 'Novos'], contato: ['Em conversa', 'Conversa'], agendado: ['Consulta marcada', 'Marcada'],
              compareceu: ['Consultou', 'Consultou'], fechou: ['Em acompanhamento', 'Acompanha'], perdido: ['Não marcou', 'Não marcou'] },
    procedimentos: ['Primeira consulta', 'Consulta de puericultura (acompanhamento)', 'Consulta de rotina', 'Retorno',
      'Consulta por sintomas / urgência', 'Consulta pré-natal (gestante)', 'Visita domiciliar', 'Teleconsulta',
      'Avaliação de exames', 'Orientação de amamentação', 'Introdução alimentar', 'Atestado / laudo escolar'],
    motivos: ['Preço', 'Queria convênio', 'Não respondeu', 'Sem horário que servisse', 'Distância', 'Foi em outro pediatra', 'Era só uma dúvida', 'Outro'],
    origens: ['WhatsApp pelo Instagram', 'WhatsApp pelo site', 'Direct do Instagram', 'Anúncio', 'Google', 'Indicação de outra família', 'Indicação de obstetra / maternidade', 'Outro'],
    campos: [
      F('crianca', 'Nome da criança', 'texto', { grupo: 'Criança', span: 2, ph: 'Quem vai ser atendido' }),
      F('crianca_nasc', 'Data de nascimento', 'data', { grupo: 'Criança' }),
      F('crianca_sexo', 'Sexo', 'opcoes', { grupo: 'Criança', opcoes: ['Menina', 'Menino'] }),
      F('irmaos', 'Irmãos também atendidos', 'texto', { grupo: 'Criança', span: 2, ph: 'Ex.: Pedro, 6 anos' }),
      F('parentesco', 'Quem fala com a gente', 'opcoes', { grupo: 'Responsável', opcoes: ['Mãe', 'Pai', 'Avó / avô', 'Outro responsável'] }),
      F('email', 'E-mail', 'email', { grupo: 'Responsável' }),
      F('cpf', 'CPF do responsável', 'cpf', { grupo: 'Responsável' }),
      F('instagram', 'Instagram', 'insta', { grupo: 'Responsável' }),
      F('tipo_atendimento', 'Particular ou convênio', 'opcoes', { grupo: 'Atendimento', opcoes: ['Particular', 'Convênio', 'Reembolso'] }),
      F('convenio', 'Convênio / plano', 'texto', { grupo: 'Atendimento', ph: 'Nome do plano' }),
      F('modalidade', 'Onde atende', 'opcoes', { grupo: 'Atendimento', opcoes: ['Consultório', 'Domiciliar', 'Teleconsulta'] }),
      F('indicado_por', 'Indicado por', 'texto', { grupo: 'Atendimento', ph: 'Nome de quem indicou' }),
      F('ultima_consulta', 'Última consulta', 'data', { grupo: 'Retorno da consulta' }),
      F('frequencia', 'Retorno a cada', 'opcoes', { grupo: 'Retorno da consulta', opcoes: ['7 dias', '15 dias', '1 mês', '2 meses', '3 meses', '6 meses', '1 ano', 'Sem retorno'] }),
      F('retorno_consulta', 'Data do retorno', 'data', { grupo: 'Retorno da consulta' }),
      F('retorno_marcado', 'Retorno já marcado?', 'opcoes', { grupo: 'Retorno da consulta', opcoes: ['Sim', 'Não'] }),
    ],
    msg: 'Olá, {nome}! Tudo bem? Aqui é do consultório da {clinica} 😊 Vi sua mensagem e já vou te ajudar.',
    confirma: 'Olá, {nome}! Passando para confirmar a consulta {quando} com a {clinica}. Podemos confirmar? 😊',
    retorno: 'Olá, {nome}! Tudo bem? Aqui é do consultório da {clinica} 😊 Está chegando a hora do retorno {crianca}. Vamos marcar um horário?',
    exProc: 'Ex.: primeira consulta, puericultura', exObs: 'Ex.: prefere horário de manhã, tem dois filhos, mora perto do consultório…',
    exNota: 'Anotar (ex.: mãe pediu horário na quinta à tarde)', pitch: 'Do “oi, a doutora atende bebê?” no WhatsApp até o acompanhamento em dia.',
  },
  materiais: {
    id: 'materiais', rotulo: 'Materiais de construção', area: 'Lajes e pré-moldados', selo: 'Construção',
    slogan: 'O CRM de quem vende laje, bloco e pré-moldado',
    local: 'fábrica', Local: 'Fábrica', localDo: 'da fábrica', noLocal: 'na fábrica',
    profissionais: 'vendedores', registro: 'CNPJ', registroEx: 'Ex.: 00.000.000/0001-00',
    fichaAberta: true,
    cartao: { info: [['area_m2', ' m²'], ['cidade_obra', '']], data: { k: 'data_entrega', rot: 'Entrega' } },
    t: { pessoa: 'cliente', pessoas: 'clientes', novo: 'Novo orçamento', novos: 'novos', o: 'o',
         aval: 'visita técnica', avals: 'visitas técnicas', trat: 'produto', trats: 'produtos', fechado: 'vendido', fechados: 'vendidos' },
    etapas: { novo: ['Pediu orçamento', 'Novos'], contato: ['Levantando medidas', 'Medidas'], agendado: ['Visita técnica marcada', 'Visita'],
              compareceu: ['Orçamento enviado', 'Orçamento'], fechou: ['Venda fechada', 'Vendido'], perdido: ['Não fechou', 'Perdido'] },
    procedimentos: ['Laje treliçada', 'Laje pré-moldada (vigota)', 'Laje com EPS (isopor)', 'Laje para cobertura / forro',
      'Bloco de concreto', 'Piso intertravado / bloquete', 'Canaleta', 'Verga e contraverga', 'Meio-fio', 'Mourão / poste de concreto',
      'Ferragem e tela', 'Vários produtos (obra completa)', 'Outro produto'],
    motivos: ['Preço', 'Frete / distância', 'Prazo de entrega', 'Comprou em outro lugar', 'Obra adiada', 'Só pesquisando preço', 'Não respondeu', 'Outro'],
    origens: ['WhatsApp pelo Instagram', 'WhatsApp pelo anúncio', 'Google', 'Google Maps', 'Site', 'Passou na fábrica', 'Indicação de pedreiro / engenheiro', 'Cliente antigo', 'Outro'],
    campos: [
      F('tipo_cliente', 'Quem está comprando', 'opcoes', { grupo: 'Obra', opcoes: ['Dono da obra', 'Pedreiro / mestre de obras', 'Construtora', 'Engenheiro / arquiteto', 'Revenda'] }),
      F('fase_obra', 'Fase da obra', 'opcoes', { grupo: 'Obra', opcoes: ['Começando (fundação)', 'Subindo paredes', 'Pronta para a laje', 'Cobertura / acabamento', 'Reforma / ampliação'] }),
      F('area_m2', 'Área da laje (m²)', 'numero', { grupo: 'Obra', ph: 'Ex.: 80' }),
      F('vao', 'Maior vão (m)', 'numero', { grupo: 'Obra', ph: 'Ex.: 4,5' }),
      F('projeto', 'Tem projeto?', 'opcoes', { grupo: 'Obra', opcoes: ['Tem projeto', 'Só as medidas', 'Precisa de ajuda com as medidas'] }),
      F('prazo', 'Precisa para quando', 'data', { grupo: 'Obra' }),
      F('cep_obra', 'CEP da obra', 'cep', { grupo: 'Entrega' }),
      F('cidade_obra', 'Cidade / bairro da obra', 'texto', { grupo: 'Entrega', ph: 'Ex.: Lagoa Santa, Centro' }),
      F('endereco_obra', 'Endereço da obra', 'texto', { grupo: 'Entrega', span: 2 }),
      F('frete', 'Entrega', 'opcoes', { grupo: 'Entrega', opcoes: ['Entregamos na obra', 'Cliente retira na fábrica'] }),
      F('data_entrega', 'Entrega agendada', 'data', { grupo: 'Entrega' }),
      F('numero_orcamento', 'Nº do orçamento', 'texto', { grupo: 'Orçamento' }),
      F('pagamento', 'Forma de pagamento', 'opcoes', { grupo: 'Orçamento', opcoes: ['Pix', 'À vista', 'Cartão', 'Boleto', 'Entrada + parcelas', 'A combinar'] }),
      F('concorrente', 'Orçou também com', 'texto', { grupo: 'Orçamento', ph: 'Concorrente citado' }),
      F('documento', 'CPF / CNPJ', 'texto', { grupo: 'Orçamento' }),
      F('email', 'E-mail', 'email', { grupo: 'Orçamento' }),
    ],
    msg: 'Olá, {nome}! Tudo bem? Aqui é da {clinica} 👷 Recebi seu contato. Me passa as medidas da laje (ou o projeto) e o bairro da obra que eu já preparo seu orçamento.',
    confirma: 'Olá, {nome}! Passando para confirmar a visita técnica {quando} na sua obra. Podemos confirmar?',
    exProc: 'Ex.: laje treliçada, bloco', exObs: 'Ex.: obra em Lagoa Santa, quer entrega na sexta, pediu desconto à vista…',
    exNota: 'Anotar (ex.: mandou foto da obra, vão de 4 m)', pitch: 'Do “quanto fica a laje?” no WhatsApp até a entrega na obra.',
  },
  piscinas: {
    id: 'piscinas', rotulo: 'Piscinas', area: 'Piscinas', selo: 'Piscinas',
    slogan: 'O CRM de quem vende e instala piscina',
    local: 'loja', Local: 'Loja', localDo: 'da loja', noLocal: 'na loja',
    profissionais: 'vendedores', registro: 'CNPJ', registroEx: 'Ex.: 00.000.000/0001-00',
    fichaAberta: true,
    cartao: { info: [['tipo_piscina', ''], ['tamanho', ''], ['cidade_obra', '']], data: { k: 'data_instalacao', rot: 'Instalação' } },
    t: { pessoa: 'cliente', pessoas: 'clientes', novo: 'Novo orçamento', novos: 'novos', o: 'o',
         aval: 'visita técnica', avals: 'visitas técnicas', trat: 'produto', trats: 'produtos', fechado: 'vendido', fechados: 'vendidos' },
    etapas: { novo: ['Pediu orçamento', 'Novos'], contato: ['Entendendo o projeto', 'Projeto'], agendado: ['Visita técnica marcada', 'Visita'],
              compareceu: ['Orçamento enviado', 'Orçamento'], fechou: ['Venda fechada', 'Vendido'], perdido: ['Não fechou', 'Perdido'] },
    procedimentos: ['Piscina de fibra', 'Piscina de vinil', 'Piscina de alvenaria / concreto', 'Spa / hidromassagem',
      'Reforma de piscina', 'Troca de vinil', 'Aquecimento solar', 'Trocador de calor / bomba de calor', 'Iluminação LED',
      'Cascata', 'Capa térmica', 'Filtro e bomba', 'Produtos e manutenção', 'Outro'],
    motivos: ['Preço', 'Parcelamento não coube', 'Terreno / acesso não permitiu', 'Prazo de instalação', 'Comprou com concorrente', 'Adiou o projeto', 'Só pesquisando preço', 'Não respondeu', 'Outro'],
    origens: ['WhatsApp pelo anúncio', 'WhatsApp pelo Instagram', 'Formulário do site', 'Google', 'Google Maps', 'Visitou a loja', 'Indicação de cliente', 'Indicação de arquiteto / construtor', 'Outro'],
    campos: [
      F('tipo_piscina', 'Tipo de piscina', 'opcoes', { grupo: 'Projeto', opcoes: ['Fibra', 'Vinil', 'Alvenaria / concreto', 'Ainda não sabe'] }),
      F('tamanho', 'Tamanho / modelo', 'texto', { grupo: 'Projeto', ph: 'Ex.: 6 x 3 m, modelo Ibiza' }),
      F('local_piscina', 'Onde vai ficar', 'opcoes', { grupo: 'Projeto', opcoes: ['Casa', 'Casa em condomínio', 'Sítio / chácara', 'Cobertura / terraço', 'Comercial'] }),
      F('terreno', 'Situação do terreno', 'opcoes', { grupo: 'Projeto', opcoes: ['Pronto para escavar', 'Precisa de escavação / terraplanagem', 'Casa em obra', 'Reforma de piscina existente'] }),
      F('acesso', 'Acesso para caminhão / guindaste', 'opcoes', { grupo: 'Projeto', opcoes: ['Tem acesso', 'Acesso difícil', 'Não sabe'] }),
      F('aquecimento', 'Aquecimento', 'opcoes', { grupo: 'Projeto', opcoes: ['Solar', 'Bomba de calor', 'Não quer', 'Ainda não decidiu'] }),
      F('acessorios', 'Acessórios de interesse', 'texto', { grupo: 'Projeto', span: 2, ph: 'Ex.: LED, cascata, capa térmica, deck' }),
      F('prazo', 'Quer a piscina pronta até', 'data', { grupo: 'Projeto' }),
      F('faixa_investimento', 'Quanto pensa investir', 'opcoes', { grupo: 'Projeto', opcoes: ['Até R$ 20 mil', 'R$ 20 a 40 mil', 'R$ 40 a 70 mil', 'Acima de R$ 70 mil', 'Não disse'] }),
      F('cep_obra', 'CEP da obra', 'cep', { grupo: 'Instalação' }),
      F('cidade_obra', 'Cidade / bairro', 'texto', { grupo: 'Instalação', ph: 'Ex.: Lagoa Santa, Condados' }),
      F('endereco_obra', 'Endereço da obra', 'texto', { grupo: 'Instalação', span: 2 }),
      F('data_instalacao', 'Instalação agendada', 'data', { grupo: 'Instalação' }),
      F('numero_orcamento', 'Nº do orçamento', 'texto', { grupo: 'Orçamento' }),
      F('pagamento', 'Forma de pagamento', 'opcoes', { grupo: 'Orçamento', opcoes: ['À vista / Pix', 'Cartão parcelado', 'Entrada + parcelas', 'Financiamento', 'A combinar'] }),
      F('concorrente', 'Orçou também com', 'texto', { grupo: 'Orçamento', ph: 'Concorrente citado' }),
      F('documento', 'CPF / CNPJ', 'texto', { grupo: 'Orçamento' }),
      F('email', 'E-mail', 'email', { grupo: 'Orçamento' }),
    ],
    msg: 'Olá, {nome}! Tudo bem? Aqui é da {clinica} 🏊 Que bom que você quer sua piscina! Me conta: é para casa ou sítio, e você já tem ideia do tamanho?',
    confirma: 'Olá, {nome}! Passando para confirmar a visita técnica {quando} para medirmos o espaço da sua piscina. Podemos confirmar?',
    exProc: 'Ex.: piscina de fibra, aquecimento solar', exObs: 'Ex.: quer pronta antes do carnaval, terreno em declive, tem crianças pequenas…',
    exNota: 'Anotar (ex.: mandou foto do quintal, quer modelo 6 x 3)', pitch: 'Do “quanto custa uma piscina?” no WhatsApp até a instalação.',
  },
  estetica: {
    id: 'estetica', rotulo: 'Esteticista', area: 'Estética', selo: 'Estética',
    slogan: 'O CRM da clínica de estética',
    local: 'clínica', Local: 'Clínica', localDo: 'da clínica', noLocal: 'na clínica',
    profissionais: 'profissionais', registro: 'Registro profissional', registroEx: 'Se tiver',
    t: { pessoa: 'cliente', pessoas: 'clientes', novo: 'Novo cliente', novos: 'novos', o: 'o',
         aval: 'avaliação', avals: 'avaliações', trat: 'procedimento', trats: 'procedimentos', fechado: 'fechado', fechados: 'fechados' },
    etapas: { novo: ['Novo cliente', 'Novos'], contato: ['Em conversa', 'Conversa'], agendado: ['Avaliação marcada', 'Marcada'],
              compareceu: ['Proposta apresentada', 'Proposta'], fechou: ['Fechou pacote', 'Fechou'], perdido: ['Não fechou', 'Não fechou'] },
    procedimentos: ['Limpeza de pele', 'Peeling', 'Microagulhamento', 'Drenagem linfática', 'Massagem modeladora',
      'Depilação a laser', 'Design de sobrancelhas', 'Criolipólise', 'Radiofrequência', 'Ultrassom microfocado',
      'Tratamento para manchas', 'Pacote corporal', 'Pacote facial'],
    motivos: ['Preço', 'Não respondeu', 'Vai pensar / sem urgência', 'Fechou com outra clínica', 'Sem tempo / agenda', 'Outro'],
    campos: [
      ...PESSOA('Dados do cliente'),
      F('indicado_por', 'Indicado por', 'texto', { grupo: 'Dados do cliente', ph: 'Nome de quem indicou' }),
      F('objetivo', 'Objetivo / o que quer tratar', 'texto-longo', { grupo: 'Atendimento', span: 2, ph: 'Ex.: manchas no rosto, gordura localizada no abdômen' }),
      F('area', 'Área a tratar', 'opcoes', { grupo: 'Atendimento', opcoes: ['Rosto', 'Corpo', 'Rosto e corpo', 'Cabelo / couro cabeludo', 'Sobrancelhas / olhar'] }),
      F('sessoes', 'Sessões do pacote', 'numero', { grupo: 'Atendimento', ph: 'Ex.: 10' }),
      F('profissional', 'Profissional responsável', 'texto', { grupo: 'Atendimento' }),
      F('pagamento', 'Forma de pagamento', 'opcoes', { grupo: 'Atendimento', opcoes: PAGAMENTO }),
      F('cuidados', 'Alergias, gestação ou cuidados', 'texto', { grupo: 'Atendimento', span: 2, ph: 'Ex.: alergia a ácidos, gestante, usa roacutan' }),
      F('melhor_horario', 'Melhor dia e horário', 'texto', { grupo: 'Atendimento', ph: 'Ex.: sábado de manhã' }),
      ...ENDERECO(),
    ],
    msg: 'Oi, {nome}! Tudo bem? Aqui é da {clinica} 💆‍♀️ Vi sua mensagem e já vou te ajudar.',
    confirma: 'Oi, {nome}! Passando para confirmar sua avaliação {quando} aqui na {clinica}. Podemos confirmar? 😊',
    exProc: 'Ex.: limpeza de pele, pacote de drenagem', exObs: 'Ex.: quer pacote de 10 sessões, prefere sábado, quer parcelar…',
    exNota: 'Anotar (ex.: enviei os valores do pacote)', pitch: 'Do “oi, quanto custa a limpeza de pele?” no WhatsApp até o pacote fechado.',
  },
  veterinaria: {
    id: 'veterinaria', rotulo: 'Veterinário(a)', area: 'Veterinária', selo: 'Vet',
    slogan: 'O CRM da clínica veterinária',
    local: 'clínica', Local: 'Clínica', localDo: 'da clínica', noLocal: 'na clínica',
    profissionais: 'veterinários', registro: 'CRMV', registroEx: 'Ex.: CRMV-MG 12345',
    t: { pessoa: 'tutor', pessoas: 'tutores', novo: 'Novo tutor', novos: 'novos', o: 'o',
         aval: 'consulta', avals: 'consultas', trat: 'serviço', trats: 'serviços', fechado: 'fechado', fechados: 'fechados' },
    etapas: { novo: ['Novo tutor', 'Novos'], contato: ['Em conversa', 'Conversa'], agendado: ['Consulta marcada', 'Marcada'],
              compareceu: ['Atendido / orçamento', 'Atendido'], fechou: ['Fechou serviço', 'Fechou'], perdido: ['Não fechou', 'Não fechou'] },
    procedimentos: ['Consulta', 'Vacinação', 'Castração', 'Check-up / exames', 'Cirurgia', 'Limpeza de tártaro',
      'Dermatologia', 'Ortopedia', 'Microchipagem', 'Internação', 'Banho e tosa', 'Plano de saúde pet'],
    motivos: ['Preço', 'Não respondeu', 'Vai pensar / sem urgência', 'Fechou com outra clínica', 'Distância / horário', 'Outro'],
    campos: [
      F('pet_nome', 'Nome do pet', 'texto', { grupo: 'Pet' }),
      F('especie', 'Espécie', 'opcoes', { grupo: 'Pet', opcoes: ['Cão', 'Gato', 'Ave', 'Roedor', 'Réptil', 'Outro'] }),
      F('raca', 'Raça', 'texto', { grupo: 'Pet', ph: 'Ex.: SRD, shih-tzu' }),
      F('sexo_pet', 'Sexo', 'opcoes', { grupo: 'Pet', opcoes: ['Macho', 'Fêmea'] }),
      F('pet_nascimento', 'Nascimento (ou idade aproximada)', 'texto', { grupo: 'Pet', ph: 'Ex.: 03/2021 ou 4 anos' }),
      F('peso', 'Peso (kg)', 'numero', { grupo: 'Pet' }),
      F('castrado', 'Castrado(a)?', 'opcoes', { grupo: 'Pet', opcoes: ['Sim', 'Não', 'Não sabe'] }),
      F('vacinas', 'Vacinas em dia?', 'opcoes', { grupo: 'Pet', opcoes: ['Sim', 'Não', 'Não sabe'] }),
      F('queixa', 'Queixa / motivo do contato', 'texto-longo', { grupo: 'Pet', span: 2, ph: 'Ex.: coceira há 2 semanas, quer castrar' }),
      F('outros_pets', 'Outros pets na casa', 'texto', { grupo: 'Pet', span: 2, ph: 'Ex.: 2 gatos (Mel e Tom)' }),
      F('email', 'E-mail do tutor', 'email', { grupo: 'Tutor' }),
      F('cpf', 'CPF do tutor', 'cpf', { grupo: 'Tutor' }),
      F('instagram', 'Instagram', 'insta', { grupo: 'Tutor' }),
      F('veterinario', 'Veterinário(a) responsável', 'texto', { grupo: 'Tutor' }),
      F('pagamento', 'Forma de pagamento', 'opcoes', { grupo: 'Tutor', opcoes: PAGAMENTO }),
      ...ENDERECO(),
    ],
    msg: 'Oi, {nome}! Tudo bem? Aqui é da {clinica} 🐾 Vi sua mensagem e já vou te ajudar.',
    confirma: 'Oi, {nome}! Passando para confirmar a consulta do seu pet {quando} aqui na {clinica}. Podemos confirmar? 🐾',
    exProc: 'Ex.: castração, vacinas, check-up', exObs: 'Ex.: nome do pet, espécie e idade, prefere sábado…',
    exNota: 'Anotar (ex.: enviei o orçamento da castração)', pitch: 'Do “oi, quanto custa a castração?” no WhatsApp até o serviço fechado.',
  },
  agencia: {
    id: 'agencia', rotulo: 'Agência', area: 'Marketing digital', selo: 'Agência',
    slogan: 'O CRM da agência de marketing digital',
    local: 'agência', Local: 'Agência', localDo: 'da agência', noLocal: 'na agência',
    profissionais: 'profissionais', registro: 'CNPJ', registroEx: 'Se tiver',
    t: { pessoa: 'lead', pessoas: 'leads', novo: 'Novo lead', novos: 'novos', o: 'o',
         aval: 'reunião', avals: 'reuniões', trat: 'serviço', trats: 'serviços', fechado: 'fechado', fechados: 'fechados' },
    etapas: { novo: ['Novo lead', 'Novos'], contato: ['Em conversa', 'Conversa'], agendado: ['Reunião marcada', 'Reunião'],
              compareceu: ['Proposta enviada', 'Proposta'], fechou: ['Fechou contrato', 'Fechou'], perdido: ['Não fechou', 'Não fechou'] },
    procedimentos: ['Gestão de redes sociais', 'Tráfego pago (Meta Ads)', 'Tráfego pago (Google Ads)', 'Tráfego pago (Meta Ads e Google Ads)', 'Social media + tráfego',
      'Criação de site', 'Landing page', 'Identidade visual / branding', 'Produção de vídeo', 'SEO', 'E-mail marketing',
      'Automação de WhatsApp / CRM', 'Consultoria / mentoria', 'Pacote completo'],
    motivos: ['Preço', 'Não respondeu', 'Vai pensar / sem urgência', 'Fechou com outra agência', 'Vai fazer internamente', 'Sem verba no momento', 'Outro'],
    origens: ['Indicação', 'Instagram', 'WhatsApp', 'Site / formulário', 'Anúncio', 'Google', 'LinkedIn', 'Prospecção ativa', 'Evento / networking', 'Outro'],
    campos: [
      F('empresa', 'Nome da empresa', 'texto', { grupo: 'Empresa', span: 2 }),
      F('cnpj', 'CNPJ', 'cnpj', { grupo: 'Empresa' }),
      F('segmento', 'Segmento / nicho', 'texto', { grupo: 'Empresa', ph: 'Ex.: imobiliária, clínica, restaurante' }),
      F('site', 'Site', 'url', { grupo: 'Empresa', ph: 'www.empresa.com.br' }),
      F('instagram', 'Instagram', 'insta', { grupo: 'Empresa', ph: '@empresa' }),
      F('outras_redes', 'Outras redes (Facebook, TikTok, LinkedIn…)', 'texto', { grupo: 'Empresa', span: 2 }),
      F('contato_cargo', 'Cargo de quem falou com você', 'texto', { grupo: 'Contato e decisão', ph: 'Ex.: sócio, gerente de marketing' }),
      F('decisor', 'Quem decide', 'texto', { grupo: 'Contato e decisão', ph: 'Nome e cargo' }),
      F('email', 'E-mail', 'email', { grupo: 'Contato e decisão' }),
      F('telefone2', 'Outro telefone', 'texto', { grupo: 'Contato e decisão' }),
      F('verba_midia', 'Verba mensal de anúncios', 'dinheiro', { grupo: 'Comercial' }),
      F('fee_mensal', 'Fee mensal proposto / fechado', 'dinheiro', { grupo: 'Comercial' }),
      F('setup', 'Valor de setup / projeto', 'dinheiro', { grupo: 'Comercial' }),
      F('tipo_contrato', 'Tipo de contrato', 'opcoes', { grupo: 'Comercial', opcoes: ['Mensal (recorrente)', 'Projeto pontual', 'Mensal + setup', 'Por desempenho'] }),
      F('inicio_contrato', 'Início do contrato', 'data', { grupo: 'Comercial' }),
      F('duracao', 'Duração / fidelidade', 'opcoes', { grupo: 'Comercial', opcoes: ['Sem fidelidade', '3 meses', '6 meses', '12 meses'] }),
      F('ja_anuncia', 'Já investe em marketing?', 'opcoes', { grupo: 'Comercial', opcoes: ['Não', 'Sim, faz sozinho', 'Sim, com outra agência', 'Sim, com freelancer'] }),
      F('objetivo', 'Objetivo / dor principal', 'texto-longo', { grupo: 'Comercial', span: 2, ph: 'Ex.: quer mais leads no WhatsApp, lançar um empreendimento, melhorar o Instagram' }),
      F('drive', 'Link do Drive do cliente', 'url', { grupo: 'Links e acessos', span: 2, ph: 'https://drive.google.com/…' }),
      F('link_proposta', 'Link da proposta', 'url', { grupo: 'Links e acessos', span: 2 }),
      F('link_contrato', 'Link do contrato', 'url', { grupo: 'Links e acessos', span: 2 }),
      ...ENDERECO('Endereço da empresa'),
    ],
    msg: 'Olá, {nome}! Tudo bem? Aqui é da {clinica} 🚀 Vi seu contato e já vou te ajudar.',
    confirma: 'Olá, {nome}! Passando para confirmar nossa reunião {quando}. Podemos confirmar? 😊',
    exProc: 'Ex.: social media + tráfego pago', exObs: 'Ex.: segmento da empresa, verba de mídia, quem decide, prazo para começar…',
    exNota: 'Anotar (ex.: enviei a proposta comercial)', pitch: 'Do “oi, quanto custa pra cuidar do meu Instagram?” até o contrato assinado.',
  },
};

export const PERFIL_PADRAO = 'odonto';

// Etapas do funil (a chave não muda; os nomes vêm do perfil)
export const ETAPAS = [
  { id: 'novo' }, { id: 'contato' }, { id: 'agendado' }, { id: 'compareceu' }, { id: 'fechou' }, { id: 'perdido' },
];
export const ETAPAS_ABERTAS = ['novo', 'contato', 'agendado', 'compareceu'];

// Termos do perfil em uso. T.pessoa = "paciente" ou "cliente", T.Pessoa = "Paciente"...
export const T = {};
export let PERFIL = PERFIS[PERFIL_PADRAO];

const cap = s => s.charAt(0).toUpperCase() + s.slice(1);

export function aplicarPerfil(id) {
  PERFIL = PERFIS[id] || PERFIS[PERFIL_PADRAO];
  const p = PERFIL;
  for (const [k, v] of Object.entries(p.t)) { T[k] = v; T[cap(k)] = cap(v); }
  ETAPAS.forEach(e => { [e.nome, e.curto] = p.etapas[e.id]; });
  CONFIG.SLOGAN = p.slogan;
  CONFIG.WHATSAPP_MSG = p.msg;
  CONFIG.WHATSAPP_CONFIRMA = p.confirma;
  CONFIG.WHATSAPP_RETORNO = p.retorno || p.msg;
  CONFIG.PROCEDIMENTOS = p.procedimentos;
  CONFIG.MOTIVOS_PERDA = p.motivos;
  CONFIG.ORIGENS = p.origens || ORIGENS_PADRAO;
  document.documentElement.dataset.perfil = p.id;
  return p;
}

aplicarPerfil(PERFIL_PADRAO);
