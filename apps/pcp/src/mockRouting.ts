import type { EquipmentModel, RoutingRevision } from './routing'

const skidRevisionOne: RoutingRevision = {
  id: 'R1',
  referenceDocument: 'Procedimento padrão de fabricação, montagem e teste final do skid de incêndio',
  steps: [
    {
      code: 'KIT',
      name: 'Preparação e conferência dos materiais',
      responsibleArea: 'Almoxarifado',
      referenceHours: 3,
      materials: [],
      checklist: ['Conferir a ordem, o croqui e a lista de insumos do roteiro.'],
      handoff: 'Entregar o kit conferido à fabricação. Avisar o planejamento se houver falta.',
    },
    {
      code: 'BASE',
      name: 'Estrutura e sobrebases',
      responsibleArea: 'Fabricação mecânica',
      referenceHours: 4,
      materials: [
        { code: 'EST-BASE', name: 'Estrutura metálica do skid', quantity: 1, unit: 'un.' },
        { code: 'EST-PERFIL', name: 'Perfis metálicos para sobrebases', quantity: 6, unit: 'm' },
      ],
      checklist: ['Conferir a estrutura, as sobrebases e os pontos de fixação com o croqui.'],
      handoff: 'Disponibilizar a estrutura e as sobrebases conferidas para a montagem.',
    },
    {
      code: 'MAN',
      name: 'Fabricação dos manifolds de sucção e recalque',
      responsibleArea: 'Fabricação mecânica',
      referenceHours: 4,
      materials: [
        { code: 'MAN-TUBO', name: 'Tubos dos manifolds', quantity: 8, unit: 'm' },
        { code: 'MAN-CONEXAO', name: 'Conexões dos manifolds', quantity: 6, unit: 'un.' },
      ],
      checklist: ['Conferir sucção e recalque com o croqui.'],
      handoff: 'Identificar os manifolds conferidos e encaminhá-los à integração hidráulica.',
    },
    {
      code: 'BOMBAS',
      name: 'Instalação das bombas e motores',
      responsibleArea: 'Montagem mecânica',
      referenceHours: 4,
      materials: [
        { code: 'BOM-DIESEL', name: 'Bomba diesel', quantity: 1, unit: 'un.' },
        { code: 'BOM-ELETRICA', name: 'Bomba elétrica principal', quantity: 1, unit: 'un.' },
        { code: 'BOM-JOCKEY', name: 'Bomba jockey', quantity: 1, unit: 'un.' },
        { code: 'BOM-MOTOR', name: 'Motores', quantity: 3, unit: 'un.' },
        { code: 'BOM-FIXADOR', name: 'Elementos de fixação', quantity: 12, unit: 'un.' },
      ],
      checklist: ['Conferir a posição, a fixação e o alinhamento dos conjuntos.'],
      handoff: 'Sinalizar as bases ocupadas e os conjuntos prontos para interligação.',
    },
    {
      code: 'HID',
      name: 'Interligações hidráulicas e suportes',
      responsibleArea: 'Montagem mecânica',
      referenceHours: 3,
      materials: [
        { code: 'HID-VALVULA', name: 'Válvulas e uniões', quantity: 6, unit: 'un.' },
        { code: 'HID-FLANGE', name: 'Flanges', quantity: 4, unit: 'un.' },
        { code: 'HID-MANGOTE', name: 'Mangotes flexíveis de inox', quantity: 2, unit: 'un.' },
        { code: 'HID-PERFIL', name: 'Perfis metálicos para suportes', quantity: 3, unit: 'm' },
      ],
      checklist: ['Conferir as interligações, os mangotes e a sustentação dos manifolds.'],
      handoff: 'Liberar o conjunto hidráulico com os suportes conferidos para a montagem elétrica.',
    },
    {
      code: 'ELET',
      name: 'Painéis de comando e interligações elétricas',
      responsibleArea: 'Montagem elétrica',
      referenceHours: 2,
      materials: [
        { code: 'ELE-PAINEL', name: 'Painéis de comando', quantity: 3, unit: 'un.' },
        { code: 'ELE-PRENSA', name: 'Prensa-cabos', quantity: 8, unit: 'un.' },
        { code: 'ELE-CABO', name: 'Cabos', quantity: 15, unit: 'm' },
        { code: 'ELE-TERMINAL', name: 'Terminais', quantity: 12, unit: 'un.' },
        { code: 'ELE-PRESSOSTATO', name: 'Pressostatos', quantity: 3, unit: 'un.' },
        { code: 'ELE-MANOMETRO', name: 'Manômetros', quantity: 2, unit: 'un.' },
      ],
      checklist: ['Conferir as ligações e a identificação dos cabos conforme os diagramas.'],
      handoff: 'Encaminhar o conjunto identificado para acabamento e conferência.',
    },
    {
      code: 'ACAB',
      name: 'Pintura e acabamento',
      responsibleArea: 'Acabamento',
      referenceHours: 1,
      materials: [
        { code: 'ACA-PROTECAO', name: 'Proteção anticorrosiva', quantity: 1.5, unit: 'L' },
      ],
      checklist: ['Conferir o acabamento e a legibilidade das identificações.'],
      handoff: 'Entregar o skid acabado à inspeção e aos testes.',
    },
    {
      code: 'TESTES',
      name: 'Inspeção, testes e liberação final',
      responsibleArea: 'Testes e supervisão',
      referenceHours: 3,
      materials: [],
      checklist: [
        'Registrar a inspeção preliminar e o teste de estanqueidade.',
        'Registrar os ensaios das bombas e o teste integrado.',
        'Tratar as não conformidades e registrar a inspeção final.',
      ],
      handoff: 'Encaminhar à supervisão o skid identificado e o relatório de testes para liberação.',
    },
  ],
}

const skidRevisionTwo: RoutingRevision = {
  ...skidRevisionOne,
  id: 'R2',
  steps: skidRevisionOne.steps.map((step) => (
    step.code === 'BOMBAS' ? { ...step, referenceHours: 3 } : step
  )),
}

export const mockEquipmentModels: readonly EquipmentModel[] = [
  {
    code: 'BOM-01',
    name: 'Skid de incêndio',
    revisions: [skidRevisionTwo, skidRevisionOne],
  },
  {
    code: 'PNL-01',
    name: 'Painel de comando',
    revisions: [
      {
        id: 'R1',
        steps: [
          {
            code: 'SEP',
            name: 'Separação dos componentes',
            responsibleArea: 'Almoxarifado',
            referenceHours: 2,
            materials: [],
            checklist: ['Conferir quantidades com o roteiro.'],
            handoff: 'Entregar o kit do painel à montagem elétrica.',
          },
          {
            code: 'MONP',
            name: 'Montagem do painel',
            responsibleArea: 'Montagem elétrica',
            referenceHours: 8,
            materials: [
              { code: 'SIM-04', name: 'Canaleta', quantity: 3, unit: 'm' },
              { code: 'SIM-05', name: 'Identificador de cabos', quantity: 8, unit: 'un.' },
            ],
            checklist: ['Conferir a identificação dos componentes.'],
            handoff: 'Disponibilizar o painel montado para a conferência final.',
          },
          {
            code: 'CONP',
            name: 'Conferência do painel',
            responsibleArea: 'Testes e supervisão',
            referenceHours: 2,
            materials: [],
            checklist: ['Registrar o resultado da conferência final.'],
            handoff: 'Encaminhar o registro da conferência para liberação.',
          },
        ],
      },
    ],
  },
]
