import { cleanup, render, screen } from '@testing-library/react'
import { afterEach, describe, it, expect } from 'vitest'
import TarjetaMascota from './TarjetaMascota'

afterEach(cleanup)

const mascotaMock = {
  id: 1,
  nombre: 'Luna',
  especie: 'Perro',
  raza: 'Labrador',
  edad: 3,
  historialMedico: 'Vacunas al día.'
}

describe('TarjetaMascota:', () => {
  it('muestra el nombre de la mascota', () => {
    render(<TarjetaMascota mascota={mascotaMock} />)
    expect(screen.getByText('Luna')).toBeDefined()
  })

  it('muestra la especie', () => {
    render(<TarjetaMascota mascota={mascotaMock} />)
    expect(screen.getByText('Perro')).toBeDefined()
  })

  it('muestra la raza', () => {
    render(<TarjetaMascota mascota={mascotaMock} />)
    expect(screen.getByText('Labrador')).toBeDefined()
  })

  it('muestra la edad en años', () => {
    render(<TarjetaMascota mascota={mascotaMock} />)
    expect(screen.getByText(/3 año/i)).toBeDefined()
  })

  it('muestra el historial médico', () => {
    render(<TarjetaMascota mascota={mascotaMock} />)
    expect(screen.getByText(/Vacunas al día/i)).toBeDefined()
  })

  it('muestra el emoji de perro para especie Perro', () => {
    render(<TarjetaMascota mascota={mascotaMock} />)
    expect(screen.getByText('🐕')).toBeDefined()
  })

  it('muestra emoji de gato para especie Gato', () => {
    render(<TarjetaMascota mascota={{ ...mascotaMock, especie: 'Gato' }} />)
    expect(screen.getByText('🐈')).toBeDefined()
  })
})
