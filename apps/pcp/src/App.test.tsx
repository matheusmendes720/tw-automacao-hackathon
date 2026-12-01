import { render, screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { expect, it } from 'vitest'
import { App } from './App'

it('abre a tela de ordens de produção', () => {
  render(<App />)

  expect(screen.getByRole('heading', { name: 'Ordens de produção' })).toBeVisible()
  expect(screen.getByText('Dados simulados')).toBeVisible()
  // 5 dias uteis x 13,6 h = 68,0 h-homem: o total tem de ser arredondado para
  // nao aparecer 67,99999999999999 (soma binaria de 13,6).
  expect(screen.getByText('68')).toBeVisible()
  expect(screen.getByText('5 dias simulados')).toBeVisible()
})

it('libera a ordem após a confirmação do kit e recalcula toda a fila', async () => {
  const user = userEvent.setup()
  render(<App />)

  const firstOrder = within(screen.getByRole('article', { name: 'OS-DEMO-01' }))
  const secondOrder = within(screen.getByRole('article', { name: 'OS-DEMO-02' }))

  expect(firstOrder.getByText('Aguardando kit')).toBeVisible()
  expect(firstOrder.getByText('Sem data')).toBeVisible()
  expect(secondOrder.getByText('04/01/2027')).toBeVisible()

  const confirmButton = screen.getByRole('button', { name: 'Confirmar kit' })
  await user.click(confirmButton)

  expect(firstOrder.getByText('Na fila')).toBeVisible()
  expect(firstOrder.getByText('05/01/2027')).toBeVisible()
  expect(secondOrder.getByText('06/01/2027')).toBeVisible()
  expect(screen.getByRole('status')).toHaveTextContent('A fila e as previsões foram atualizadas.')
  expect(confirmButton).toBeDisabled()
})

it('exibe o roteiro registrado de cada ordem e mantém a revisão ao confirmar o kit', async () => {
  const user = userEvent.setup()
  render(<App />)

  const firstOrder = within(screen.getByRole('article', { name: 'OS-DEMO-01' }))
  const secondOrder = within(screen.getByRole('article', { name: 'OS-DEMO-02' }))
  const skidRouting = firstOrder.getByText('Ver roteiro', { selector: 'summary' })

  expect(firstOrder.getByText('BOM-01 · Rev. R1')).toBeVisible()
  expect(secondOrder.getByText('PNL-01 · Rev. R1')).toBeVisible()

  await user.click(skidRouting)
  expect(skidRouting.parentElement).toHaveAttribute('open')
  expect(firstOrder.getByText('24 h-homem')).toBeVisible()
  expect(firstOrder.getByText('Bomba jockey')).toBeVisible()
  const steps = within(firstOrder.getByRole('list', { name: 'Etapas do roteiro' }))
  expect(steps.getByText('Montagem elétrica')).toBeVisible()
  expect(steps.getByText('Encaminhar o conjunto identificado para acabamento e conferência.')).toBeVisible()

  await user.click(secondOrder.getByText('Ver roteiro', { selector: 'summary' }))
  expect(secondOrder.getByText('Canaleta')).toBeVisible()
  expect(secondOrder.getByText('3 m')).toBeVisible()

  await user.click(screen.getByRole('button', { name: 'Confirmar kit' }))
  expect(skidRouting.parentElement).toHaveAttribute('open')
  expect(firstOrder.getByText('BOM-01 · Rev. R1')).toBeVisible()
  expect(firstOrder.getByText('24 h-homem')).toBeVisible()
})

it('mostra na conferência o insumo pendente e a etapa que vai utilizá-lo', async () => {
  const user = userEvent.setup()
  render(<App />)

  const conference = within(screen.getByRole('region', { name: 'Conferência de insumos' }))
  expect(conference.getByText('Mangotes flexíveis de inox')).toBeVisible()
  expect(conference.getByText('Almoxarifado')).toBeVisible()
  expect(conference.getByText('Interligações hidráulicas e suportes')).toBeVisible()

  const order = within(screen.getByRole('article', { name: 'OS-DEMO-01' }))
  await user.click(order.getByText('Ver roteiro', { selector: 'summary' }))
  const group = order.getByRole('heading', { name: 'Interligações hidráulicas e suportes', level: 5 }).parentElement
  expect(group).toHaveTextContent('Mangotes flexíveis de inox')
})
