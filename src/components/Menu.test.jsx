import { cleanup, render, screen } from '@testing-library/react'
import { afterEach, describe, it, expect } from 'vitest'
import { MemoryRouter } from 'react-router-dom'
import Menu from './Menu'

afterEach(cleanup)

const renderMenu = (initialEntry = '/') => render(
  <MemoryRouter initialEntries={[initialEntry]}>
    <Menu />
  </MemoryRouter>
)

describe('Menu:', () => {
  it('muestra el enlace de Inicio', () => {
    renderMenu()
    expect(screen.getByText(/Inicio/i)).toBeDefined()
  })

  it('muestra el enlace de Clientes', () => {
    renderMenu()
    expect(screen.getByText(/Clientes/i)).toBeDefined()
  })

  it('muestra el enlace de Atenciones', () => {
    renderMenu()
    expect(screen.getByText(/Atenciones/i)).toBeDefined()
  })

  it('renderiza el nav con aria-label', () => {
    renderMenu()
    expect(screen.getByRole('navigation')).toBeDefined()
  })

  it('tiene 3 enlaces de navegación', () => {
    renderMenu()
    const links = screen.getAllByRole('link')
    expect(links.length).toBe(3)
  })
})
