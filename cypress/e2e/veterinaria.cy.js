describe('Veterinaria Cuidado Animal - E2E', () => {

  // ─── INICIO ────────────────────────────────────────────────────────────────
  describe('Página de Inicio', () => {
    beforeEach(() => {
      cy.visit('/')
    })

    it('muestra el nombre de la veterinaria en el header', () => {
      cy.contains('Cuidado Animal').should('be.visible')
    })

    it('muestra el mensaje de bienvenida', () => {
      cy.contains('Bienvenido a Cuidado Animal').should('be.visible')
    })

    it('muestra el botón de Ver Clientes', () => {
      cy.contains('Ver Clientes').should('be.visible')
    })

    it('muestra el botón de Ver Atenciones', () => {
      cy.contains('Ver Atenciones').should('be.visible')
    })

    it('muestra el footer con nombre del alumno', () => {
      cy.contains('Ignacio Toro').should('be.visible')
    })
  })

  // ─── NAVEGACIÓN ────────────────────────────────────────────────────────────
  describe('Navegación por menú', () => {
    beforeEach(() => {
      cy.visit('/')
    })

    it('navega a Clientes al hacer clic en el menú', () => {
      cy.contains('Clientes').click()
      cy.url().should('include', '/clientes')
    })

    it('navega a Atenciones al hacer clic en el menú', () => {
      cy.contains('Atenciones').click()
      cy.url().should('include', '/atenciones')
    })

    it('navega de vuelta a Inicio al hacer clic en Inicio', () => {
      cy.contains('Atenciones').click()
      cy.contains('Inicio').click()
      cy.url().should('eq', Cypress.config().baseUrl + '/')
    })

    it('el link del inicio en la página de bienvenida navega a clientes', () => {
      cy.contains('Ver Clientes').click()
      cy.url().should('include', '/clientes')
    })
  })

  // ─── CLIENTES ──────────────────────────────────────────────────────────────
  describe('Página de Clientes', () => {
    beforeEach(() => {
      cy.visit('/clientes')
    })

    it('muestra el título Clientes', () => {
      cy.contains('Clientes').should('be.visible')
    })

    it('carga y muestra tarjetas de clientes', () => {
      cy.contains('María González', { timeout: 8000 }).should('be.visible')
    })

    it('muestra el teléfono del cliente', () => {
      cy.contains('+56 9 1234 5678', { timeout: 8000 }).should('be.visible')
    })

    it('muestra botón Ver detalle en las tarjetas', () => {
      cy.contains('Ver detalle', { timeout: 8000 }).should('be.visible')
    })
  })

  // ─── DETALLE CLIENTE ───────────────────────────────────────────────────────
  describe('Página de Detalle de Cliente', () => {
    beforeEach(() => {
      cy.visit('/clientes')
      cy.contains('Ver detalle', { timeout: 8000 }).first().click()
    })

    it('navega a la página de detalle', () => {
      cy.url().should('include', '/cliente/')
    })

    it('muestra el nombre del cliente en el detalle', () => {
      cy.contains('María González', { timeout: 8000 }).should('be.visible')
    })

    it('muestra la sección de mascotas', () => {
      cy.contains('Mascotas', { timeout: 8000 }).should('be.visible')
    })

    it('muestra el botón para volver a clientes', () => {
      cy.contains('Volver a Clientes').should('be.visible')
    })

    it('el botón volver regresa a la lista de clientes', () => {
      cy.contains('Volver a Clientes').click()
      cy.url().should('include', '/clientes')
    })
  })

  // ─── ATENCIONES ────────────────────────────────────────────────────────────
  describe('Página de Atenciones', () => {
    beforeEach(() => {
      cy.visit('/atenciones')
    })

    it('muestra el título Atenciones Agendadas', () => {
      cy.contains('Atenciones Agendadas').should('be.visible')
    })

    it('muestra el selector de fecha', () => {
      cy.get('input[type="date"]').should('be.visible')
    })

    it('carga y muestra atenciones del día', () => {
      cy.contains('Dra. Patricia Vega', { timeout: 8000 }).should('be.visible')
    })

    it('muestra columna de veterinario', () => {
      cy.contains('Veterinario', { timeout: 8000 }).should('be.visible')
    })

    it('muestra columna de mascota', () => {
      cy.contains('Mascota', { timeout: 8000 }).should('be.visible')
    })

    it('muestra columna de dueño', () => {
      cy.contains('Dueño', { timeout: 8000 }).should('be.visible')
    })

    it('filtra atenciones al cambiar de fecha', () => {
      cy.get('input[type="date"]').clear().type('2025-05-11')
      cy.contains('Dra. Patricia Vega', { timeout: 8000 }).should('be.visible')
    })

    it('muestra mensaje cuando no hay atenciones para la fecha', () => {
      cy.get('input[type="date"]').clear().type('2000-01-01')
      cy.contains('No hay atenciones', { timeout: 8000 }).should('be.visible')
    })
  })
})
