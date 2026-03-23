import '@testing-library/jest-dom/vitest'
import { render, screen } from '@testing-library/react'
import GameLayout from './GameLayout'

test('renders struggle bar, region map, faction panel, and action panel', () => {
  render(<GameLayout />)

  expect(screen.getByText(/阶段/i)).toBeInTheDocument()
  expect(screen.getByText(/区域/i)).toBeInTheDocument()
  expect(screen.getByText(/势力/i)).toBeInTheDocument()
  expect(screen.getByText(/行动/i)).toBeInTheDocument()
})
