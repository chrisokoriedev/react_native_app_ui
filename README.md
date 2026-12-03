# React App UIs — Multi-UI Showcase (Clean Architecture)

A multi-UI React showcase repository built with **TypeScript**, **Tailwind CSS**, **Framer Motion**, and **Clean Architecture**.

## Repository Structure

```text
src/
├── core/                         # Shared primitives across all UIs
│   ├── domain/UiModule.ts        # Contract every UI module implements
│   └── presentation/             # Shared PhoneFrame & motion presets
├── uis/
│   ├── registry.ts               # Central registry of all UIs in this repo
│   └── real-estate/              # UI #01: Real Estate Discovery & Booking
│       ├── domain/               # Pure entities, value objects, repository ports
│       ├── application/          # Use cases & React state adapter hooks
│       ├── infrastructure/       # Repository implementations & mock data
│       └── presentation/         # Animated screens, components & modals
└── app/
    └── ShowcaseShell.tsx         # Multi-UI switcher & preview shell
```

## Adding a New UI Module

1. Create a new folder under `src/uis/<ui-name>/` with `domain/`, `application/`, `infrastructure/`, and `presentation/`.
2. Export a `UiModuleManifest` from `src/uis/<ui-name>/index.ts`.
3. Register it in `src/uis/registry.ts`.

## Scripts

- `npm run dev` — Start Vite dev server
- `npm run build` — Typecheck and build production bundle
- `npm test` — Run Clean Architecture unit tests
