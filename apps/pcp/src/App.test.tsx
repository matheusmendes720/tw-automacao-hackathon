import { render, screen } from '@testing-library/react'
import { expect, it } from 'vitest'
import { App } from './App'

it('abre a tela de ordens de produção', () => {
  render(<App />)

  expect(screen.getByRole('heading', { name: 'Ordens de produção' })).toBeVisible()
})
