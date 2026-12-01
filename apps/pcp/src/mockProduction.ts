import type { CapacityDay, ProductionOrder } from './production'
import type { RoutingReference } from './routing'

type RoutedOrder = ProductionOrder & { routing: RoutingReference }

export const demoOrder = {
  id: 'OS-DEMO-01',
  equipment: 'Skid de incêndio',
  remainingHours: 24,
  routing: { modelCode: 'BOM-01', revisionId: 'R1' },
  pendingMaterialCode: 'HID-MANGOTE',
  responsible: 'Almoxarifado',
}

export const readyOrder: RoutedOrder = {
  id: 'OS-DEMO-02',
  equipment: 'Painel de comando',
  remainingHours: 12,
  routing: { modelCode: 'PNL-01', revisionId: 'R1' },
  kitConfirmed: true,
}

// Capacidade da janela: 5 dias uteis x 13,6 h/dia = 68,0 h-homem.
// Mesma formula do prototipo e do modelo canonico: montadores x 8 h x 0,85
// (docs/prototipo/states.md, docs/desafio/design.md, docs/solucao/resumo-solucao.md 2.2).
export const mockCapacity: readonly CapacityDay[] = [
  { date: '2027-01-04', availableHours: 13.6 },
  { date: '2027-01-05', availableHours: 13.6 },
  { date: '2027-01-06', availableHours: 13.6 },
  { date: '2027-01-07', availableHours: 13.6 },
  { date: '2027-01-08', availableHours: 13.6 },
]
