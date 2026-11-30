import { expect, it } from 'vitest'
import { forecastOrders } from './production'
import type { ProductionOrder } from './production'

const firstOrder: ProductionOrder = {
  id: 'OS-01',
  equipment: 'Conjunto de bombeamento',
  remainingHours: 12,
  kitConfirmed: true,
}

const secondOrder: ProductionOrder = {
  id: 'OS-02',
  equipment: 'Painel de comando',
  remainingHours: 4,
  kitConfirmed: true,
}

it('consome a capacidade disponível entre dias e aceita o encaixe exato', () => {
  const forecasts = forecastOrders([firstOrder, secondOrder], [
    { date: '2027-01-04', availableHours: 12 },
    { date: '2027-01-05', availableHours: 0 },
    { date: '2027-01-06', availableHours: 4 },
  ])

  expect(forecasts).toEqual([
    { order: firstOrder, status: 'scheduled', date: '2027-01-04' },
    { order: secondOrder, status: 'scheduled', date: '2027-01-06' },
  ])
})

it('mantém a sequência mesmo quando uma ordem menor caberia sozinha na janela', () => {
  const forecasts = forecastOrders([firstOrder, secondOrder], [
    { date: '2027-01-04', availableHours: 8 },
  ])

  expect(forecasts).toEqual([
    { order: firstOrder, status: 'outside-window', date: null },
    { order: secondOrder, status: 'outside-window', date: null },
  ])
})
