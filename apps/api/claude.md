# INSTRUCCIONES PARA EL ASISTENTE

# Reglas para Generación de Componentes Angular — LM Guías de Estilo

## Tecnologías y Herramientas

- **Angular 21** (standalone components, signals, zoneless)
- **Design Tokens** en `src/app/design-system/tokens/` (colores, espaciado, tipografía)
- **SCSS** con BEM Methodology
- **Storybook 10** para desarrollo y validación de componentes
- **NgRx SignalStore** para gestión de estado en features

## Figma

- Presta especial atención en que las páginas y componentes que generes sean extremadamente fieles visualmente al diseño planteado en Figma.

---

## Arquitectura del Proyecto

```
src/app/
├── design-system/
│   ├── components/     → Componentes reutilizables del design system (button, badge, icon, etc.)
│   │   └── {name}/
│   │       ├── {name}.component.ts
│   │       ├── {name}.component.html
│   │       ├── {name}.component.scss
│   │       └── {name}.stories.ts     ← siempre co-localizado
│   ├── tokens/
│   │   ├── _colors.scss
│   │   ├── _spacing.scss
│   │   ├── _typography.scss
│   │   └── _index.scss               ← barrel de tokens (@forward)
│   └── index.ts                      ← barrel de componentes (export)
├── shared/
│   └── components/     → Componentes con lógica de negocio usados por más de un feature
│       └── {name}/
│           ├── {name}.component.ts
│           ├── {name}.component.html
│           └── {name}.component.scss
└── features/
    └── {feature}/
        ├── components/ → Componentes exclusivos de este feature (NO importar desde otros features)
        ├── pages/
        │   └── {page}/
        │       ├── {page}.component.ts
        │       ├── {page}.component.html
        │       └── {page}.component.scss
        ├── store/
        │   └── {feature}.store.ts
        └── index.ts
```

---

## Reglas de Nomenclatura CSS (BEM)

- **Block**: `.component-name`
- **Element**: `.component-name__element`
- **Modifier**: `.component-name--modifier` o `.component-name__element--modifier`

Ejemplo:

```scss
.guide-card {
  &__header {
  }
  &__title {
  }
  &__badge {
  }
  &__badge--active {
  }
}
```

---

## Reglas de Estilos

### 1. Importar Design Tokens

**IMPORTANTE**: Usa `@use` con rutas relativas al barrel `_index.scss`.

- Para componentes en `src/app/design-system/components/{name}/`:
  ```scss
  @use '../../tokens' as *;
  ```
- Para componentes en `src/app/features/{feature}/pages/{page}/`:
  ```scss
  @use '../../../../design-system/tokens' as *;
  ```

**Nunca uses:**

- ❌ `@import` (deprecated)
- ❌ Rutas absolutas (`/src/...`)
- ❌ Alias (`@src`, `@design-system`) en SCSS

### 2. Tokens disponibles

#### Colores (`_colors.scss`)

```scss
// Marca primaria (verde Leroy Merlin)
$primary-01-50 ... $primary-01-900
$primary-01-400: #78be20   // verde principal
$primary-01-600: #188803   // verde oscuro (default buttons)
$primary-01-800: #035010   // verde muy oscuro (hover)

// Secundario (azul-gris corporativo)
$primary-02-600: #494f60
$primary-02-700: #343b4c   // fondo PDF oscuro

// Secundario azul
$secondary-01-500: #0b96cc
$secondary-01-600: #007bb4

// Neutros
$neutrals-00: #ffffff
$neutrals-50 ... $neutrals-999
$neutrals-100: #e5e5e5
$neutrals-600: #666666

// Semánticos: $danger-*, $success-*, $warning-*, $information-*
$shadow: 0 2px 8px 0 rgba(0 0 0 / 0.16);
$shadow-hover: 0 8px 16px 0 rgba(0 0 0 / 0.16);
```

#### Espaciado (`_spacing.scss`)

```scss
$space-xxs: 0.125rem
$space-xs:  0.25rem
$space-s:   0.5rem
$space-unit: 1rem
$space-m:   1.5rem
$space-l:   2rem
$space-xl:  2.5rem
$space-xxl: 3rem
$space-3xl: 3.5rem
$space-4xl: 4rem

// Grid
$layout-desktop-columns: 12;  $layout-desktop-gutter: 1.5rem;
```

#### Tipografía (`_typography.scss`)

Usa **mixins** para aplicar estilos tipográficos completos:

```scss
// Displays (tamaños grandes)
@include type-primary-bold-display-xl;
@include type-primary-semibold-display-m;
@include type-primary-regular-display-s;

// Headlines
@include type-primary-bold-headline-xl;
@include type-primary-semibold-headline-m;
@include type-primary-regular-headline-s;

// Body (usa font-family secondary = 'Leroy Merlin Sans')
@include type-secondary-bold-body-xl;
@include type-secondary-semibold-body-m; // ← más usado en UI
@include type-secondary-regular-body-m;
@include type-secondary-regular-body-s;
@include type-secondary-regular-body-xs;
```

Tamaños de font como variables si necesitas solo el tamaño:

```scss
$size-bodym: 1rem       // body medium
$size-bodys: 0.875rem   // body small
$size-bodyxs: 0.75rem   // body extra small
$size-headlines: 1.5rem
$size-headlinem: 1.75rem
$size-headlinel: 2rem
```

### 3. Usar Tokens en lugar de valores hardcodeados

❌ **Incorrecto:**

```scss
font-size: 16px;
color: #188803;
padding: 16px;
gap: 8px;
```

✅ **Correcto:**

```scss
@include type-secondary-regular-body-m;
color: $primary-01-600;
padding: $space-unit;
gap: $space-s;
```

---

## Reglas de HTML

### 1. Estructura Semántica

- Elementos semánticos: `<section>`, `<article>`, `<header>`, `<nav>`, `<main>`
- Clases BEM en todos los elementos
- Jerarquía de encabezados (h1, h2, h3...)

### 2. Accesibilidad

- `alt` en imágenes
- `aria-label` cuando sea necesario
- Contraste adecuado usando tokens de color

### 3. Imágenes mock

- Usa URLs de Unsplash para mocks visuales

### 4. Selects e Inputs

- **SIEMPRE** usar elementos HTML nativos funcionales con opciones reales
- Estructura:
  ```html
  <select (change)="onSelectChange($event)">
    <option value="">Selecciona familia</option>
    <option value="lamparas">Lámparas de techo</option>
    <option value="grifos">Grifos</option>
  </select>
  ```

---

## Reglas de TypeScript

### 1. Estructura del Componente

```typescript
import { ChangeDetectionStrategy, Component, computed, input, output, signal } from '@angular/core';

@Component({
  selector: 'lm-component-name',   // ← SIEMPRE prefijo "lm-"
  standalone: true,
  imports: [],
  changeDetection: ChangeDetectionStrategy.OnPush,  // ← SIEMPRE OnPush
  templateUrl: './component-name.component.html',
  styleUrl: './component-name.component.scss',
})
export class ComponentNameComponent {
  // Signal APIs de Angular 21
  title = input.required<string>();
  variant = input<'primary' | 'secondary'>('primary');
  count = signal(0);
  clicked = output<void>();
  computedClass = computed(() => `lm-component--${this.variant()}`);
}
```

### 2. Signal APIs (Angular 21) — OBLIGATORIO

- **Inputs**: `input()` / `input.required<T>()` — nunca `@Input()`
- **Outputs**: `output<T>()` — nunca `@Output()` ni `EventEmitter`
- **Estado**: `signal()` para estado reactivo interno
- **Derivados**: `computed()` para valores calculados
- **Side effects**: `effect()` para lógica reactiva
- **Queries**: `viewChild()`, `contentChild()` — nunca `@ViewChild`
- **Two-way binding**: `model()` para estado bidireccional

### 3. Selector prefix

- Todos los componentes usan el prefijo `lm-`: `lm-button`, `lm-icon`, `lm-badge`, etc.

### 4. Importar componentes del design system

Usar el alias `@design-system/*` que apunta a `src/app/design-system/`. **Nunca** usar rutas relativas con `../`:

```typescript
// ✅ Correcto — alias de path
import { ButtonComponent } from '@design-system/components/button/button.component';
import { IconComponent } from '@design-system/components/icon/icon.component';
import { AppHeaderComponent } from '@design-system/components/app-header/app-header.component';

// ❌ Incorrecto — rutas relativas largas
import { ButtonComponent } from '../../../../design-system/components/button/button.component';
```

> El alias `@design-system` (sin `/*`) apunta al barrel `index.ts` y **no debe usarse** en el array `imports` de componentes standalone, ya que el compilador de Angular no puede resolver re-exports de forma estática.

---

## Componentes existentes — búsqueda obligatoria antes de crear

**IMPORTANTE**: Antes de crear cualquier componente, busca en **todo** `src/app/` — no solo en `design-system/components/`. Un componente puede existir ya en `shared/components/` o en `features/{feature}/components/`.

Directorios a revisar en orden:

1. `src/app/design-system/components/` — componentes de UI sin lógica de negocio
2. `src/app/shared/components/` — componentes con lógica de negocio compartida entre features
3. `src/app/features/*/components/` — componentes privados de cada feature

Para cada componente encontrado, lee su `.component.ts` para extraer:

- El selector (`selector: 'lm-...'`)
- Los inputs/outputs disponibles

Esto garantiza que nunca crees un componente duplicado y siempre uses las props reales.

### Dónde colocar un nuevo componente

| Situación                                                          | Ubicación                           |
| ------------------------------------------------------------------ | ----------------------------------- |
| UI pura, sin lógica de negocio, reutilizable en cualquier contexto | `design-system/components/` + story |
| Lógica de negocio, usado por **un solo** feature                   | `features/{feature}/components/`    |
| Lógica de negocio, usado por **más de un** feature                 | `shared/components/`                |

**Nunca** importes desde `features/otro-feature/components/` — si un componente se necesita en otro feature, muévelo primero a `shared/components/`.

---

## Storybook — SOLO para el design system

**Storybook es exclusivamente para componentes del design system** (`src/app/design-system/components/`). **Nunca** crear stories para páginas o features.

- ✅ `src/app/design-system/components/{name}/{name}.stories.ts`
- ❌ `src/app/features/{feature}/pages/{page}/{page}.stories.ts`

Todo componente en `src/app/design-system/components/` debe tener un `.stories.ts` co-localizado:

```typescript
import type { Meta, StoryObj } from '@storybook/angular';

import { ComponentNameComponent } from './component-name.component';

const meta: Meta<ComponentNameComponent> = {
  title: 'Components/ComponentName', // genérico
  // title: 'Components/Forms/InputName',  // inputs y selects van bajo Components/Forms/
  component: ComponentNameComponent,
};
export default meta;
type Story = StoryObj<ComponentNameComponent>;

export const Default: Story = {
  args: {
    // inputs del componente
  },
};
```

**Ejecutar Storybook**: `npm run storybook` (puerto 6006)

---

## Mover o eliminar un fichero — pasos obligatorios

Antes de mover o eliminar cualquier fichero (componente, servicio, modelo...):

1. **Buscar todos sus imports** en el proyecto: `grep -r "nombre-del-fichero" src/`
2. **Actualizar todos los imports** en el mismo paso — no dejar ninguno apuntando a la ruta antigua
3. **Verificar compilación** tras el cambio: `npx tsc -p tsconfig.app.json --noEmit`

No dar el paso por completado hasta que `tsc` no reporte errores en ficheros propios del proyecto.

---

## Como y donde crear componentes del Design System

1. Crear en `src/app/design-system/components/{name}/`
2. Archivos: `.component.ts`, `.component.html`, `.component.scss`, `.stories.ts`
3. Exportar desde `src/app/design-system/index.ts`
4. Desarrollar y validar en Storybook antes de integrar en páginas
5. **Verificar** que el componente no existe ya

---

## Como y donde crear páginas (features)

1. Crear en `src/app/features/{feature}/pages/{page}/`
2. Añadir ruta lazy-loaded en `src/app/app.routes.ts`:
   ```typescript
   {
     path: 'guides',
     loadComponent: () =>
       import('./features/guides/pages/guides/guides.component').then((m) => m.GuidesComponent),
   }
   ```
3. **Crear siempre un archivo `{page}.constants.ts`** co-localizado con todos los textos visibles de la página:

   ```typescript
   export const PAGE_TEXTS = {
     title: 'Título de la página',
     cta: 'Acción principal',
   } as const;
   ```

   - **Nunca** escribir strings literales en el HTML ni en el `.component.ts`
   - El componente expone los textos como `protected readonly texts = PAGE_TEXTS`
   - El template los consume con `{{ texts.key }}`

4. Si necesita estado global, crear store en `src/app/features/{feature}/store/{feature}.store.ts`
5. Componer usando componentes del design system (`lm-button`, `lm-icon`, etc.)

---

## Ejemplo de Componente Completo

### TypeScript

```typescript
import { ChangeDetectionStrategy, Component, computed, input, output } from '@angular/core';
import { IconComponent } from '../icon/icon.component';

@Component({
  selector: 'lm-guide-card',
  standalone: true,
  imports: [IconComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './guide-card.component.html',
  styleUrl: './guide-card.component.scss',
})
export class GuideCardComponent {
  title       = input.required<string>();
  status      = input<'borrador' | 'completada'>('borrador');
  modelCount  = input(0);
  selected    = output<void>();

  statusClass = computed(() => `lm-guide-card__status--${this.status()}`);

  onSelect(): void {
    this.selected.emit();
  }
}
```

### HTML

```html
<article class="lm-guide-card">
  <header class="lm-guide-card__header">
    <h3 class="lm-guide-card__title">{{ title() }}</h3>
    <span class="lm-guide-card__status" [ngClass]="statusClass()"> {{ status() }} </span>
  </header>
  <p class="lm-guide-card__meta">{{ modelCount() }} modelos</p>
  <button class="lm-guide-card__action" (click)="onSelect()">
    <lm-icon name="arrow-right" size="s" />
  </button>
</article>
```

### SCSS

```scss
@use '../../tokens' as *;

.lm-guide-card {
  background: $neutrals-00;
  border-radius: $space-s;
  padding: $space-m;
  box-shadow: $shadow;
  cursor: pointer;
  transition: box-shadow 0.2s ease;

  &:hover {
    box-shadow: $shadow-hover;
  }

  &__header {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: $space-s;
    margin-bottom: $space-unit;
  }

  &__title {
    @include type-secondary-semibold-body-m;
    color: $primary-02-700;
    margin: 0;
  }

  &__status {
    @include type-secondary-regular-body-xs;
    padding: $space-xxs $space-xs;
    border-radius: $space-xs;

    &--borrador {
      background: $neutrals-100;
      color: $neutrals-600;
    }

    &--completada {
      background: $primary-01-50;
      color: $primary-01-600;
    }
  }

  &__meta {
    @include type-secondary-regular-body-s;
    color: $neutrals-600;
    margin: 0 0 $space-unit;
  }

  &__action {
    background: none;
    border: none;
    cursor: pointer;
    padding: 0;
    color: $primary-01-600;
  }
}
```

---

## Checklist de Validación

### Antes de Empezar

- [ ] Analizar el diseño completo de Figma
- [ ] Listar TODOS los componentes necesarios
- [ ] Buscar si cada componente ya existe en `design-system/components/`, `shared/components/` o `features/*/components/`
- [ ] Si un componente se necesita en más de un feature → colocarlo en `shared/components/`

### Estructura de Archivos

- [ ] Componentes del design system en `src/app/design-system/components/{name}/`
- [ ] Páginas/features en `src/app/features/{feature}/pages/{page}/`
- [ ] Story `.stories.ts` creada para todo componente del design system (nunca para páginas)

### Código y Estilos

- [ ] Selector con prefijo `lm-`
- [ ] `ChangeDetectionStrategy.OnPush` siempre
- [ ] Nomenclatura BEM en todas las clases CSS
- [ ] Tokens importados con `@use '...' as *` (ruta relativa correcta)
- [ ] Tokens usados en lugar de valores hardcodeados
- [ ] Accesibilidad: `alt`, `aria-label`

### Angular 21

- [ ] Signal APIs: `input()`, `output()`, `signal()`, `computed()`, `effect()`, `model()`
- [ ] `standalone: true`
- [ ] Sin decoradores obsoletos (`@Input`, `@Output`, `@ViewChild`, etc.)

### Fidelidad al Diseño

- [ ] Replicar fielmente el diseño de Figma
- [ ] Usar los tokens del design system tal como están nombrados (`$primary-01-600`, `$space-m`, etc.)

### Finalización

- [ ] Sin errores de compilación
- [ ] Ruta añadida al router si es una página nueva
- [ ] Componente exportado en `design-system/index.ts` si es del design system
