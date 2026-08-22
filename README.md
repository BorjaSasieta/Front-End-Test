# Front-End Test — Phone Store

Aplicación web de venta de móviles desarrollada con **Angular 21** utilizando **Standalone Components** y **esbuild** como bundler.

## Requisitos previos

- [Node.js](https://nodejs.org/) v18 o superior
- npm v10 o superior

## Instalación

```bash
git clone <url-del-repositorio>
cd Front-End-Test
npm install
```

## Scripts disponibles

| Comando | Descripción |
|---------|-------------|
| `npm start` | Ejecuta la app en modo desarrollo (`http://localhost:4200`) |
| `npm run build` | Compila la app para producción en `dist/` |
| `npm test` | Ejecuta los tests unitarios |
| `npm run lint` | Analiza el código en busca de errores de estilo |

## Estructura del proyecto

```
src/app/
├── core/
│   ├── models/          # Interfaces y modelos de datos
│   ├── services/        # Servicios (comunicación REST + caché)
│   └── interceptors/    # Interceptors HTTP
├── features/
│   ├── plp/             # Product List Page
│   │   └── components/  # Search, Item
│   ├── pdp/             # Product Detail Page
│   │   └── components/  # Image, Description, Actions
│   └── shared/          # Componentes compartidos
│       ├── header/
│       └── breadcrumbs/
└── environments/        # Configuración por entorno
```

## Arquitectura

- **Standalone Components** (Angular 21)
- **esbuild** como bundler (sin webpack)
- Comunicación con API **REST**
- Routing standalone con `provideRouter()`
- HttpClient con `provideHttpClient()` e interceptores
- **Sistema de caché** con `localStorage`

## API REST

La aplicación se conecta a un backend REST con la siguiente base de datos:

| Método | Endpoint | Descripción |
|--------|----------|-------------|
| `GET` | `/api/product` | Listado de productos |
| `GET` | `/api/product/:id` | Detalle de producto |
| `POST` | `/api/cart` | Añadir producto a la cesta |

La URL base se configura en los archivos de entorno:

```
src/environments/environment.ts       (desarrollo)
src/environments/environment.prod.ts  (producción)
```

## Sistema de Caché

La aplicación utiliza un sistema de caché en cliente basado en `localStorage` para optimizar las peticiones al API.

### Funcionamiento

- **Almacenamiento**: Los datos se guardan en `localStorage` con un timestamp de creación
- **Expiración**: Los datos expiran después de **1 hora**
- **Revalidación**: Cuando los datos expiran, se realiza una nueva petición al API
- **Prefijo**: Todas las claves usan el prefijo `phone_store_` para evitar conflictos

### Servicios cacheados

| Servicio | Método | Clave de caché |
|----------|--------|----------------|
| `ProductService` | `getProducts()` | `phone_store_products` |
| `ProductService` | `getProductById(id)` | `phone_store_product_{id}` |

### No cacheados

- `CartService.addToCart()` — Las peticiones POST nunca se cachean

### Archivos relacionados

- `src/app/core/services/cache.service.ts` — Servicio de caché
- `src/app/core/services/product.service.ts` — Integrado con caché

## Stack tecnológico

| Tecnología | Versión |
|------------|---------|
| Angular | 21.x |
| TypeScript | 5.9 |
| RxJS | 7.x |
| ESLint | 9.x |
| Angular ESLint | 21.x |
