import { expect, it } from 'vitest'
import { demoOrder } from './mockProduction'
import { mockEquipmentModels } from './mockRouting'
import { findRoutingRevision } from './routing'

it('consulta a revisão registrada mesmo com uma revisão mais nova no catálogo', () => {
  const reference = { modelCode: 'BOM-01', revisionId: 'R1' }
  const applied = findRoutingRevision(mockEquipmentModels, reference)
  const newer = findRoutingRevision(mockEquipmentModels, { ...reference, revisionId: 'R2' })

  expect(applied?.steps.find(({ code }) => code === 'BOMBAS')?.referenceHours).toBe(4)
  expect(newer?.steps.find(({ code }) => code === 'BOMBAS')?.referenceHours).toBe(3)
})

it('organiza o skid na sequência do procedimento e vincula o insumo pendente à etapa de uso', () => {
  const revision = findRoutingRevision(mockEquipmentModels, demoOrder.routing)
  const pendingStep = revision?.steps.find(({ materials }) => (
    materials.some(({ code }) => code === demoOrder.pendingMaterialCode)
  ))

  expect(revision?.steps.map(({ code }) => code)).toEqual([
    'KIT', 'BASE', 'MAN', 'BOMBAS', 'HID', 'ELET', 'ACAB', 'TESTES',
  ])
  expect(pendingStep).toMatchObject({
    code: 'HID',
    responsibleArea: 'Montagem mecânica',
    materials: expect.arrayContaining([
      expect.objectContaining({ code: demoOrder.pendingMaterialCode, name: 'Mangotes flexíveis de inox' }),
    ]),
  })
})

it('deixa a revisão indisponível quando o modelo ou a revisão vinculada não existe', () => {
  expect(findRoutingRevision(mockEquipmentModels, { modelCode: 'BOM-01', revisionId: 'R9' })).toBeUndefined()
  expect(findRoutingRevision(mockEquipmentModels, { modelCode: 'INEXISTENTE', revisionId: 'R1' })).toBeUndefined()
})
