import { ArrowRight, CalendarDays, Check, Clock3, FlaskConical, Layers3 } from 'lucide-react'
import { useState } from 'react'
import { OrderRouting } from '@/components/OrderRouting'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card'
import { demoOrder, mockCapacity, readyOrder } from './mockProduction'
import { mockEquipmentModels } from './mockRouting'
import { forecastOrders } from './production'
import { findRoutingRevision } from './routing'

const dateFormatter = new Intl.DateTimeFormat('pt-BR', {
  day: '2-digit',
  month: '2-digit',
  year: 'numeric',
  timeZone: 'UTC',
})

const capacityHours = mockCapacity.reduce((total, day) => total + day.availableHours, 0)
const demoRevision = findRoutingRevision(mockEquipmentModels, demoOrder.routing)
const pendingStep = demoRevision?.steps.find((step) => (
  step.materials.some((material) => material.code === demoOrder.pendingMaterialCode)
))
const pendingMaterial = pendingStep?.materials.find((material) => material.code === demoOrder.pendingMaterialCode)
const statusLabels = {
  'waiting-for-kit': 'Aguardando kit',
  scheduled: 'Na fila',
  'outside-window': 'Sem capacidade na janela',
}

export function App() {
  const [kitConfirmed, setKitConfirmed] = useState(false)
  const orders = [{ ...demoOrder, kitConfirmed }, readyOrder]
  const forecasts = forecastOrders(orders, mockCapacity)

  return (
    <>
      <header className="border-b bg-card">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-4 sm:px-8">
          <div className="flex items-center gap-3">
            <span className="grid size-8 place-items-center rounded-lg bg-primary text-primary-foreground">
              <Layers3 className="size-4" aria-hidden="true" />
            </span>
            <span className="text-sm font-semibold tracking-tight">PAUTA</span>
            <span className="border-l pl-3 text-xs font-medium text-muted-foreground">PCP</span>
          </div>
          <Badge variant="outline" className="px-3 py-1 text-muted-foreground">
            <FlaskConical aria-hidden="true" />
            Dados simulados
          </Badge>
        </div>
      </header>

      <main className="mx-auto max-w-6xl px-4 py-8 sm:px-8 sm:py-11">
        <div className="mb-7 sm:mb-8">
          <h1 className="text-3xl leading-tight font-semibold tracking-tight sm:text-4xl">
            Ordens de produção
          </h1>
          <p className="mt-2 text-sm text-muted-foreground sm:text-base">
            Planejamento e Controle da Produção
          </p>
        </div>

        <Card className="mb-5 gap-0 py-0 shadow-none sm:mb-6">
          <CardContent className="flex flex-wrap items-center gap-x-3 gap-y-2 px-4 py-3.5 sm:px-5">
            <span className="grid size-9 place-items-center rounded-md border bg-muted/60 text-muted-foreground">
              <CalendarDays className="size-4" aria-hidden="true" />
            </span>
            <div className="flex-1">
              <p className="text-sm font-medium">Capacidade da janela</p>
              <p className="text-xs text-muted-foreground">{mockCapacity.length} dias simulados</p>
            </div>
            <p className="flex items-baseline gap-1.5">
              <span className="text-xl font-semibold tracking-tight tabular-nums">{capacityHours}</span>
              <span className="text-xs text-muted-foreground">horas-homem</span>
            </p>
          </CardContent>
        </Card>

        <div className="grid items-start gap-5 lg:grid-cols-[minmax(0,1fr)_20rem] lg:gap-6">
          <section aria-labelledby="forecast-heading">
            <Card className="gap-0 py-0 shadow-none">
              <CardHeader className="flex items-center justify-between gap-3 px-4 py-4 sm:px-5">
                <CardTitle id="forecast-heading">Fila e previsão</CardTitle>
                <Badge variant="secondary">{forecasts.length} ordens</Badge>
              </CardHeader>

              <CardContent className="p-0">
                <div
                  className="hidden grid-cols-[minmax(0,1fr)_8.5rem_7rem] gap-3 border-y bg-muted/50 px-5 py-2.5 text-xs font-medium text-muted-foreground sm:grid"
                  aria-hidden="true"
                >
                  <span>Ordem / situação</span>
                  <span>Horas restantes</span>
                  <span>Data estimada</span>
                </div>

                {forecasts.map(({ order, status, date }) => (
                  <article
                    key={order.id}
                    className="grid gap-3 border-t px-4 py-4 sm:grid-cols-[minmax(0,1fr)_8.5rem_7rem] sm:items-center sm:px-5 sm:first-of-type:border-t-0"
                    aria-labelledby={`${order.id}-heading`}
                  >
                    <div className="min-w-0 space-y-1">
                      <h3 id={`${order.id}-heading`} className="text-sm font-semibold tracking-tight">
                        {order.id}
                      </h3>
                      <p className="text-sm text-muted-foreground">{order.equipment}</p>
                      <Badge
                        variant={status === 'scheduled' ? 'secondary' : 'outline'}
                        className="mt-1 max-w-full whitespace-normal"
                        data-status={status}
                      >
                        {status === 'scheduled' ? <Check aria-hidden="true" /> : <Clock3 aria-hidden="true" />}
                        {statusLabels[status]}
                      </Badge>
                    </div>

                    <dl className="grid grid-cols-2 gap-3 sm:col-span-2 sm:grid-cols-[8.5rem_7rem]">
                      <div>
                        <dt className="text-xs text-muted-foreground sm:sr-only">Horas-homem restantes</dt>
                        <dd className="text-sm font-medium tabular-nums">{order.remainingHours} h</dd>
                      </div>
                      <div>
                        <dt className="text-xs text-muted-foreground sm:sr-only">Data estimada</dt>
                        <dd className={date ? 'text-sm font-semibold tabular-nums' : 'text-sm text-muted-foreground'}>
                          {date ? (
                            <time dateTime={date}>{dateFormatter.format(new Date(date))}</time>
                          ) : 'Sem data'}
                        </dd>
                      </div>
                    </dl>
                    <OrderRouting
                      reference={order.routing}
                      revision={findRoutingRevision(mockEquipmentModels, order.routing)}
                    />
                  </article>
                ))}
              </CardContent>
            </Card>
          </section>

          <section aria-labelledby="materials-heading">
            <Card className="gap-0 py-0 shadow-none">
              <CardHeader className="border-b px-4 py-4 sm:px-5">
                <CardTitle id="materials-heading">Conferência de insumos</CardTitle>
                <CardDescription>{demoOrder.id}</CardDescription>
              </CardHeader>

              <CardContent className="px-4 pt-4 sm:px-5">
                <dl className="divide-y rounded-lg border bg-muted/40 px-3">
                  <div className="space-y-0.5 py-2.5">
                    <dt className="text-xs text-muted-foreground">Insumo</dt>
                    <dd className="text-sm font-medium">{pendingMaterial?.name ?? 'Insumo a identificar'}</dd>
                  </div>
                  <div className="space-y-0.5 py-2.5">
                    <dt className="text-xs text-muted-foreground">Responsável</dt>
                    <dd className="text-sm font-medium">{demoOrder.responsible}</dd>
                  </div>
                  {pendingStep && (
                    <div className="space-y-0.5 py-2.5">
                      <dt className="text-xs text-muted-foreground">Necessário antes de</dt>
                      <dd className="text-sm font-medium">{pendingStep.name}</dd>
                    </div>
                  )}
                </dl>
              </CardContent>

              <CardFooter className="block px-4 pt-4 pb-4 sm:px-5">
                <Button
                  type="button"
                  size="lg"
                  className="w-full justify-between disabled:bg-muted disabled:text-muted-foreground disabled:opacity-100"
                  disabled={kitConfirmed}
                  onClick={() => setKitConfirmed(true)}
                >
                  Confirmar kit
                  {kitConfirmed ? <Check aria-hidden="true" /> : <ArrowRight aria-hidden="true" />}
                </Button>
                <p className="text-xs leading-relaxed text-muted-foreground not-empty:mt-3" role="status">
                  {kitConfirmed && 'Kit confirmado. A fila e as previsões foram atualizadas.'}
                </p>
              </CardFooter>
            </Card>
          </section>
        </div>
      </main>
    </>
  )
}
