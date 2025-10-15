# Fahrly

A modern, accessible navigation system for the Fahrly platform built with vanilla TypeScript and Vite.

## Features

- **Production-ready navigation** with BEM CSS methodology
- **Hash-based routing** for Dispatch, HR, and Fleet sections
- **Responsive design** with mobile menu support
- **Fully accessible** with ARIA labels, keyboard navigation, and focus management
- **LocalStorage persistence** to restore last visited section
- **Strict TypeScript** with comprehensive type safety
- **Zero external libraries** - pure vanilla JS/TS

## Getting Started

### Prerequisites

- Node.js 18.0.0 or higher
- npm or pnpm

### Installation

```bash
npm install
```

### Development

Start the development server:

```bash
npm run dev
```

Visit [http://localhost:3000](http://localhost:3000)

### Build

Build for production:

```bash
npm run build
```

Preview production build:

```bash
npm run preview
```

### Type Checking

Run TypeScript type checking:

```bash
npm run type-check
```

## Project Structure

```
fahrly/
├── index.html              # Entry HTML
├── tsconfig.json           # TypeScript configuration
├── vite.config.ts          # Vite configuration
├── src/
│   ├── main.ts            # Application entry point
│   ├── types/
│   │   └── nav.ts         # Type definitions
│   ├── utils/
│   │   ├── dom.ts         # DOM utilities
│   │   ├── storage.ts     # LocalStorage wrapper
│   │   └── router.ts      # Hash router
│   ├── components/
│   │   └── nav/
│   │       ├── nav.html   # Navigation markup
│   │       └── nav.ts     # Navigation component
│   └── styles/
│       ├── base/
│       │   ├── reset.css      # CSS reset
│       │   ├── variables.css  # Design tokens
│       │   ├── typography.css # Typography styles
│       │   ├── layout.css     # Layout utilities
│       │   └── utilities.css  # Utility classes
│       ├── components/
│       │   └── nav.css        # Navigation styles (BEM)
│       └── main.css           # Main stylesheet
```

## How It Works

### Router + Nav Interaction

1. **Router Initialization** (`src/utils/router.ts`):
   - On app start, the router checks for an existing hash in the URL
   - If no hash exists, it checks localStorage for the last visited route
   - Falls back to `#/dispatch` as the default
   - Sets up a `hashchange` listener to detect navigation
   - Emits a custom `routechange` event whenever the route changes

2. **Navigation Component** (`src/components/nav/nav.ts`):
   - Listens for `routechange` events
   - Updates active link styling based on current route
   - Handles mobile menu toggling with proper ARIA attributes
   - Manages keyboard accessibility (Escape to close, focus management)
   - Applies sticky behavior with blur effect on scroll

3. **Persistence**:
   - Every route change is saved to localStorage via `src/utils/storage.ts`
   - On reload, the router restores the last route seamlessly

### Adding Sub-App Views

To integrate Dispatch, HR, or Fleet views, add a route listener in `src/main.ts`:

```typescript
window.addEventListener('routechange', (e) => {
  const { route } = e.detail;
  const mainContent = document.querySelector('#main-content');
  
  switch (route) {
    case 'dispatch':
      // Mount Dispatch app
      mainContent.innerHTML = '<div id="dispatch-app"></div>';
      initDispatchApp();
      break;
    case 'hr':
      // Mount HR app
      mainContent.innerHTML = '<div id="hr-app"></div>';
      initHRApp();
      break;
    case 'fleet':
      // Mount Fleet app
      mainContent.innerHTML = '<div id="fleet-app"></div>';
      initFleetApp();
      break;
  }
});
```

### Extension Points

The codebase is designed for future expansion:

- **User menu**: Add `.nav__actions` and `.nav__user` to `nav.html`
- **Notifications**: Add notification bell icon in navigation
- **Search**: Add search input in navigation container
- **Dark mode**: Uncomment dark mode CSS in `variables.css` and add toggle
- **More routes**: Add new route keys to `RouteKey` type in `src/types/nav.ts`

## Accessibility

- Semantic HTML with proper ARIA attributes
- Keyboard navigation support (Tab, Enter, Space, Escape)
- Focus management for mobile menu
- High contrast mode support
- Reduced motion support for users who prefer it
- WCAG 2.1 AA compliant color contrast

## Browser Support

- Modern browsers (Chrome, Firefox, Safari, Edge)
- ES2020+ features
- CSS Grid and Flexbox
- CSS Custom Properties

## License

Proprietary - Fahrly Inc.

