# Veterinaria Cuidado Animal
**Ignacio Toro · PFY2202**

Sistema de gestión para la veterinaria "Cuidado Animal". Permite visualizar clientes, sus mascotas y las atenciones agendadas por día.

---

## Tecnologías

- React 19 + Vite
- React Router DOM
- Redux Toolkit + React Redux
- Apollo Client (GraphQL)
- MSW (Mock Service Worker) — backend mock REST y GraphQL
- Tailwind CSS
- Vitest + React Testing Library (pruebas unitarias)
- Cypress (pruebas end-to-end)

---

## Instalación

```bash
npm install
npx msw init public --save
```

## Ejecución

```bash
npm run dev
```

## Pruebas unitarias

```bash
npm run test
```

## Cobertura unitaria

```bash
npm run coverage
```

## Pruebas E2E (Cypress)

Con la app corriendo (`npm run dev`):

```bash
npm run cypress:open   # modo interactivo
npm run cypress:run    # modo headless
```

---

## Funcionalidades

- **Inicio:** página de bienvenida con accesos directos.
- **Clientes:** listado de clientes obtenido por REST (`/api/clientes`).
- **Detalle Cliente:** información del cliente y sus mascotas, obtenida por GraphQL.
- **Atenciones:** listado de atenciones agendadas con filtro por día (máx. 8 por día), obtenido por REST (`/api/atenciones?fecha=YYYY-MM-DD`).
