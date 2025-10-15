/**
 * Hash-based router for single-page navigation
 * Emits custom 'routechange' events that components can listen to
 * Persists last route to localStorage for restoration on reload
 */

import type { RouteKey, RouteChangeDetail, Router, RouterConfig } from '@/types/nav';
import { storage } from './storage';

/**
 * Valid routes in the application
 */
const VALID_ROUTES: readonly RouteKey[] = ['dispatch', 'hr', 'fleet'] as const;

/**
 * Parse hash to extract route key and sub-route
 * #/dispatch -> { route: 'dispatch', subRoute: null }
 * #/hr/employees -> { route: 'hr', subRoute: 'employees' }
 * Empty or invalid -> defaultRoute
 */
export interface ParsedRoute {
  route: RouteKey;
  subRoute: string | null;
  fullPath: string;
}

function parseHash(hash: string, defaultRoute: RouteKey): ParsedRoute {
  const cleaned = hash.replace(/^#\/?/, '').toLowerCase();
  const parts = cleaned.split('/');
  
  const route = parts[0] as RouteKey;
  const subRoute = parts[1] || null;
  
  if (VALID_ROUTES.includes(route)) {
    return {
      route,
      subRoute,
      fullPath: cleaned,
    };
  }
  
  return {
    route: defaultRoute,
    subRoute: null,
    fullPath: defaultRoute,
  };
}

/**
 * Get current full hash path
 */
export function getCurrentPath(): string {
  return window.location.hash.replace(/^#\/?/, '') || '';
}

/**
 * Extended route change detail with sub-route info
 */
export interface ExtendedRouteChangeDetail extends RouteChangeDetail {
  subRoute: string | null;
  fullPath: string;
}

/**
 * Emit custom routechange event
 * Components listen to this to update UI state
 */
function emitRouteChange(
  parsedRoute: ParsedRoute,
  previousRoute: RouteKey | null
): void {
  const detail: ExtendedRouteChangeDetail = {
    route: parsedRoute.route,
    subRoute: parsedRoute.subRoute,
    fullPath: parsedRoute.fullPath,
    previousRoute,
    timestamp: Date.now(),
  };

  const event = new CustomEvent<ExtendedRouteChangeDetail>('routechange', {
    detail,
    bubbles: true,
  });

  window.dispatchEvent(event);
}

/**
 * Create router instance
 * Manages hash navigation, persistence, and route change events
 */
export function createRouter(config: RouterConfig): Router {
  const { defaultRoute, storageKey } = config;
  let currentRoute: RouteKey = defaultRoute;
  let currentParsedRoute: ParsedRoute = { route: defaultRoute, subRoute: null, fullPath: defaultRoute };
  let isInitialized = false;

  /**
   * Handle hash change events
   */
  function handleHashChange(): void {
    const previousRoute = currentRoute;
    const newParsedRoute = parseHash(window.location.hash, defaultRoute);

    // Always emit if the full path changed, even if just the sub-route changed
    if (newParsedRoute.fullPath !== currentParsedRoute.fullPath) {
      currentRoute = newParsedRoute.route;
      currentParsedRoute = newParsedRoute;
      storage.set(storageKey, currentRoute);
      emitRouteChange(newParsedRoute, previousRoute);
    }
  }

  /**
   * Navigate to a specific route programmatically
   */
  function navigate(route: RouteKey): void {
    if (!VALID_ROUTES.includes(route)) {
      console.warn(`[Router] Invalid route: ${route}, defaulting to ${defaultRoute}`);
      route = defaultRoute;
    }

    window.location.hash = `#/${route}`;
  }

  /**
   * Get current active route
   */
  function getCurrentRoute(): RouteKey {
    return currentRoute;
  }

  /**
   * Initialize router
   * - Restore last route from localStorage or use default
   * - Set up hash change listener
   * - Trigger initial route change event
   */
  function init(): void {
    if (isInitialized) {
      console.warn('[Router] Already initialized');
      return;
    }

    // Try to restore last route from storage
    const savedRoute = storage.get<RouteKey>(storageKey);
    const initialHash = window.location.hash;

    if (initialHash) {
      // Hash present in URL takes precedence
      currentParsedRoute = parseHash(initialHash, defaultRoute);
      currentRoute = currentParsedRoute.route;
    } else if (savedRoute && VALID_ROUTES.includes(savedRoute)) {
      // Restore from storage
      currentRoute = savedRoute;
      currentParsedRoute = { route: savedRoute, subRoute: null, fullPath: savedRoute };
      window.location.hash = `#/${currentRoute}`;
    } else {
      // Use default
      currentRoute = defaultRoute;
      currentParsedRoute = { route: defaultRoute, subRoute: null, fullPath: defaultRoute };
      window.location.hash = `#/${defaultRoute}`;
    }

    // Save initial route
    storage.set(storageKey, currentRoute);

    // Listen for hash changes
    window.addEventListener('hashchange', handleHashChange);

    // Emit initial route
    emitRouteChange(currentParsedRoute, null);

    isInitialized = true;
  }

  /**
   * Clean up event listeners
   * Call this if you need to destroy the router (e.g., in tests)
   */
  function destroy(): void {
    if (!isInitialized) return;
    
    window.removeEventListener('hashchange', handleHashChange);
    isInitialized = false;
  }

  return {
    init,
    navigate,
    getCurrentRoute,
    destroy,
  };
}

/**
 * Default router instance
 * Export for use in main.ts
 */
export const router = createRouter({
  defaultRoute: 'dispatch',
  storageKey: 'lastRoute',
});

