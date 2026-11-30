import type { CapacityDay, ProductionOrder } from './production'
import type { RoutingReference } from './routing'

type RoutedOrder = ProductionOrder & { routing: RoutingReference }

export const demoOrder = {
  id: 'OS-DEMO-01',
  equipment: 'Conjunto de bombeamento',
  remainingHours: 24,
  routing: { modelCode: 'BOM-01', revisionId: 'R1' },
  pendingMaterial: 'Conexão de saída',
  responsible: 'Almoxarifado',
}

export const readyOrder: RoutedOrder = {
  id: 'OS-DEMO-02',
  equipment: 'Painel de comando',
  remainingHours: 12,
  routing: { modelCode: 'PNL-01', revisionId: 'R1' },
  kitConfirmed: true,
}

export const mockCapacity: readonly CapacityDay[] = [
  { date: '2027-01-04', availableHours: 16 },
  { date: '2027-01-05', availableHours: 16 },
  { date: '2027-01-06', availableHours: 16 },
]
