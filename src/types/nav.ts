/**
 * Type definitions for navigation and routing
 */

/**
 * Available route keys in the application
 * Extensible: add new routes here as the app grows
 */
export type RouteKey = 'dispatch' | 'hr' | 'fleet';

/**
 * Navigation item configuration
 */
export interface NavItem {
  id: RouteKey;
  label: string;
  href: string;
  ariaLabel?: string;
}

/**
 * Router configuration and state
 */
export interface RouterConfig {
  defaultRoute: RouteKey;
  storageKey: string;
}

/**
 * Custom route change event detail
 */
export interface RouteChangeDetail {
  route: RouteKey;
  previousRoute: RouteKey | null;
  timestamp: number;
}

/**
 * Router instance interface
 */
export interface Router {
  getCurrentRoute: () => RouteKey;
  navigate: (route: RouteKey) => void;
  init: () => void;
  destroy: () => void;
}

/**
 * Storage wrapper interface
 */
export interface StorageAPI {
  get: <T>(key: string) => T | null;
  set: <T>(key: string, value: T) => void;
  remove: (key: string) => void;
  clear: () => void;
}

