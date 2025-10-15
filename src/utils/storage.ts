/**
 * LocalStorage utility with namespace and type safety
 * Namespace prevents collisions with other apps
 */

import type { StorageAPI } from '@/types/nav';

const NAMESPACE = 'fahrly';

/**
 * Create namespaced key
 */
function createKey(key: string): string {
  return `${NAMESPACE}:${key}`;
}

/**
 * Get item from localStorage with type safety
 * Returns null if item doesn't exist or parsing fails
 */
export function get<T>(key: string): T | null {
  try {
    const item = localStorage.getItem(createKey(key));
    if (item === null) return null;
    return JSON.parse(item) as T;
  } catch (error) {
    console.warn(`[Storage] Failed to get item "${key}":`, error);
    return null;
  }
}

/**
 * Set item in localStorage with type safety
 * Serializes value to JSON
 */
export function set<T>(key: string, value: T): void {
  try {
    localStorage.setItem(createKey(key), JSON.stringify(value));
  } catch (error) {
    console.error(`[Storage] Failed to set item "${key}":`, error);
  }
}

/**
 * Remove item from localStorage
 */
export function remove(key: string): void {
  try {
    localStorage.removeItem(createKey(key));
  } catch (error) {
    console.warn(`[Storage] Failed to remove item "${key}":`, error);
  }
}

/**
 * Clear all namespaced items from localStorage
 * Only removes items with the fahrly namespace
 */
export function clear(): void {
  try {
    const keys = Object.keys(localStorage).filter((key) =>
      key.startsWith(`${NAMESPACE}:`)
    );
    keys.forEach((key) => localStorage.removeItem(key));
  } catch (error) {
    console.error('[Storage] Failed to clear storage:', error);
  }
}

/**
 * Export storage API object for dependency injection
 */
export const storage: StorageAPI = {
  get,
  set,
  remove,
  clear,
};

