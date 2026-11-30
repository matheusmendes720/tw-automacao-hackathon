import { useState } from 'react'
import { demoOrder, mockCapacity, readyOrder } from './mockProduction'
import { forecastOrders } from './production'
import './App.css'

const dateFormatter = new Intl.DateTimeFormat('pt-BR', {
  day: '2-digit',
  month: '2-digit',
  year: 'numeric',
  timeZone: 'UTC',
})

const capacityHours = mockCapacity.reduce((total, day) => total + day.availableHours, 0)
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
    <main className="workspace">
      <header className="page-header">
        <p className="app-name">PAUTA · PCP</p>
        <h1>Ordens de produção</h1>
        <p className="muted">Dados simulados</p>
      </header>

      <div className="planning-layout">
        <section className="panel" aria-labelledby="forecast-heading">
          <h2 id="forecast-heading">Fila e previsão</h2>
          <p className="muted">
            {capacityHours} horas-homem disponíveis em {mockCapacity.length} dias simulados.
          </p>
          <div className="orders">
            {forecasts.map(({ order, status, date }) => {
              const { id, equipment, remainingHours } = order
              return (
                <article className="order" key={id} aria-labelledby={`${id}-heading`}>
                  <div>
                    <h3 id={`${id}-heading`}>{id}</h3>
                    <p>{equipment}</p>
                    <span className="status" data-status={status}>
                      {statusLabels[status]}
                    </span>
                  </div>
                  <dl>
                    <div>
                      <dt>Horas-homem restantes</dt>
                      <dd>{remainingHours} h</dd>
                    </div>
                    <div>
                      <dt>Data estimada</dt>
                      <dd>{date ? dateFormatter.format(new Date(date)) : 'Sem data'}</dd>
                    </div>
                  </dl>
                </article>
              )
            })}
          </div>
        </section>

        <section className="panel" aria-labelledby="materials-heading">
          <h2 id="materials-heading">Conferência de insumos</h2>
          <p className="muted">{demoOrder.id}</p>
          <dl className="material-details">
            <div>
              <dt>Insumo</dt>
              <dd>{demoOrder.pendingMaterial}</dd>
            </div>
            <div>
              <dt>Responsável</dt>
              <dd>{demoOrder.responsible}</dd>
            </div>
          </dl>
          <button
            type="button"
            disabled={kitConfirmed}
            onClick={() => setKitConfirmed(true)}
          >
            Confirmar kit
          </button>
          <p className="confirmation" role="status">
            {kitConfirmed && 'Kit confirmado. A fila e as previsões foram atualizadas.'}
          </p>
        </section>
      </div>
    </main>
  )
}
