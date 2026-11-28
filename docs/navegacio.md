# Navegación y arquitectura

## Mapa de carpetas

```text
src/app/
├── adaptadores/     Conversión de los datos de la API al modelo interno
├── components/      Componentes de interfaz del catálogo
├── features/
│   └── gestion/     Sección de gestión, con sus rutas y páginas
├── guards/          Protección de rutas
├── models/          Modelos de datos
├── pages/           Páginas asociadas a las rutas principales
├── services/        Datos, sesión e historial de búsquedas
├── validadores/     Validadores del formulario
├── app.config.ts    Configuración de la aplicación y del Router
└── app.routes.ts    Rutas principales
```

## Decisiones de arquitectura

- **Páginas y componentes separados:** `pages/` contiene las vistas de las rutas y `components/` las piezas de interfaz que utilizan.
- **Sección de gestión propia:** `features/gestion/` agrupa sus rutas y páginas. Se carga con `loadChildren`.
- **Carga diferida:** las páginas principales se cargan con `loadComponent`.
- **Precarga:** se utiliza `PreloadAllModules`. Como la aplicación es pequeña, las partes diferidas se descargan en segundo plano después de la navegación inicial. A cambio, también se descarga código de secciones que quizá no se visiten.
- **Estado en la URL:** la búsqueda y el filtro usan `texto` y `clase`; las pestañas del detalle usan `tab`.
- **Ruta protegida:** `authGuard` se aplica en la ruta padre `gestion`, por lo que también protege sus rutas hijas. La autenticación es simulada.