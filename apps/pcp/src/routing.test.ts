import { expect, it } from 'vitest'
import { mockEquipmentModels } from './mockRouting'
import { findRoutingRevision } from './routing'

it('consulta a revisão registrada mesmo com uma revisão mais nova no catálogo', () => {
  const reference = { modelCode: 'BOM-01', revisionId: 'R1' }
  const applied = findRoutingRevision(mockEquipmentModels, reference)
  const newer = findRoutingRevision(mockEquipmentModels, { ...reference, revisionId: 'R2' })

  expect(applied?.steps.map(({ code, referenceHours }) => [code, referenceHours])).toEqual([
    ['PREP', 4],
    ['MONT', 16],
    ['INSP', 4],
  ])
  expect(applied?.materials.map(({ code }) => code)).toEqual(['SIM-01', 'SIM-02'])
  expect(newer?.materials.map(({ code }) => code)).toContain('SIM-03')
})

it('deixa a revisão indisponível quando o modelo ou a revisão vinculada não existe', () => {
  expect(findRoutingRevision(mockEquipmentModels, { modelCode: 'BOM-01', revisionId: 'R9' })).toBeUndefined()
  expect(findRoutingRevision(mockEquipmentModels, { modelCode: 'INEXISTENTE', revisionId: 'R1' })).toBeUndefined()
})
