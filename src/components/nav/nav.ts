/**
 * Navigation component
 * Handles mobile menu toggling, active link highlighting, sticky behavior
 * Accessible keyboard navigation and focus management
 */

import type { RouteKey } from '@/types/nav';
import { qs, qsa, on, toggleClass, setAttrs, throttle } from '@/utils/dom';

/**
 * Navigation component state and behavior
 */
class Navigation {
  private nav: HTMLElement | null = null;
  private toggle: HTMLButtonElement | null = null;
  private menu: HTMLElement | null = null;
  private links: HTMLAnchorElement[] = [];
  private isMobileMenuOpen = false;
  private cleanupFocusTrap: (() => void) | null = null;

  /**
   * Initialize navigation component
   * Bind event listeners and set up initial state
   */
  public init(): void {
    this.cacheElements();
    if (!this.nav) {
      console.error('[Nav] Navigation element not found');
      return;
    }

    this.bindEvents();
    this.setupAccessibility();
    this.setupStickyBehavior();
  }

  /**
   * Cache DOM elements for performance
   */
  private cacheElements(): void {
    this.nav = qs<HTMLElement>('.nav');
    this.toggle = qs<HTMLButtonElement>('.nav__toggle');
    this.menu = qs<HTMLElement>('.nav__menu');
    this.links = qsa<HTMLAnchorElement>('.nav__link');
  }

  /**
   * Bind all event listeners
   */
  private bindEvents(): void {
    // Toggle button click
    if (this.toggle) {
      on(this.toggle, 'click', () => this.toggleMobileMenu());
    }

    // Close menu when link is clicked
    this.links.forEach((link) => {
      on(link, 'click', () => this.closeMobileMenu());
    });

    // Listen for route changes to update active link
    window.addEventListener('routechange', (e: Event) => {
      const event = e as CustomEvent<{ route: string }>;
      this.setActiveLink(event.detail.route as 'dispatch' | 'hr' | 'fleet');
    });

    // Close menu on Escape key
    on(document, 'keydown', (e) => {
      if (e.key === 'Escape' && this.isMobileMenuOpen) {
        this.closeMobileMenu();
      }
    });

    // Close menu when clicking outside (optional enhancement)
    on(document, 'click', (e) => {
      if (
        this.isMobileMenuOpen &&
        this.nav &&
        !this.nav.contains(e.target as Node)
      ) {
        this.closeMobileMenu();
      }
    });
  }

  /**
   * Set up accessibility attributes
   */
  private setupAccessibility(): void {
    // Menu gets an ID for aria-controls
    if (this.menu && !this.menu.id) {
      this.menu.id = 'nav-menu';
    }

    // Ensure toggle has proper ARIA attributes
    if (this.toggle && this.menu) {
      setAttrs(this.toggle, {
        'aria-controls': this.menu.id,
        'aria-expanded': 'false',
      });
    }
  }

  /**
   * Toggle mobile menu open/close
   */
  private toggleMobileMenu(): void {
    if (this.isMobileMenuOpen) {
      this.closeMobileMenu();
    } else {
      this.openMobileMenu();
    }
  }

  /**
   * Open mobile menu
   */
  private openMobileMenu(): void {
    if (!this.nav || !this.menu || !this.toggle) return;

    this.isMobileMenuOpen = true;
    toggleClass(this.menu, 'is-open', true);
    setAttrs(this.toggle, { 'aria-expanded': 'true' });

    // Focus first link
    const firstLink = this.links[0];
    if (firstLink) {
      firstLink.focus();
    }

    // Trap focus within menu for accessibility
    // Note: Basic implementation, can be enhanced with trapFocus from dom.ts
  }

  /**
   * Close mobile menu
   */
  private closeMobileMenu(): void {
    if (!this.isMobileMenuOpen || !this.menu || !this.toggle) return;

    this.isMobileMenuOpen = false;
    toggleClass(this.menu, 'is-open', false);
    setAttrs(this.toggle, { 'aria-expanded': 'false' });

    // Return focus to toggle button for accessibility
    this.toggle.focus();

    // Clean up focus trap if active
    if (this.cleanupFocusTrap) {
      this.cleanupFocusTrap();
      this.cleanupFocusTrap = null;
    }
  }

  /**
   * Set active link based on current route
   * Remove active class from all links, add to matching route
   */
  private setActiveLink(route: RouteKey): void {
    this.links.forEach((link) => {
      const linkRoute = link.getAttribute('data-route');
      const isActive = linkRoute === route;
      toggleClass(link, 'is-active', isActive);

      // Update aria-current for screen readers
      if (isActive) {
        link.setAttribute('aria-current', 'page');
      } else {
        link.removeAttribute('aria-current');
      }
    });
  }

  /**
   * Set up sticky navigation behavior
   * Add .nav--sticky class when scrolled past top
   */
  private setupStickyBehavior(): void {
    const handleScroll = throttle(() => {
      if (!this.nav) return;
      
      const isScrolled = window.scrollY > 0;
      toggleClass(this.nav, 'nav--sticky', isScrolled);
    }, 100);

    on(window, 'scroll', handleScroll);

    // Check initial state
    handleScroll();
  }

  /**
   * Destroy navigation component
   * Clean up event listeners (useful for testing or SPA unmounting)
   */
  public destroy(): void {
    // In a real implementation, we'd track all event listeners
    // and remove them here. For this vanilla implementation,
    // we rely on page reload to clean up.
    if (this.cleanupFocusTrap) {
      this.cleanupFocusTrap();
    }
  }
}

/**
 * Create and export navigation instance
 */
export const nav = new Navigation();

/**
 * Initialize navigation (called from main.ts)
 */
export function initNav(): void {
  nav.init();
}

