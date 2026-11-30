import { render, screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { expect, it } from 'vitest'
import { App } from './App'

it('abre a tela de ordens de produção', () => {
  render(<App />)

  expect(screen.getByRole('heading', { name: 'Ordens de produção' })).toBeVisible()
  expect(screen.getByText('Dados simulados')).toBeVisible()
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
