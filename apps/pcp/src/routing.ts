export type RoutingReference = Readonly<{
  modelCode: string
  revisionId: string
}>

type RoutingMaterial = Readonly<{
  code: string
  name: string
  quantity: number
  unit: 'un.' | 'm'
}>

type RoutingStep = Readonly<{
  code: string
  name: string
  referenceHours: number
  checklist: readonly string[]
}>

export type RoutingRevision = Readonly<{
  id: string
  materials: readonly RoutingMaterial[]
  steps: readonly RoutingStep[]
}>

export type EquipmentModel = Readonly<{
  code: string
  name: string
  revisions: readonly RoutingRevision[]
}>

export function findRoutingRevision(models: readonly EquipmentModel[], reference: RoutingReference) {
  const model = models.find(({ code }) => code === reference.modelCode)
  return model?.revisions.find(({ id }) => id === reference.revisionId)
}
