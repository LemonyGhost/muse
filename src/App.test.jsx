import { render, screen } from '@testing-library/react'
import { expect, test } from 'vitest'
import App from './App'
import React from 'react'

test('renders Paint Inventory title', () => {
  render(<App />)
  const titleElement = screen.getByText(/Paint Inventory/i)
  expect(titleElement).toBeDefined()
})

test('renders initial paints', () => {
  render(<App />)
  // Since initial view is "Owned", it should show Mephiston Red
  const paintElement = screen.getByText(/Mephiston Red/i)
  expect(paintElement).toBeDefined()
})
