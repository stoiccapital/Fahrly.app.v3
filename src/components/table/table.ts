/**
 * Data Table Component
 * Lightweight, accessible, sortable table with pagination
 * Framework-free implementation with full keyboard support
 */

import type { Column, SortDirection, SortState } from '@/types/employee';
import { qs, on } from '@/utils/dom';

/**
 * Table configuration options
 */
export interface TableConfig<T> {
  rows: T[];
  columns: Column<T>[];
  container: HTMLElement;
  pageSize?: number;
  initialSort?: SortState;
  caption?: string;
  onRowClick?: (row: T) => void;
  onStateChange?: (state: TableState<T>) => void;
}

/**
 * Internal table state
 */
export interface TableState<T> {
  filteredRows: T[];
  sortKey: string;
  sortDirection: SortDirection;
  page: number;
  pageSize: number;
}

/**
 * Data Table Component
 */
export class DataTable<T extends Record<string, unknown>> {
  private config: TableConfig<T>;
  private state: TableState<T>;
  private container: HTMLElement;
  private thead: HTMLTableSectionElement | null = null;
  private tbody: HTMLTableSectionElement | null = null;
  private paginationInfo: HTMLElement | null = null;
  private paginationPages: HTMLElement | null = null;
  private prevBtn: HTMLButtonElement | null = null;
  private nextBtn: HTMLButtonElement | null = null;
  private pageSizeSelect: HTMLSelectElement | null = null;
  private caption: HTMLElement | null = null;

  constructor(config: TableConfig<T>) {
    this.config = config;
    this.container = config.container;

    // Initialize state
    this.state = {
      filteredRows: [...config.rows],
      sortKey: config.initialSort?.key || '',
      sortDirection: config.initialSort?.direction || 'none',
      page: 1,
      pageSize: config.pageSize || 25,
    };

    this.init();
  }

  /**
   * Initialize table component
   */
  private async init(): Promise<void> {
    await this.loadHTML();
    this.cacheElements();
    this.bindEvents();
    this.render();
  }

  /**
   * Load table HTML template
   */
  private async loadHTML(): Promise<void> {
    try {
      const response = await fetch('/src/components/table/table.html');
      const html = await response.text();
      this.container.innerHTML = html;
    } catch (error) {
      console.error('[Table] Failed to load template:', error);
      this.container.innerHTML = '<p>Failed to load table</p>';
    }
  }

  /**
   * Cache DOM elements
   */
  private cacheElements(): void {
    this.thead = qs<HTMLTableSectionElement>('.table__head', this.container);
    this.tbody = qs<HTMLTableSectionElement>('.table__body', this.container);
    this.caption = qs<HTMLElement>('caption', this.container);
    this.paginationInfo = qs<HTMLElement>('.table__pagination-text', this.container);
    this.paginationPages = qs<HTMLElement>('.table__pagination-pages', this.container);
    this.prevBtn = qs<HTMLButtonElement>('.table__pagination-btn--prev', this.container);
    this.nextBtn = qs<HTMLButtonElement>('.table__pagination-btn--next', this.container);
    this.pageSizeSelect = qs<HTMLSelectElement>('#page-size-select', this.container);
  }

  /**
   * Bind event listeners
   */
  private bindEvents(): void {
    // Pagination controls
    if (this.prevBtn) {
      on(this.prevBtn, 'click', () => this.goToPreviousPage());
    }
    if (this.nextBtn) {
      on(this.nextBtn, 'click', () => this.goToNextPage());
    }
    if (this.pageSizeSelect) {
      on(this.pageSizeSelect, 'change', (e) => {
        const target = e.target as HTMLSelectElement;
        this.setPageSize(parseInt(target.value, 10));
      });
    }
  }

  /**
   * Render entire table
   */
  private render(): void {
    this.renderHeaders();
    this.renderRows();
    this.renderPagination();
    this.updateCaption();
  }

  /**
   * Render table headers
   */
  private renderHeaders(): void {
    if (!this.thead) return;

    const headerRow = document.createElement('tr');
    headerRow.className = 'table__row table__row--head';

    this.config.columns.forEach((column) => {
      const th = document.createElement('th');
      th.className = 'table__cell table__cell--head';
      th.scope = 'col';
      
      if (column.width) {
        th.style.width = column.width;
      }
      if (column.className) {
        th.classList.add(column.className);
      }

      if (column.sortable) {
        const button = document.createElement('button');
        button.type = 'button';
        button.className = 'table__sort';
        button.textContent = column.label;
        button.setAttribute('aria-label', `Sort by ${column.label}`);
        
        // Set initial sort state
        const columnKey = String(column.key);
        if (this.state.sortKey === columnKey) {
          button.classList.add('is-sorted');
          button.classList.add(`is-${this.state.sortDirection}`);
          th.setAttribute('aria-sort', this.state.sortDirection === 'asc' ? 'ascending' : 'descending');
        } else {
          th.setAttribute('aria-sort', 'none');
        }

        on(button, 'click', () => this.handleSort(columnKey));
        th.appendChild(button);
      } else {
        th.textContent = column.label;
      }

      headerRow.appendChild(th);
    });

    this.thead.innerHTML = '';
    this.thead.appendChild(headerRow);
  }

  /**
   * Render table rows
   */
  private renderRows(): void {
    if (!this.tbody) return;

    const fragment = document.createDocumentFragment();
    const paginatedRows = this.getPaginatedRows();

    if (paginatedRows.length === 0) {
      const emptyRow = this.createEmptyRow();
      fragment.appendChild(emptyRow);
    } else {
      paginatedRows.forEach((row) => {
        const tr = this.createRow(row);
        fragment.appendChild(tr);
      });
    }

    this.tbody.innerHTML = '';
    this.tbody.appendChild(fragment);
  }

  /**
   * Create a table row
   */
  private createRow(rowData: T): HTMLTableRowElement {
    const tr = document.createElement('tr');
    tr.className = 'table__row';
    
    // Make row clickable if handler provided
    if (this.config.onRowClick) {
      tr.classList.add('table__row--clickable');
      tr.setAttribute('role', 'button');
      tr.tabIndex = 0;
      
      on(tr, 'click', () => this.config.onRowClick?.(rowData));
      on(tr, 'keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          this.config.onRowClick?.(rowData);
        }
      });
    }

    this.config.columns.forEach((column) => {
      const td = document.createElement('td');
      td.className = 'table__cell';
      
      if (column.className) {
        td.classList.add(column.className);
      }

      // Render cell content
      if (column.render) {
        td.innerHTML = column.render(rowData);
      } else {
        const value = rowData[column.key as keyof T];
        td.textContent = value != null ? String(value) : '';
      }

      tr.appendChild(td);
    });

    return tr;
  }

  /**
   * Create empty state row
   */
  private createEmptyRow(): HTMLTableRowElement {
    const tr = document.createElement('tr');
    tr.className = 'table__row table__row--empty';
    
    const td = document.createElement('td');
    td.className = 'table__cell table__cell--empty';
    td.colSpan = this.config.columns.length;
    td.textContent = 'No results found';
    
    tr.appendChild(td);
    return tr;
  }

  /**
   * Handle column sort
   */
  private handleSort(key: string): void {
    let direction: SortDirection = 'asc';

    if (this.state.sortKey === key) {
      // Cycle: asc -> desc -> none
      if (this.state.sortDirection === 'asc') {
        direction = 'desc';
      } else if (this.state.sortDirection === 'desc') {
        direction = 'none';
      } else {
        direction = 'asc';
      }
    }

    this.state.sortKey = direction === 'none' ? '' : key;
    this.state.sortDirection = direction;

    this.applySorting();
    this.renderHeaders();
    this.renderRows();
    this.notifyStateChange();
  }

  /**
   * Apply sorting to filtered rows
   */
  private applySorting(): void {
    if (this.state.sortDirection === 'none' || !this.state.sortKey) {
      return;
    }

    this.state.filteredRows.sort((a, b) => {
      const aVal = a[this.state.sortKey as keyof T];
      const bVal = b[this.state.sortKey as keyof T];

      let comparison = 0;
      if (aVal < bVal) comparison = -1;
      if (aVal > bVal) comparison = 1;

      return this.state.sortDirection === 'asc' ? comparison : -comparison;
    });
  }

  /**
   * Get rows for current page
   */
  private getPaginatedRows(): T[] {
    const start = (this.state.page - 1) * this.state.pageSize;
    const end = start + this.state.pageSize;
    return this.state.filteredRows.slice(start, end);
  }

  /**
   * Get total number of pages
   */
  private getTotalPages(): number {
    return Math.ceil(this.state.filteredRows.length / this.state.pageSize);
  }

  /**
   * Render pagination controls
   */
  private renderPagination(): void {
    const totalRows = this.state.filteredRows.length;
    const totalPages = this.getTotalPages();
    const start = totalRows === 0 ? 0 : (this.state.page - 1) * this.state.pageSize + 1;
    const end = Math.min(this.state.page * this.state.pageSize, totalRows);

    // Update info text
    if (this.paginationInfo) {
      this.paginationInfo.textContent = `Showing ${start}–${end} of ${totalRows}`;
    }

    // Update page indicator
    if (this.paginationPages) {
      this.paginationPages.textContent = `Page ${this.state.page} of ${totalPages || 1}`;
    }

    // Update button states
    if (this.prevBtn) {
      this.prevBtn.disabled = this.state.page === 1;
    }
    if (this.nextBtn) {
      this.nextBtn.disabled = this.state.page >= totalPages;
    }
  }

  /**
   * Update table caption
   */
  private updateCaption(): void {
    if (this.caption && this.config.caption) {
      this.caption.textContent = this.config.caption;
    }
  }

  /**
   * Go to previous page
   */
  private goToPreviousPage(): void {
    if (this.state.page > 1) {
      this.state.page--;
      this.renderRows();
      this.renderPagination();
      this.notifyStateChange();
    }
  }

  /**
   * Go to next page
   */
  private goToNextPage(): void {
    const totalPages = this.getTotalPages();
    if (this.state.page < totalPages) {
      this.state.page++;
      this.renderRows();
      this.renderPagination();
      this.notifyStateChange();
    }
  }

  /**
   * Set page size
   */
  private setPageSize(size: number): void {
    this.state.pageSize = size;
    this.state.page = 1; // Reset to first page
    this.renderRows();
    this.renderPagination();
    this.notifyStateChange();
  }

  /**
   * Set page number
   */
  public setPage(page: number): void {
    const totalPages = this.getTotalPages();
    this.state.page = Math.max(1, Math.min(page, totalPages));
    this.renderRows();
    this.renderPagination();
  }

  /**
   * Update filtered rows (called by external filter)
   */
  public setFilteredRows(rows: T[]): void {
    this.state.filteredRows = [...rows];
    this.state.page = 1; // Reset to first page
    this.applySorting();
    this.renderRows();
    this.renderPagination();
    this.notifyStateChange();
  }

  /**
   * Get current state (for persistence)
   */
  public getState(): TableState<T> {
    return { ...this.state };
  }

  /**
   * Set state (for restoration)
   */
  public setState(state: Partial<TableState<T>>): void {
    Object.assign(this.state, state);
    this.applySorting();
    this.render();
  }

  /**
   * Notify state change callback
   */
  private notifyStateChange(): void {
    this.config.onStateChange?.(this.getState());
  }

  /**
   * Update data (full refresh)
   */
  public updateData(rows: T[]): void {
    this.config.rows = rows;
    this.state.filteredRows = [...rows];
    this.state.page = 1;
    this.applySorting();
    this.render();
  }

  /**
   * Destroy table and clean up
   */
  public destroy(): void {
    this.container.innerHTML = '';
  }
}

