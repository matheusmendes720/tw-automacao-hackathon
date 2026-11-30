import type { EquipmentModel, RoutingRevision } from './routing'

const pumpRevisionOne: RoutingRevision = {
  id: 'R1',
  materials: [
    { code: 'SIM-01', name: 'Conexão de saída', quantity: 2, unit: 'un.' },
    { code: 'SIM-02', name: 'Flange de montagem', quantity: 1, unit: 'un.' },
  ],
  steps: [
    {
      code: 'PREP',
      name: 'Preparação do conjunto',
      referenceHours: 4,
      checklist: ['Conferir os componentes com a lista de insumos.'],
    },
    {
      code: 'MONT',
      name: 'Montagem mecânica',
      referenceHours: 16,
      checklist: ['Conferir o posicionamento dos componentes.', 'Registrar pendências de montagem.'],
    },
    {
      code: 'INSP',
      name: 'Conferência final',
      referenceHours: 4,
      checklist: ['Conferir a identificação do conjunto.'],
    },
  ],
}

const pumpRevisionTwo: RoutingRevision = {
  id: 'R2',
  materials: [
    ...pumpRevisionOne.materials,
    { code: 'SIM-03', name: 'Suporte modular', quantity: 1, unit: 'un.' },
  ],
  steps: pumpRevisionOne.steps.map((step) => (
    step.code === 'MONT' ? { ...step, referenceHours: 12 } : step
  )),
}

export const mockEquipmentModels: readonly EquipmentModel[] = [
  {
    code: 'BOM-01',
    name: 'Conjunto de bombeamento',
    revisions: [pumpRevisionTwo, pumpRevisionOne],
  },
  {
    code: 'PNL-01',
    name: 'Painel de comando',
    revisions: [
      {
        id: 'R1',
        materials: [
          { code: 'SIM-04', name: 'Canaleta', quantity: 3, unit: 'm' },
          { code: 'SIM-05', name: 'Identificador de cabos', quantity: 8, unit: 'un.' },
        ],
        steps: [
          {
            code: 'SEP',
            name: 'Separação dos componentes',
            referenceHours: 2,
            checklist: ['Conferir quantidades com o roteiro.'],
          },
          {
            code: 'MONP',
            name: 'Montagem do painel',
            referenceHours: 8,
            checklist: ['Conferir a identificação dos componentes.'],
          },
          {
            code: 'CONP',
            name: 'Conferência do painel',
            referenceHours: 2,
            checklist: ['Registrar o resultado da conferência final.'],
          },
        ],
      },
    ],
  },
]
