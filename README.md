# Front-End Test — Phone Store

Aplicación web de venta de móviles desarrollada con **Angular 17** utilizando **Standalone Components**.

## Requisitos previos

- [Node.js](https://nodejs.org/) v18 o superior
- npm v9 o superior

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
| `npm test` | Ejecuta los tests unitarios con Karma |
| `npm run lint` | Analiza el código en busca de errores de estilo |

## Estructura del proyecto

```
src/app/
├── core/
│   ├── models/        # Interfaces y modelos de datos
│   ├── services/      # Servicios (comunicación REST)
│   └── interceptors/  # Interceptors HTTP
├── features/
│   ├── phones/        # Módulo de móviles (CRUD)
│   │   ├── phone-list/
│   │   ├── phone-detail/
│   │   └── phone-form/
│   └── shared/        # Componentes compartidos
│       ├── header/
│       └── footer/
└── environments/      # Configuración por entorno
```

## Arquitectura

- **Standalone Components** (Angular 17)
- **CRUD** completo para gestión de móviles
- Comunicación con API **REST**
- Routing standalone con `provideRouter()`
- HttpClient con `provideHttpClient()` e interceptores

## API REST

La aplicación se conecta a un backend REST cuya URL se configura en los archivos de entorno:

```
src/environments/environment.ts       (desarrollo)
src/environments/environment.prod.ts  (producción)
```

## Licencia

Proyecto de prueba — Front-End Test.
