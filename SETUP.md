# Fahrly Setup Guide

## Quick Start

1. **Install dependencies**:
   ```bash
   npm install
   ```

2. **Start development server**:
   ```bash
   npm run dev
   ```

3. **Open your browser**:
   Navigate to http://localhost:3000

## What to Expect

✅ **Navigation bar** at the top with Fahrly branding  
✅ **Three menu items**: Dispatch, HR, Fleet  
✅ **Mobile responsive** - hamburger menu on small screens  
✅ **Hash routing** - clicking links changes the URL to #/dispatch, #/hr, or #/fleet  
✅ **Active state** - current section is highlighted  
✅ **Persistence** - refresh the page and you'll stay on the same section  
✅ **Keyboard accessible** - Tab to navigate, Enter/Space to activate, Escape to close mobile menu  
✅ **Sticky nav** - stays at top when scrolling with blur effect  

## Testing the Features

### 1. Hash Routing
- Click "Dispatch" → URL changes to `#/dispatch`
- Click "HR" → URL changes to `#/hr`
- Click "Fleet" → URL changes to `#/fleet`
- Notice the active link gets styled differently

### 2. LocalStorage Persistence
- Navigate to any section (e.g., HR)
- Refresh the page (Cmd/Ctrl + R)
- The page should restore to #/hr automatically

### 3. Mobile Menu
- Resize browser to < 768px width (or use DevTools mobile view)
- Click the hamburger icon (☰)
- Menu slides down from top
- Press Escape or click a link to close

### 4. Keyboard Navigation
- Press Tab to focus the Fahrly brand link
- Press Tab again to focus first menu item
- Press Enter to navigate
- On mobile, press Tab to reach hamburger, Enter to open, Escape to close

### 5. Sticky Navigation
- Add some content to see scroll behavior (temporarily add `<div style="height: 200vh">Scroll down</div>` to #main-content)
- Scroll down → nav gets a shadow and blur effect

## Next Steps: Adding Sub-Apps

To add content for each route, edit `src/main.ts` and add:

```typescript
// At the bottom of src/main.ts
window.addEventListener('routechange', (e: Event) => {
  const customEvent = e as CustomEvent<{ route: string }>;
  const { route } = customEvent.detail;
  const mainContent = document.querySelector('#main-content');
  
  if (!mainContent) return;

  switch (route) {
    case 'dispatch':
      mainContent.innerHTML = `
        <div class="container">
          <h1>Dispatch</h1>
          <p>Dispatch management content goes here</p>
        </div>
      `;
      break;
    case 'hr':
      mainContent.innerHTML = `
        <div class="container">
          <h1>Human Resources</h1>
          <p>HR management content goes here</p>
        </div>
      `;
      break;
    case 'fleet':
      mainContent.innerHTML = `
        <div class="container">
          <h1>Fleet Management</h1>
          <p>Fleet tracking content goes here</p>
        </div>
      `;
      break;
  }
});
```

## Architecture Overview

### Router (`src/utils/router.ts`)
- Manages hash-based navigation (#/dispatch, #/hr, #/fleet)
- Emits custom `routechange` events
- Persists last route to localStorage
- Restores route on page load

### Navigation Component (`src/components/nav/nav.ts`)
- Listens for `routechange` events
- Updates active link styling
- Handles mobile menu toggle
- Manages ARIA attributes for accessibility
- Implements sticky behavior on scroll

### Storage Utility (`src/utils/storage.ts`)
- Wraps localStorage with type safety
- Namespaces all keys with "fahrly:"
- Handles JSON serialization/deserialization

### DOM Utilities (`src/utils/dom.ts`)
- Type-safe querySelector/querySelectorAll wrappers
- Event listener helpers
- Throttle function for performance
- Focus management utilities

## Styling System

All styles use **BEM methodology**:
- `.nav` - Block
- `.nav__brand`, `.nav__menu` - Elements
- `.nav--sticky`, `.is-active` - Modifiers

**CSS tokens** from `variables.css`:
- Colors: `--brand-600`, `--text`, `--bg`, etc.
- Spacing: `--sp-1` through `--sp-20`
- Typography: `--fs-sm`, `--fw-bold`, etc.
- Transitions: `--transition-fast`, etc.

## Browser DevTools Tips

### Check localStorage
```javascript
// In browser console
localStorage.getItem('fahrly:lastRoute')
```

### Listen to route changes
```javascript
// In browser console
window.addEventListener('routechange', (e) => console.log(e.detail));
```

### Check current route
```javascript
// In browser console
import { router } from './src/utils/router.ts';
router.getCurrentRoute();
```

## Troubleshooting

**Q: Navigation doesn't show up**  
A: Check browser console for errors. Ensure `fetch` of `nav.html` succeeded.

**Q: Hash routing not working**  
A: Make sure you're running the dev server (`npm run dev`), not opening `index.html` directly.

**Q: Mobile menu not closing**  
A: Check browser console for JS errors. Try clicking outside the nav or pressing Escape.

**Q: Styles look broken**  
A: Ensure `main.css` is imported correctly in `index.html` and Vite is processing it.

## Production Build

```bash
npm run build
```

This creates an optimized bundle in the `dist/` folder. Deploy this folder to your hosting service.

To preview the production build locally:
```bash
npm run preview
```

---

**You're all set!** The navigation system is fully functional and ready for you to build the Dispatch, HR, and Fleet applications on top of it.

