// Conteúdo do minicurso "Sustentabilidade Digital" — ODS 12 (Metas 12.2 e 12.8).
// Os dados de consumo de energia seguem o exemplo da apostila da disciplina:
// um computador de 300 W ligado 8h/dia consome ~876 kWh/ano; ligado 24h/dia, ~2.628 kWh/ano.

export const modulos = [
  {
    id: 'vida-util-hardware',
    titulo: 'Vida útil do hardware',
    icone: '🖥️',
    resumo: 'Por que prolongar a vida dos equipamentos é a atitude mais sustentável da TI.',
    secoes: [
      {
        titulo: 'O custo invisível de fabricar um computador',
        texto:
          'A maior parte do impacto ambiental de um computador acontece antes de ele ser ligado pela primeira vez. ' +
          'Fabricar um notebook consome centenas de quilos de matéria-prima — minérios, água e energia — e envolve a ' +
          'extração de metais como ouro, cobre, lítio e terras-raras. Cada ano a mais que um equipamento permanece em ' +
          'uso dilui esse custo de fabricação e adia a produção de um aparelho novo.',
      },
      {
        titulo: 'Manutenção e upgrade em vez de troca',
        texto:
          'Boa parte das máquinas descartadas ainda teria anos de vida com cuidados simples: limpeza interna para evitar ' +
          'superaquecimento, troca de pasta térmica, substituição de HD por SSD e ampliação de memória RAM. Um upgrade de ' +
          'SSD + RAM custa uma fração de um computador novo e costuma devolver o desempenho que o usuário sente falta. ' +
          'Antes de pedir troca de equipamento, vale perguntar: o problema é a máquina ou falta de manutenção?',
      },
      {
        titulo: 'Reuso dentro e fora da empresa',
        texto:
          'Quando um setor realmente precisa de máquinas mais potentes, os equipamentos antigos podem ser realocados para ' +
          'funções mais leves (recepção, consulta, ponto de atendimento) ou doados para escolas, ONGs e projetos sociais. ' +
          'O equipamento que não serve mais para um uso ainda pode ser excelente para outro — isso é consumo responsável ' +
          'aplicado à TI.',
      },
    ],
    quiz: [
      {
        pergunta: 'Em qual fase da vida de um computador se concentra a maior parte do impacto ambiental?',
        opcoes: [
          'No uso diário, por causa da energia elétrica',
          'Na fabricação, antes mesmo de ele ser ligado',
          'No transporte até a loja',
          'No descarte final',
        ],
        correta: 1,
        explicacao:
          'A fabricação consome centenas de quilos de matéria-prima e muita energia. Por isso, prolongar a vida útil é a ação de maior impacto.',
      },
      {
        pergunta: 'Um computador da empresa está lento. Qual é a atitude mais sustentável?',
        opcoes: [
          'Solicitar imediatamente um equipamento novo',
          'Avaliar manutenção e upgrade (SSD, RAM, limpeza) antes de pensar em troca',
          'Aposentar a máquina e guardá-la no depósito',
          'Formatar e vender a máquina',
        ],
        correta: 1,
        explicacao:
          'Upgrades simples como SSD e RAM recuperam o desempenho na maioria dos casos, por uma fração do custo e do impacto de um equipamento novo.',
      },
      {
        pergunta: 'O que fazer com computadores que ficaram fracos para o setor de engenharia, mas ainda funcionam?',
        opcoes: [
          'Descartar no lixo comum',
          'Guardar indefinidamente no almoxarifado',
          'Realocar para funções mais leves ou doar para escolas e projetos sociais',
          'Desmontar para vender as peças como sucata',
        ],
        correta: 2,
        explicacao:
          'Reuso interno ou doação mantém o equipamento cumprindo função social e adia a fabricação de máquinas novas.',
      },
    ],
  },
  {
    id: 'energia-em-ti',
    titulo: 'Consumo de energia em TI',
    icone: '⚡',
    resumo: 'Quanto custa deixar tudo ligado — e como reduzir esse número hoje.',
    secoes: [
      {
        titulo: 'O número que ninguém calcula',
        texto:
          'Um único computador de 300 W ligado 8 horas por dia consome cerca de 876 kWh por ano. O mesmo computador ' +
          'ligado 24 horas por dia chega a 2.628 kWh por ano — o triplo. Multiplique pela quantidade de máquinas da ' +
          'empresa e o desperdício de deixar equipamentos ligados fora do expediente vira uma conta relevante, em ' +
          'dinheiro e em emissões.',
      },
      {
        titulo: 'Hábitos que custam zero',
        texto:
          'Desligar o computador e o monitor ao fim do expediente é o hábito de maior retorno. Configurar a suspensão ' +
          'automática após alguns minutos de inatividade cobre os esquecimentos: a máquina "dorme" sozinha e acorda em ' +
          'segundos. Monitores merecem atenção especial — muitos ficam ligados exibindo protetor de tela a noite inteira, ' +
          'consumindo energia sem nenhuma utilidade.',
      },
      {
        titulo: 'Configurações que ajudam',
        texto:
          'Além da suspensão automática, ajustar o brilho da tela, ativar os modos de economia de energia do sistema ' +
          'operacional e desligar periféricos que não estão em uso (impressoras, caixas de som, segundo monitor) reduz o ' +
          'consumo sem afetar o trabalho. Em escala, a TI pode automatizar isso por política de grupo, aplicando a ' +
          'configuração para todos os computadores de uma vez.',
      },
    ],
    quiz: [
      {
        pergunta: 'Um computador de 300 W ligado 24h/dia consome ~2.628 kWh/ano. Ligado apenas 8h/dia, o consumo cai para aproximadamente:',
        opcoes: ['2.000 kWh/ano', '1.500 kWh/ano', '876 kWh/ano', '100 kWh/ano'],
        correta: 2,
        explicacao:
          'Reduzindo de 24h para 8h diárias, o consumo cai de ~2.628 kWh para ~876 kWh por ano — um terço. É o exemplo da apostila da disciplina.',
      },
      {
        pergunta: 'Qual atitude cobre os "esquecimentos" de quem sai e deixa o computador ligado?',
        opcoes: [
          'Colocar um aviso na parede',
          'Configurar a suspensão automática após inatividade',
          'Trocar o computador por um mais novo',
          'Reduzir o expediente',
        ],
        correta: 1,
        explicacao:
          'A suspensão automática faz a máquina "dormir" sozinha após alguns minutos sem uso e acordar em segundos quando necessário.',
      },
      {
        pergunta: 'Como a equipe de TI pode aplicar economia de energia em todos os computadores da empresa de uma vez?',
        opcoes: [
          'Enviando um e-mail pedindo colaboração',
          'Visitando máquina por máquina todo mês',
          'Por política de grupo, automatizando as configurações de energia',
          'Não é possível aplicar em escala',
        ],
        correta: 2,
        explicacao:
          'Políticas de grupo permitem definir suspensão automática e modos de economia para todas as máquinas centralizadamente.',
      },
    ],
  },
  {
    id: 'reducao-impressao',
    titulo: 'Redução de impressão',
    icone: '📄',
    resumo: 'Papel, toner e energia: o fluxo digital como padrão do escritório.',
    secoes: [
      {
        titulo: 'O papel que ninguém lê',
        texto:
          'Grande parte das impressões corporativas é lida uma única vez — ou esquecida na bandeja da impressora. Cada ' +
          'folha carrega o custo da celulose, da água do processo, do transporte, do toner e da energia da impressora. ' +
          'A pergunta antes de imprimir é simples: este documento precisa existir em papel ou só precisa ser lido?',
      },
      {
        titulo: 'Assinatura digital vale como a de papel',
        texto:
          'Contratos, autorizações e documentos internos podem ser assinados digitalmente com validade jurídica no Brasil ' +
          '(MP 2.200-2/2001 e Lei 14.063/2020). O fluxo digital elimina a sequência imprimir → assinar → digitalizar → ' +
          'arquivar, economiza papel e ainda acelera o processo: o documento assinado chega em minutos, não em dias.',
      },
      {
        titulo: 'Quando imprimir for inevitável',
        texto:
          'Para os casos em que o papel é exigido, pequenos ajustes cortam o consumo pela metade: impressão frente e verso ' +
          'como padrão, modo rascunho para documentos internos, preto e branco em vez de colorido e revisão na tela antes ' +
          'de enviar para a fila — boa parte do desperdício são páginas impressas com erro.',
      },
    ],
    quiz: [
      {
        pergunta: 'Qual é o destino de boa parte das impressões em escritórios?',
        opcoes: [
          'São arquivadas por décadas',
          'São lidas uma única vez ou esquecidas na impressora',
          'São recicladas imediatamente',
          'São digitalizadas de volta',
        ],
        correta: 1,
        explicacao:
          'Muito do que se imprime é lido uma vez ou nem retirado da bandeja — por isso a pergunta "precisa ser papel?" evita tanto desperdício.',
      },
      {
        pergunta: 'Sobre a assinatura digital no Brasil, é correto afirmar:',
        opcoes: [
          'Só vale para documentos do governo',
          'Tem validade jurídica e elimina o ciclo imprimir-assinar-digitalizar',
          'É válida apenas se acompanhada de cópia impressa',
          'Ainda não é regulamentada',
        ],
        correta: 1,
        explicacao:
          'A MP 2.200-2/2001 e a Lei 14.063/2020 dão validade jurídica às assinaturas eletrônicas, dispensando o fluxo em papel.',
      },
      {
        pergunta: 'Quando imprimir é inevitável, qual configuração reduz o consumo de papel pela metade?',
        opcoes: [
          'Imprimir em modo colorido',
          'Imprimir frente e verso como padrão',
          'Aumentar o tamanho da fonte',
          'Imprimir duas cópias por segurança',
        ],
        correta: 1,
        explicacao: 'A impressão frente e verso (duplex) como padrão corta o consumo de folhas pela metade sem nenhum esforço do usuário.',
      },
    ],
  },
  {
    id: 'descarte-e-lixo',
    titulo: 'Descarte ecológico (e-lixo)',
    icone: '♻️',
    resumo: 'Para onde vai o equipamento que morreu — e por que isso importa.',
    secoes: [
      {
        titulo: 'O que é lixo eletrônico',
        texto:
          'Computadores, monitores, celulares, baterias, cabos e periféricos formam o e-lixo — o tipo de resíduo que mais ' +
          'cresce no mundo. Esses equipamentos contêm metais pesados como chumbo, mercúrio e cádmio que, no lixo comum, ' +
          'contaminam o solo e a água. Ao mesmo tempo, contêm materiais valiosos (ouro, cobre, alumínio) que a reciclagem ' +
          'recupera.',
      },
      {
        titulo: 'Logística reversa: a lei do retorno',
        texto:
          'A Política Nacional de Resíduos Sólidos (Lei 12.305/2010) obriga fabricantes e lojistas de eletrônicos a manter ' +
          'sistemas de logística reversa: o consumidor pode devolver equipamentos usados em pontos de coleta para que o ' +
          'fabricante dê o destino correto. Grandes redes de varejo e assistências técnicas costumam ter coletores de ' +
          'pilhas, baterias e aparelhos.',
      },
      {
        titulo: 'Descarte responsável na prática',
        texto:
          'Antes de descartar um equipamento corporativo: apague os dados de forma segura (formatação simples não basta ' +
          'para dados sensíveis), avalie doação se ainda funciona, e encaminhe o que não funciona a cooperativas de ' +
          'reciclagem de eletrônicos ou pontos de logística reversa da sua cidade. Nunca descarte eletrônicos, pilhas ou ' +
          'baterias no lixo comum.',
      },
    ],
    quiz: [
      {
        pergunta: 'Por que o e-lixo não pode ir para o lixo comum?',
        opcoes: [
          'Porque ocupa muito espaço no caminhão',
          'Porque contém metais pesados que contaminam solo e água',
          'Porque é proibido transportar eletrônicos',
          'Pode ir, desde que em sacos fechados',
        ],
        correta: 1,
        explicacao:
          'Chumbo, mercúrio e cádmio presentes nos eletrônicos contaminam o ambiente — e a reciclagem ainda recupera materiais valiosos.',
      },
      {
        pergunta: 'O que a logística reversa (Lei 12.305/2010) garante ao consumidor?',
        opcoes: [
          'Desconto na compra de um aparelho novo',
          'Conserto gratuito de equipamentos antigos',
          'Pontos de coleta onde fabricantes e lojistas recebem eletrônicos usados',
          'Recolhimento domiciliar obrigatório pela prefeitura',
        ],
        correta: 2,
        explicacao:
          'A Política Nacional de Resíduos Sólidos obriga fabricantes e lojistas a manter pontos de coleta e dar destino correto aos eletrônicos.',
      },
      {
        pergunta: 'Antes de descartar um computador corporativo, o primeiro cuidado deve ser:',
        opcoes: [
          'Remover etiquetas de patrimônio',
          'Apagar os dados de forma segura',
          'Retirar a memória RAM',
          'Pintar o gabinete',
        ],
        correta: 1,
        explicacao:
          'Dados corporativos exigem apagamento seguro — formatação simples permite recuperação. Só depois o equipamento segue para doação ou reciclagem.',
      },
    ],
  },
]
