export type RoutingReference = Readonly<{
  modelCode: string
  revisionId: string
}>

type RoutingMaterial = Readonly<{
  code: string
  name: string
  quantity: number
  unit: 'un.' | 'm' | 'L'
}>

type RoutingStep = Readonly<{
  code: string
  name: string
  responsibleArea: string
  referenceHours: number
  materials: readonly RoutingMaterial[]
  checklist: readonly string[]
  handoff: string
}>

export type RoutingRevision = Readonly<{
  id: string
  referenceDocument?: string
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
