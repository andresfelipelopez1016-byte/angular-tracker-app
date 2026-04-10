# Angular Tracker App 📍

Proyecto Angular 17 que demuestra ciclo de vida de componentes, directivas personalizadas, NgRx (Redux), mapas con Mapbox, testing con Jasmine y Cypress, e integración con CircleCI.

## ✅ Requisitos cubiertos

| # | Requisito | Archivo(s) |
|---|-----------|------------|
| 1 | `ngx-mapbox-gl` y `@types/mapbox-gl@0.49.0` instalados | `package.json` |
| 2 | Marker en mapa con click → popover animado | `map.component.ts/html/scss` |
| 3 | Animación en componente cuando propiedad cambia | `counter.component.ts` (`@countChange`, `@pulse`) |
| 4 | Directiva personalizada de tracking de clicks | `click-tracker.directive.ts` |
| 5 | Directiva recibe `ElementRef` por DI y suscribe a eventos DOM | `click-tracker.directive.ts` |
| 6 | Directiva usada en templates con `data-track-tag` | `home.component.html`, `dashboard.component.html`, `navbar.component.html` |
| 7 | Redux actualiza contadores visibles reactivamente | `tracking.reducer.ts`, `counter.component.ts` |
| 8 | Spec Jasmine con tests unitarios de todos los reducers | `tracking.reducer.spec.ts` (8 tests) |
| 9 | Cypress instalado con 3+ tests E2E propios | `cypress/e2e/` (11 tests en 3 archivos) |
| 10 | Integración con CircleCI | `.circleci/config.yml` |

## 🚀 Comandos

```bash
# Instalar dependencias
npm install --legacy-peer-deps

# Verificar Mapbox (Requisito 1)
npm ls ngx-mapbox-gl

# Iniciar la aplicación
npm start

# Tests unitarios Jasmine (Requisito 8)
npm test

# Tests E2E Cypress (Requisito 9)
npm run cypress:open   # Modo interactivo
npm run cypress:run    # Modo headless (CI)
```

## 🗂️ Estructura del proyecto

```
src/app/
├── store/
│   ├── app.state.ts            # Interface global del estado
│   ├── tracking.actions.ts     # Acciones NgRx
│   ├── tracking.reducer.ts     # Reducer puro
│   ├── tracking.reducer.spec.ts # Tests Jasmine (8 casos)
│   └── tracking.selectors.ts  # Selectores NgRx
├── directives/
│   └── click-tracker.directive.ts  # Directiva personalizada
├── components/
│   ├── navbar/                 # Barra de navegación
│   ├── map/                    # Mapa Mapbox con markers y popovers
│   └── counter/                # Contador reactivo con animaciones
└── pages/
    ├── home/                   # Página principal
    └── dashboard/              # Dashboard de estadísticas

cypress/
├── e2e/
│   ├── home.cy.ts              # 5 tests (tracking, reset)
│   ├── navigation.cy.ts        # 3 tests (routing, persistencia)
│   └── dashboard.cy.ts         # 3 tests (visualización)
└── support/
    ├── commands.ts             # Comando personalizado clickAndTrack
    └── e2e.ts                  # Configuración global

.circleci/
└── config.yml                  # Pipeline CI: build → unit-tests → e2e-tests
```

## 🔑 Token de Mapbox

Para habilitar el mapa real, reemplaza el token en:
- `src/app/app.module.ts`
- `src/app/components/map/map.component.ts`

Con tu token de [mapbox.com](https://mapbox.com).
