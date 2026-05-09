import { http, HttpResponse, delay, graphql } from 'msw'

const clientes = [
  {
    id: 1,
    nombre: 'María González',
    telefono: '+56 9 1234 5678',
    direccion: 'Av. Providencia 1234, Santiago',
    mascotas: [
      {
        id: 1,
        nombre: 'Luna',
        especie: 'Perro',
        raza: 'Labrador',
        edad: 3,
        historialMedico: 'Vacunas al día. Control anual 2024.'
      },
      {
        id: 2,
        nombre: 'Michi',
        especie: 'Gato',
        raza: 'Siamés',
        edad: 5,
        historialMedico: 'Esterilizado. Alergia a ciertos alimentos.'
      }
    ]
  },
  {
    id: 2,
    nombre: 'Carlos Pérez',
    telefono: '+56 9 8765 4321',
    direccion: 'Calle Las Flores 456, Ñuñoa',
    mascotas: [
      {
        id: 3,
        nombre: 'Rocky',
        especie: 'Perro',
        raza: 'Bulldog',
        edad: 2,
        historialMedico: 'En tratamiento por dermatitis.'
      }
    ]
  },
  {
    id: 3,
    nombre: 'Ana Martínez',
    telefono: '+56 9 5555 6666',
    direccion: 'Los Aromos 789, Las Condes',
    mascotas: [
      {
        id: 4,
        nombre: 'Coco',
        especie: 'Ave',
        raza: 'Cacatúa',
        edad: 7,
        historialMedico: 'Control anual. Sin patologías.'
      },
      {
        id: 5,
        nombre: 'Nieve',
        especie: 'Conejo',
        raza: 'Angora',
        edad: 1,
        historialMedico: 'Primera consulta. Vacunas pendientes.'
      }
    ]
  },
  {
    id: 4,
    nombre: 'Pedro Soto',
    telefono: '+56 9 3333 7777',
    direccion: 'Av. Grecia 321, Macul',
    mascotas: [
      {
        id: 6,
        nombre: 'Max',
        especie: 'Perro',
        raza: 'Golden Retriever',
        edad: 4,
        historialMedico: 'Vacunas al día. Operado de rodilla 2023.'
      }
    ]
  },
  {
    id: 5,
    nombre: 'Sofía Ramírez',
    telefono: '+56 9 9999 1111',
    direccion: 'Calle Nueva 100, Vitacura',
    mascotas: [
      {
        id: 7,
        nombre: 'Canela',
        especie: 'Gato',
        raza: 'Persa',
        edad: 6,
        historialMedico: 'Esterilizada. Control dental 2024.'
      }
    ]
  }
]

const atenciones = [
  { id: 1, fecha: '2025-05-10', hora: '09:00', veterinario: 'Dra. Patricia Vega', mascota: 'Luna', dueno: 'María González' },
  { id: 2, fecha: '2025-05-10', hora: '09:30', veterinario: 'Dr. Rodrigo Fuentes', mascota: 'Rocky', dueno: 'Carlos Pérez' },
  { id: 3, fecha: '2025-05-10', hora: '10:00', veterinario: 'Dra. Patricia Vega', mascota: 'Max', dueno: 'Pedro Soto' },
  { id: 4, fecha: '2025-05-10', hora: '10:30', veterinario: 'Dr. Rodrigo Fuentes', mascota: 'Canela', dueno: 'Sofía Ramírez' },
  { id: 5, fecha: '2025-05-10', hora: '11:00', veterinario: 'Dra. Patricia Vega', mascota: 'Michi', dueno: 'María González' },
  { id: 6, fecha: '2025-05-10', hora: '11:30', veterinario: 'Dr. Rodrigo Fuentes', mascota: 'Coco', dueno: 'Ana Martínez' },
  { id: 7, fecha: '2025-05-10', hora: '12:00', veterinario: 'Dra. Patricia Vega', mascota: 'Nieve', dueno: 'Ana Martínez' },
  { id: 8, fecha: '2025-05-10', hora: '12:30', veterinario: 'Dr. Rodrigo Fuentes', mascota: 'Luna', dueno: 'María González' },
  { id: 9, fecha: '2025-05-11', hora: '09:00', veterinario: 'Dra. Patricia Vega', mascota: 'Max', dueno: 'Pedro Soto' },
  { id: 10, fecha: '2025-05-11', hora: '09:30', veterinario: 'Dr. Rodrigo Fuentes', mascota: 'Rocky', dueno: 'Carlos Pérez' },
  { id: 11, fecha: '2025-05-11', hora: '10:00', veterinario: 'Dra. Patricia Vega', mascota: 'Canela', dueno: 'Sofía Ramírez' },
  { id: 12, fecha: '2025-05-11', hora: '10:30', veterinario: 'Dr. Rodrigo Fuentes', mascota: 'Michi', dueno: 'María González' },
  { id: 13, fecha: '2025-05-12', hora: '09:00', veterinario: 'Dra. Patricia Vega', mascota: 'Coco', dueno: 'Ana Martínez' },
  { id: 14, fecha: '2025-05-12', hora: '09:30', veterinario: 'Dr. Rodrigo Fuentes', mascota: 'Nieve', dueno: 'Ana Martínez' },
]

export const handlers = [
  // REST: lista de clientes
  http.get('/api/clientes', async () => {
    await delay(600)
    return HttpResponse.json(clientes)
  }),

  // REST: atenciones por día
  http.get('/api/atenciones', async ({ request }) => {
    await delay(600)
    const url = new URL(request.url)
    const fecha = url.searchParams.get('fecha')
    let resultado = fecha
      ? atenciones.filter(a => a.fecha === fecha)
      : atenciones
    resultado = resultado.slice(0, 8)
    return HttpResponse.json(resultado)
  }),

  // GraphQL: detalle de cliente con mascotas
  graphql.query('ObtenerDetalleCliente', async ({ variables }) => {
    await delay(500)
    const { id } = variables
    const cliente = clientes.find(c => c.id == id)
    if (!cliente) {
      return HttpResponse.json({
        errors: [{ message: `No se encontró cliente con id "${id}".` }]
      })
    }
    return HttpResponse.json({ data: { detalleCliente: cliente } })
  })
]
