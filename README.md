# Portfolio

Professional portfolio foundation for a Software Developer with an Artificial Intelligence background.

## Development

```bash
npm install
npm run dev
```

## Validation

```bash
npm run lint
npm run build
npm run preview
```

## Structure

- `src/app` — application composition and top-level setup.
- `src/components` — shared reusable components.
- `src/layout` — page-level layout components.
- `src/ui` — low-level interface primitives.
- `src/features/home` — home-page feature modules.
- `src/features/projects` — project feature modules.
- `src/data` — typed content and data.
- `src/graphics/components` — reusable graphic components.
- `src/graphics/scenes` — composed graphic scenes.
- `src/utils` — focused utility functions.
- `src/lib/animations` — animation helpers and motion primitives.
- `src/styles` — global styles, reset, and design tokens.
- `src/types` — shared TypeScript types.
- `public/assets` — static assets grouped by type.
- `tests` — automated tests.

The initial foundation intentionally does not include website sections, animation, or graphics.

## Reusable UI examples

Components live in `src/ui` and use the design tokens from `src/styles`.

```tsx
import { Button } from './src/ui/Button'
import { Container } from './src/ui/Container'
import { SectionHeading } from './src/ui/SectionHeading'
import { TechnologyTag } from './src/ui/TechnologyTag'

<Container>
  <SectionHeading
    eyebrow="Selected work"
    title="Projects"
    description="A concise introduction to a future section."
  />

  <Button variant="primary" type="button">
    View project
  </Button>
  <Button variant="secondary" type="button">
    Explore details
  </Button>
  <Button variant="text" type="button">
    Read more
  </Button>

  <TechnologyTag>React</TechnologyTag>
  <TechnologyTag>TypeScript</TechnologyTag>
</Container>
```

- `Container` constrains and centers page-level content.
- `Button` is a native button with primary, secondary, and text variants.
- `SectionHeading` creates a semantic heading with optional eyebrow and description.
- `TechnologyTag` displays short technology names in project and capability lists.
