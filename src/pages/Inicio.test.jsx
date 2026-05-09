import { cleanup, render, screen } from '@testing-library/react'
import { afterEach, describe, it, expect } from 'vitest'
import { MemoryRouter } from 'react-router-dom'
import Inicio from './Inicio'

afterEach(cleanup)

describe('Inicio:', () => {
  it('muestra el mensaje de bienvenida', () => {
    render(<MemoryRouter><Inicio /></MemoryRouter>)
    expect(screen.getByText(/Bienvenido a Cuidado Animal/i)).toBeDefined()
  })

  it('muestra la descripción del sistema', () => {
    render(<MemoryRouter><Inicio /></MemoryRouter>)
    expect(screen.getByText(/Sistema de gestión/i)).toBeDefined()
  })

  it('muestra el botón para ir a Clientes', () => {
    render(<MemoryRouter><Inicio /></MemoryRouter>)
    expect(screen.getByText(/Ver Clientes/i)).toBeDefined()
  })

  it('muestra el botón para ir a Atenciones', () => {
    render(<MemoryRouter><Inicio /></MemoryRouter>)
    expect(screen.getByText(/Ver Atenciones/i)).toBeDefined()
  })

  it('el link de clientes apunta a /clientes', () => {
    render(<MemoryRouter><Inicio /></MemoryRouter>)
    const link = screen.getByRole('link', { name: /Ver Clientes/i })
    expect(link.getAttribute('href')).toBe('/clientes')
  })

  it('el link de atenciones apunta a /atenciones', () => {
    render(<MemoryRouter><Inicio /></MemoryRouter>)
    const link = screen.getByRole('link', { name: /Ver Atenciones/i })
    expect(link.getAttribute('href')).toBe('/atenciones')
  })
})
