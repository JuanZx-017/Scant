# Scant

![React](https://img.shields.io/badge/React-19-61DAFB?logo=react&logoColor=white)
![Vite](https://img.shields.io/badge/Vite-8-646CFF?logo=vite&logoColor=white)
![React Router](https://img.shields.io/badge/React_Router-8-CA4245?logo=reactrouter&logoColor=white)
![Estado](https://img.shields.io/badge/estado-en%20desarrollo-yellow)

Aplicación web para la consulta de un concesionario de vehículos. Permite explorar el catálogo de vehículos y accesorios, aplicar filtros y consultar el detalle de cada producto.

> Proyecto en desarrollo. Los datos incluidos son ficticios y se utilizan con fines demostrativos.

## Tabla de contenido

- [Descripción](#descripción)
- [Características](#características)
- [Stack tecnológico](#stack-tecnológico)
- [Requisitos](#requisitos)
- [Instalación](#instalación)
- [Scripts disponibles](#scripts-disponibles)
- [Estructura del proyecto](#estructura-del-proyecto)
- [Rutas](#rutas)
- [Datos](#datos)
- [Convenciones del proyecto](#convenciones-del-proyecto)
- [Contribución](#contribución)
- [Estado del proyecto](#estado-del-proyecto)
- [Repositorio](#repositorio)

## Descripción

Scant es una interfaz web desarrollada con React y Vite que simula el catálogo de un concesionario. La aplicación consume datos locales en formato JSON y los transforma para presentar vehículos, accesorios, características y relaciones de compatibilidad.

El objetivo del proyecto es servir como base para un sistema de catálogo y cotización de vehículos, manteniendo una arquitectura de componentes reutilizables y estilos organizados con la metodología BEM.

## Características

### Catálogo de vehículos

- Filtros combinables por marca, modelo, tipo de vehículo y tipo de combustión.
- Filtrado en cascada: los modelos disponibles se actualizan según la marca y el tipo de vehículo.
- Contador de resultados y estado vacío.
- Tarjetas con imagen, marca, modelo, placa, color, combustión y precio.
- Modal de detalle con información completa, características y accesorios incluidos.

### Catálogo de accesorios

- Filtro por categoría.
- Búsqueda por nombre.
- Ordenamiento por precio y nombre.
- Tarjetas con imagen, categoría, nombre, precio y stock.
- Modal de detalle con código, disponibilidad y vehículos compatibles.

### Interfaz y experiencia

- Diseño responsive para escritorio y dispositivos móviles.
- Modales accesibles: cierre con botón, tecla `Escape` o clic fuera.
- Bloqueo del scroll del documento mientras un modal está abierto.
- Restauración del foco al elemento que abrió el modal.
- Componentes de layout reutilizables: `Main`, `Section`, `Hero` y `SectionDivisor`.
- Estilos organizados con BEM en `src/App.css`.

## Stack tecnológico

| Tecnología | Uso |
| --- | --- |
| [React 19](https://react.dev/) | Construcción de la interfaz mediante componentes |
| [Vite 8](https://vite.dev/) | Entorno de desarrollo y empaquetado |
| [React Router 8](https://reactrouter.com/) | Enrutamiento del lado del cliente |
| [Lucide React](https://lucide.dev/) | Iconografía |
| [Oxlint](https://oxc.rs/docs/guide/usage/linter.html) | Análisis estático del código |
| CSS | Estilos globales y componentes con metodología BEM |

## Requisitos

- Node.js `20.19+` o superior.
- npm `10+` o superior.
- Git para clonar el repositorio.

El proyecto no requiere variables de entorno ni servicios externos para funcionar.

## Instalación

### 1. Clonar el repositorio

```sh
git clone https://github.com/brandon-alexis/Scant.git
```

También puedes usar SSH:

```sh
git clone git@github.com:brandon-alexis/Scant.git
```

### 2. Entrar al directorio

```sh
cd Scant
```

### 3. Instalar dependencias

```sh
npm install
```

### 4. Iniciar el entorno de desarrollo

```sh
npm run dev
```

La aplicación estará disponible por defecto en `http://localhost:5173`.

## Scripts disponibles

| Comando | Descripción |
| --- | --- |
| `npm run dev` | Inicia el servidor de desarrollo con recarga en caliente |
| `npm run build` | Genera la versión de producción en `dist/` |
| `npm run preview` | Previsualiza localmente la versión de producción |
| `npm run lint` | Ejecuta Oxlint sobre el código fuente |

Antes de enviar cambios se recomienda ejecutar:

```sh
npm run lint
npm run build
```

## Estructura del proyecto

```text
Scant/
├── public/
│   └── images/                  # Imágenes estáticas del sitio
├── src/
│   ├── assets/                  # Recursos internos
│   ├── components/              # Componentes reutilizables
│   │   ├── AccessoryCard.jsx
│   │   ├── AccessoryDetailModal.jsx
│   │   ├── AccessoryFilters.jsx
│   │   ├── BrandList.jsx
│   │   ├── ButtonLink.jsx
│   │   ├── VehicleCard.jsx
│   │   ├── VehicleDetailModal.jsx
│   │   └── VehicleFilters.jsx
│   ├── data/                    # Datos y transformaciones
│   │   ├── accesorios.js
│   │   ├── datos.json
│   │   └── vehiculos.js
│   ├── layouts/                 # Estructuras de página reutilizables
│   │   ├── Hero.jsx
│   │   ├── Main.jsx
│   │   ├── Section.jsx
│   │   ├── SectionConfiguracionVehiculo.jsx
│   │   └── SectionDivisor.jsx
│   ├── pages/                   # Vistas principales
│   │   ├── AccesoriosPage.jsx
│   │   ├── LandingPage.jsx
│   │   └── VehiculosPage.jsx
│   ├── App.css                  # Estilos globales y BEM
│   ├── index.css                # Variables y estilos base
│   ├── main.jsx                 # Punto de entrada
│   └── router.jsx               # Configuración de rutas
├── index.html
├── package.json
└── vite.config.js
```

## Rutas

| Ruta | Página | Descripción |
| --- | --- | --- |
| `/` | `LandingPage` | Página principal con presentación, marcas y accesos al catálogo |
| `/vehiculos` | `VehiculosPage` | Catálogo de vehículos con filtros y detalle |
| `/accesorios` | `AccesoriosPage` | Catálogo de accesorios con filtros y detalle |

## Datos

La información se encuentra en `src/data/datos.json` e incluye entidades como:

- Roles y usuarios.
- Marcas, tipos de vehículo y modelos.
- Vehículos.
- Características y accesorios.
- Relaciones entre vehículos, características y accesorios.
- Cotizaciones.

Los archivos `src/data/vehiculos.js` y `src/data/accesorios.js` normalizan estos datos y resuelven sus relaciones para que las páginas y componentes trabajen con estructuras más simples.

> Todos los datos son ficticios y no representan personas, vehículos ni inventario reales.

## Convenciones del proyecto

- Componentes funcionales de React con exports nombrados.
- Indentación de 4 espacios, comillas dobles y punto y coma.
- Nombres de archivos y componentes descriptivos; los textos de interfaz se mantienen en español.
- Estilos CSS siguiendo la metodología BEM:
  - Bloque: `.vehicle-card`
  - Elemento: `.vehicle-card__title`
  - Modificador: `.vehicle-card__stock--out`
- Separación por capas: `pages`, `layouts`, `components` y `data`.
- Validación obligatoria con `npm run lint` y `npm run build` antes de integrar cambios.

## Contribución

1. Crea un fork del repositorio.
2. Crea una rama descriptiva:

   ```sh
   git checkout -b feature/nombre-de-la-mejora
   ```

3. Realiza los cambios y verifica que el proyecto compile:

   ```sh
   npm run lint
   npm run build
   ```

4. Realiza el commit:

   ```sh
   git commit -m "feat: describe el cambio realizado"
   ```

5. Sube la rama y abre un Pull Request:

   ```sh
   git push origin feature/nombre-de-la-mejora
   ```

## Estado del proyecto

El proyecto se encuentra en desarrollo. Algunas mejoras previstas son:

- Integración con un backend para persistir catálogo y cotizaciones.
- Autenticación y gestión de roles de usuario.
- Pruebas automatizadas de componentes y flujos.
- Flujo completo de cotización de vehículos y accesorios.
- Despliegue continuo.

## Repositorio

- GitHub: [brandon-alexis/Scant](https://github.com/brandon-alexis/Scant)
