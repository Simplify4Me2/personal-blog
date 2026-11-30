import { test, expect } from 'vitest'
import { render, screen } from '@testing-library/react'
import App from './App'
import { MemoryRouter, Route, Routes } from 'react-router'
import { AboutPage } from './pages'

test('example test', () => {
  render(<MemoryRouter initialEntries={['/about']} ><Routes><Route path="/about" element={<App />} ><Route path="/about" element={<AboutPage />} /></Route></Routes></MemoryRouter>)
  expect(screen.getByRole('heading', { name: /About/i })).toBeInTheDocument()
})