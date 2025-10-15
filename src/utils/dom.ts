/**
 * DOM utility helpers
 * Thin wrappers around native DOM APIs with TypeScript safety
 */

/**
 * Type-safe querySelector
 */
export function qs<T extends Element = Element>(
  selector: string,
  parent: Document | Element = document
): T | null {
  return parent.querySelector<T>(selector);
}

/**
 * Type-safe querySelectorAll
 */
export function qsa<T extends Element = Element>(
  selector: string,
  parent: Document | Element = document
): T[] {
  return Array.from(parent.querySelectorAll<T>(selector));
}

/**
 * Add event listener with type safety
 */
export function on<K extends keyof HTMLElementEventMap>(
  element: Element | Window | Document,
  event: K,
  handler: (event: HTMLElementEventMap[K]) => void,
  options?: AddEventListenerOptions
): void {
  element.addEventListener(event, handler as EventListener, options);
}

/**
 * Remove event listener with type safety
 */
export function off<K extends keyof HTMLElementEventMap>(
  element: Element | Window | Document,
  event: K,
  handler: (event: HTMLElementEventMap[K]) => void,
  options?: EventListenerOptions
): void {
  element.removeEventListener(event, handler as EventListener, options);
}

/**
 * Toggle class on element
 */
export function toggleClass(
  element: Element,
  className: string,
  force?: boolean
): boolean {
  return element.classList.toggle(className, force);
}

/**
 * Add class to element
 */
export function addClass(element: Element, ...classNames: string[]): void {
  element.classList.add(...classNames);
}

/**
 * Remove class from element
 */
export function removeClass(element: Element, ...classNames: string[]): void {
  element.classList.remove(...classNames);
}

/**
 * Check if element has class
 */
export function hasClass(element: Element, className: string): boolean {
  return element.classList.contains(className);
}

/**
 * Set multiple attributes on an element
 */
export function setAttrs(
  element: Element,
  attrs: Record<string, string | boolean>
): void {
  Object.entries(attrs).forEach(([key, value]) => {
    if (typeof value === 'boolean') {
      element.setAttribute(key, value.toString());
    } else {
      element.setAttribute(key, value);
    }
  });
}

/**
 * Create element with optional class names and attributes
 */
export function createElement<K extends keyof HTMLElementTagNameMap>(
  tag: K,
  classNames?: string[],
  attrs?: Record<string, string>
): HTMLElementTagNameMap[K] {
  const element = document.createElement(tag);
  if (classNames) {
    addClass(element, ...classNames);
  }
  if (attrs) {
    setAttrs(element, attrs);
  }
  return element;
}

/**
 * Throttle function execution
 * Useful for scroll/resize event handlers
 */
export function throttle<T extends (...args: unknown[]) => void>(
  func: T,
  delay: number
): (...args: Parameters<T>) => void {
  let lastCall = 0;
  let timeout: ReturnType<typeof setTimeout> | null = null;

  return (...args: Parameters<T>) => {
    const now = Date.now();

    if (now - lastCall >= delay) {
      lastCall = now;
      func(...args);
    } else {
      if (timeout) {
        clearTimeout(timeout);
      }
      timeout = setTimeout(() => {
        lastCall = Date.now();
        func(...args);
      }, delay - (now - lastCall));
    }
  };
}

/**
 * Get all focusable elements within a container
 * Useful for focus trapping in modals/menus
 */
export function getFocusableElements(container: Element): HTMLElement[] {
  const selector = [
    'a[href]',
    'button:not([disabled])',
    'input:not([disabled])',
    'select:not([disabled])',
    'textarea:not([disabled])',
    '[tabindex]:not([tabindex="-1"])',
  ].join(',');

  return qsa<HTMLElement>(selector, container).filter(
    (el) => !el.hasAttribute('disabled') && el.offsetParent !== null
  );
}

/**
 * Trap focus within a container (for modals/mobile menus)
 * Returns cleanup function
 */
export function trapFocus(container: Element): () => void {
  const focusableElements = getFocusableElements(container);
  const firstElement = focusableElements[0];
  const lastElement = focusableElements[focusableElements.length - 1];

  if (!firstElement || !lastElement) {
    return () => {};
  }

  const handleKeyDown = (e: KeyboardEvent): void => {
    if (e.key !== 'Tab') return;

    if (e.shiftKey) {
      if (document.activeElement === firstElement) {
        e.preventDefault();
        lastElement?.focus();
      }
    } else {
      if (document.activeElement === lastElement) {
        e.preventDefault();
        firstElement?.focus();
      }
    }
  };

  on(container, 'keydown', handleKeyDown as (e: Event) => void);

  return () => {
    off(container, 'keydown', handleKeyDown as (e: Event) => void);
  };
}

