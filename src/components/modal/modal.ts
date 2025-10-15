/**
 * Modal Component
 * Reusable modal dialog with accessibility support
 */

import { qs, on, toggleClass } from '@/utils/dom';

export interface ModalConfig {
  title: string;
  content: string | HTMLElement;
  footer?: string | HTMLElement;
  size?: 'sm' | 'md' | 'lg' | 'xl';
  onClose?: () => void;
}

/**
 * Modal component class
 */
export class Modal {
  private container: HTMLElement;
  private modal: HTMLElement | null = null;
  private backdrop: HTMLElement | null = null;
  private closeBtn: HTMLElement | null = null;
  private title: HTMLElement | null = null;
  private body: HTMLElement | null = null;
  private footer: HTMLElement | null = null;
  private config: ModalConfig;
  private isOpen = false;
  private previousFocus: HTMLElement | null = null;

  constructor(config: ModalConfig) {
    this.config = config;
    this.container = document.body;
  }

  /**
   * Open modal
   */
  public async open(): Promise<void> {
    if (this.isOpen) return;

    // Store current focus
    this.previousFocus = document.activeElement as HTMLElement;

    await this.loadHTML();
    this.cacheElements();
    this.setContent();
    this.bindEvents();
    this.show();
  }

  /**
   * Close modal
   */
  public close(): void {
    if (!this.isOpen || !this.modal) return;

    this.isOpen = false;
    toggleClass(this.modal, 'is-open', false);

    // Wait for animation, then remove
    setTimeout(() => {
      this.modal?.remove();
      this.modal = null;
      
      // Restore focus
      this.previousFocus?.focus();
      
      // Re-enable body scroll
      document.body.style.overflow = '';
      
      // Call close callback
      this.config.onClose?.();
    }, 200);
  }

  /**
   * Load modal HTML template
   */
  private async loadHTML(): Promise<void> {
    try {
      const response = await fetch('/src/components/modal/modal.html');
      const html = await response.text();
      
      const temp = document.createElement('div');
      temp.innerHTML = html;
      this.modal = temp.querySelector('.modal') as HTMLElement;
      
      if (this.modal && this.config.size) {
        this.modal.classList.add(`modal--${this.config.size}`);
      }
      
      this.container.appendChild(this.modal!);
    } catch (error) {
      console.error('[Modal] Failed to load template:', error);
    }
  }

  /**
   * Cache DOM elements
   */
  private cacheElements(): void {
    if (!this.modal) return;

    this.backdrop = qs('.modal__backdrop', this.modal);
    this.closeBtn = qs('.modal__close', this.modal);
    this.title = qs('.modal__title', this.modal);
    this.body = qs('.modal__body', this.modal);
    this.footer = qs('.modal__footer', this.modal);
  }

  /**
   * Set modal content
   */
  private setContent(): void {
    if (this.title) {
      this.title.textContent = this.config.title;
    }

    if (this.body) {
      if (typeof this.config.content === 'string') {
        this.body.innerHTML = this.config.content;
      } else {
        this.body.innerHTML = '';
        this.body.appendChild(this.config.content);
      }
    }

    if (this.footer && this.config.footer) {
      if (typeof this.config.footer === 'string') {
        this.footer.innerHTML = this.config.footer;
      } else {
        this.footer.innerHTML = '';
        this.footer.appendChild(this.config.footer);
      }
    } else if (this.footer) {
      this.footer.style.display = 'none';
    }
  }

  /**
   * Bind event listeners
   */
  private bindEvents(): void {
    // Close button
    if (this.closeBtn) {
      on(this.closeBtn, 'click', () => this.close());
    }

    // Backdrop click
    if (this.backdrop) {
      on(this.backdrop, 'click', () => this.close());
    }

    // Escape key
    const handleEscape = (e: KeyboardEvent): void => {
      if (e.key === 'Escape' && this.isOpen) {
        this.close();
      }
    };
    document.addEventListener('keydown', handleEscape);
  }

  /**
   * Show modal
   */
  private show(): void {
    if (!this.modal) return;

    this.isOpen = true;
    
    // Disable body scroll
    document.body.style.overflow = 'hidden';
    
    // Trigger animation
    requestAnimationFrame(() => {
      toggleClass(this.modal!, 'is-open', true);
    });

    // Focus first focusable element
    setTimeout(() => {
      const firstFocusable = this.modal?.querySelector<HTMLElement>(
        'input, button, textarea, select, [tabindex]:not([tabindex="-1"])'
      );
      firstFocusable?.focus();
    }, 100);
  }

  /**
   * Get modal body element (for external manipulation)
   */
  public getBody(): HTMLElement | null {
    return this.body;
  }

  /**
   * Get modal footer element (for external manipulation)
   */
  public getFooter(): HTMLElement | null {
    return this.footer;
  }
}

