import type { CapacityDay, ProductionOrder } from './production'

export const demoOrder = {
  id: 'OS-DEMO-01',
  equipment: 'Conjunto de bombeamento',
  remainingHours: 24,
  pendingMaterial: 'Conexão de saída',
  responsible: 'Almoxarifado',
}

export const readyOrder: ProductionOrder = {
  id: 'OS-DEMO-02',
  equipment: 'Painel de comando',
  remainingHours: 12,
  kitConfirmed: true,
}

export const mockCapacity: readonly CapacityDay[] = [
  { date: '2027-01-04', availableHours: 16 },
  { date: '2027-01-05', availableHours: 16 },
  { date: '2027-01-06', availableHours: 16 },
]
