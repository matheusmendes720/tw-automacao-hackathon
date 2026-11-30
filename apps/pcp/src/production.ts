export type ProductionOrder = {
  id: string
  equipment: string
  remainingHours: number
  kitConfirmed: boolean
}

export type CapacityDay = {
  date: string
  availableHours: number
}

type OrderForecast<Order extends ProductionOrder> = { order: Order } & (
  | { status: 'waiting-for-kit' | 'outside-window'; date: null }
  | { status: 'scheduled'; date: string }
)

export function forecastOrders<Order extends ProductionOrder>(
  orders: readonly Order[],
  capacity: readonly CapacityDay[],
): OrderForecast<Order>[] {
  let totalCapacity = 0
  const planningWindow = capacity.map((day) => {
    totalCapacity += day.availableHours
    return { date: day.date, cumulativeHours: totalCapacity }
  })

  let queuedHours = 0
  return orders.map((order) => {
    if (!order.kitConfirmed) {
      return { order, status: 'waiting-for-kit', date: null }
    }

    queuedHours += order.remainingHours
    const completionDay = planningWindow.find((day) => day.cumulativeHours >= queuedHours)

    return completionDay
      ? { order, status: 'scheduled', date: completionDay.date }
      : { order, status: 'outside-window', date: null }
  })
}
