/**
 * Employees Page
 * HR module - employee management table
 */

import type { Employee, Column, EmployeeStatus, Department, TableUIState } from '@/types/employee';
import type { TableState } from '@/components/table/table';
import { DataTable } from '@/components/table/table';
import { qs, on } from '@/utils/dom';
import { storage } from '@/utils/storage';
import { formatDateISOToLocale, initialsFromName, debounce } from '@/utils/format';
import { openAddEmployeeModalExtended } from '@/components/modal/add-employee-form-extended';
import { openEditEmployeeModal } from '@/components/modal/edit-employee-form';
import { openEmployeeDetailsModal } from '@/components/modal/view-employee-details';
import employeesData from '@/data/employees.json';

/**
 * UI state storage key
 */
const UI_STATE_KEY = 'hr.employees.ui';

// Use TableUIState from types/employee.ts as EmployeesUIState
type EmployeesUIState = TableUIState;

/**
 * Employees page controller
 */
export class EmployeesPage {
  private container: HTMLElement;
  private table: DataTable<Employee> | null = null;
  private allEmployees: Employee[] = [];
  private filteredEmployees: Employee[] = [];
  
  // UI elements
  private searchInput: HTMLInputElement | null = null;
  private statusFilter: HTMLSelectElement | null = null;
  private departmentFilter: HTMLSelectElement | null = null;
  private addButton: HTMLButtonElement | null = null;

  // State
  private uiState: EmployeesUIState = {
    searchQuery: '',
    filterStatus: 'Active',
    filterDepartment: 'All',
    sortKey: 'lastName',
    sortDirection: 'asc',
    page: 1,
    pageSize: 25,
  };

  constructor(container: HTMLElement) {
    this.container = container;
    this.allEmployees = employeesData as Employee[];
  }

  /**
   * Initialize page
   */
  public async init(): Promise<void> {
    await this.loadHTML();
    this.restoreUIState();
    this.cacheElements();
    this.bindEvents();
    this.applyFilters();
    await this.initTable();
  }

  /**
   * Load page HTML
   */
  private async loadHTML(): Promise<void> {
    try {
      const response = await fetch('/src/pages/hr/employees.html');
      const html = await response.text();
      this.container.innerHTML = html;
    } catch (error) {
      console.error('[Employees] Failed to load page:', error);
      this.container.innerHTML = '<p>Failed to load employees page</p>';
    }
  }

  /**
   * Restore UI state from localStorage
   */
  private restoreUIState(): void {
    const saved = storage.get<EmployeesUIState>(UI_STATE_KEY);
    if (saved) {
      this.uiState = { ...this.uiState, ...saved };
    }
  }

  /**
   * Save UI state to localStorage
   */
  private saveUIState(): void {
    storage.set(UI_STATE_KEY, this.uiState);
  }

  /**
   * Cache DOM elements
   */
  private cacheElements(): void {
    this.searchInput = qs<HTMLInputElement>('#employee-search', this.container);
    this.statusFilter = qs<HTMLSelectElement>('#status-filter', this.container);
    this.departmentFilter = qs<HTMLSelectElement>('#department-filter', this.container);
    this.addButton = qs<HTMLButtonElement>('#add-employee-btn', this.container);

    // Set initial values from state
    if (this.searchInput) {
      this.searchInput.value = this.uiState.searchQuery;
    }
    if (this.statusFilter) {
      this.statusFilter.value = this.uiState.filterStatus;
    }
    if (this.departmentFilter) {
      this.departmentFilter.value = this.uiState.filterDepartment;
    }
  }

  /**
   * Bind event listeners
   */
  private bindEvents(): void {
    // Debounced search (200ms)
    if (this.searchInput) {
      const debouncedSearch = debounce(() => {
        this.uiState.searchQuery = this.searchInput?.value.trim() || '';
        this.applyFilters();
        this.saveUIState();
      }, 200);
      on(this.searchInput, 'input', debouncedSearch);
    }

    // Status filter
    if (this.statusFilter) {
      on(this.statusFilter, 'change', () => {
        this.uiState.filterStatus = this.statusFilter?.value as EmployeeStatus | 'All' || 'All';
        this.applyFilters();
        this.saveUIState();
      });
    }

    // Department filter
    if (this.departmentFilter) {
      on(this.departmentFilter, 'change', () => {
        this.uiState.filterDepartment = this.departmentFilter?.value as Department | 'All' || 'All';
        this.applyFilters();
        this.saveUIState();
      });
    }

    // Add employee button
    if (this.addButton) {
      on(this.addButton, 'click', () => {
        this.handleAddEmployee();
      });
    }
  }

  /**
   * Apply filters to employee list
   */
  private applyFilters(): void {
    const query = this.uiState.searchQuery.toLowerCase();
    const status = this.uiState.filterStatus;
    const department = this.uiState.filterDepartment;

    this.filteredEmployees = this.allEmployees.filter((employee) => {
      // Search filter
      if (query) {
        const searchableText = [
          employee.firstName,
          employee.lastName,
          employee.phone,
          employee.email,
          employee.licenseNumber,
        ]
          .filter(Boolean)
          .join(' ')
          .toLowerCase();

        if (!searchableText.includes(query)) {
          return false;
        }
      }

      // Status filter
      if (status !== 'All' && employee.status !== status) {
        return false;
      }

      // Department filter
      if (department !== 'All' && employee.department !== department) {
        return false;
      }

      return true;
    });

    // Update table if initialized
    if (this.table) {
      this.table.setFilteredRows(this.filteredEmployees);
    }
  }

  /**
   * Initialize data table
   */
  private async initTable(): Promise<void> {
    const tableContainer = qs<HTMLElement>('#employees-table', this.container);
    if (!tableContainer) {
      console.error('[Employees] Table container not found');
      return;
    }

    const columns = this.getColumnDefinitions();

    this.table = new DataTable<Employee>({
      rows: this.allEmployees,
      columns,
      container: tableContainer,
      pageSize: this.uiState.pageSize,
      initialSort: {
        key: this.uiState.sortKey,
        direction: this.uiState.sortDirection,
      },
      caption: 'Employees',
      onRowClick: (employee) => this.handleEmployeeClick(employee),
      onStateChange: (state) => this.handleTableStateChange(state),
    });

    // Wait a bit for table to fully initialize
    await new Promise(resolve => setTimeout(resolve, 100));

    // Set filtered rows after table initialization
    if (this.table) {
      this.table.setFilteredRows(this.filteredEmployees);

      // Restore page if needed
      if (this.uiState.page > 1) {
        this.table.setPage(this.uiState.page);
      }
    }
  }

  /**
   * Get column definitions for table
   */
  private getColumnDefinitions(): Column<Employee>[] {
    return [
      {
        key: 'firstName',
        label: 'Name',
        sortable: true,
        width: '200px',
        render: (employee) => {
          const initials = initialsFromName(employee.firstName, employee.lastName);
          const fullName = `${employee.firstName} ${employee.lastName}`;
          
          if (employee.photoUrl) {
            return `
              <div class="table__cell-avatar">
                <div class="table__avatar">
                  <img src="${employee.photoUrl}" alt="${fullName}" />
                </div>
                <span class="table__name">${fullName}</span>
              </div>
            `;
          }
          
          return `
            <div class="table__cell-avatar">
              <div class="table__avatar">${initials}</div>
              <span class="table__name">${fullName}</span>
            </div>
          `;
        },
      },
      {
        key: 'title',
        label: 'Title',
        sortable: true,
        width: '160px',
      },
      {
        key: 'department',
        label: 'Department',
        sortable: true,
        width: '120px',
      },
      {
        key: 'status',
        label: 'Status',
        sortable: true,
        width: '120px',
        render: (employee) => {
          const statusClass = employee.status.toLowerCase().replace(/\s+/g, '-');
          return `<span class="table__badge table__badge--${statusClass}">${employee.status}</span>`;
        },
      },
      {
        key: 'vehicle',
        label: 'Vehicle',
        sortable: true,
        width: '120px',
        className: 'u-hide-md',
        render: (employee) => employee.vehicle || '<span class="table__muted">—</span>',
      },
      {
        key: 'phone',
        label: 'Phone',
        sortable: false,
        width: '160px',
        className: 'u-hide-sm',
      },
      {
        key: 'employmentType',
        label: 'Type',
        sortable: true,
        width: '110px',
        className: 'u-hide-md',
        render: (employee) => employee.employmentType || '<span class="table__muted">—</span>',
      },
      {
        key: 'startDate',
        label: 'Start Date',
        sortable: true,
        width: '120px',
        className: 'u-hide-md',
        render: (employee) => formatDateISOToLocale(employee.startDate),
      },
    ];
  }

  /**
   * Handle employee row click - opens details view modal
   */
  private handleEmployeeClick(employee: Employee): void {
    console.log('[Employees] Employee clicked:', employee);
    
    // Emit custom event for potential integrations
    const event = new CustomEvent<Employee>('employee:open', {
      detail: employee,
      bubbles: true,
    });
    window.dispatchEvent(event);

    // Open details view modal first
    openEmployeeDetailsModal(employee, (employeeToEdit: Employee) => {
      // User clicked "Edit" in details view, open edit modal
      openEditEmployeeModal(employeeToEdit, (updatedEmployee: Employee) => {
        this.handleEmployeeUpdate(updatedEmployee);
      });
    });
  }

  /**
   * Handle employee update from edit modal
   */
  private handleEmployeeUpdate(updatedEmployee: Employee): void {
    // Find and update the employee in the array
    const index = this.allEmployees.findIndex(emp => emp.id === updatedEmployee.id);
    
    if (index !== -1) {
      this.allEmployees[index] = updatedEmployee;
      
      // Re-apply filters
      this.applyFilters();
      
      // Update table with new data
      if (this.table) {
        this.table.updateData(this.allEmployees);
        this.table.setFilteredRows(this.filteredEmployees);
      }
      
      // Show success message
      this.showSuccessMessage(`${updatedEmployee.firstName} ${updatedEmployee.lastName} has been updated successfully!`);
    } else {
      console.error('[Employees] Could not find employee to update:', updatedEmployee.id);
    }
  }

  /**
   * Handle table state change (sort, pagination)
   */
  private handleTableStateChange(state: TableState<Employee>): void {
    this.uiState.sortKey = state.sortKey;
    this.uiState.sortDirection = state.sortDirection;
    this.uiState.page = state.page;
    this.uiState.pageSize = state.pageSize;
    this.saveUIState();
  }

  /**
   * Handle add employee button click
   */
  private handleAddEmployee(): void {
    // Use extended form with all fields
    openAddEmployeeModalExtended((newEmployee: Employee) => {
      // Add to employees list
      this.allEmployees.unshift(newEmployee);
      
      // Re-apply filters to include new employee if it matches
      this.applyFilters();
      
      // Update table with new data
      if (this.table) {
        this.table.updateData(this.allEmployees);
        this.table.setFilteredRows(this.filteredEmployees);
      }
      
      // Show success message
      this.showSuccessMessage(`${newEmployee.firstName} ${newEmployee.lastName} has been added successfully!`);
    });
  }

  /**
   * Show success message (toast-like notification)
   */
  private showSuccessMessage(message: string): void {
    const toast = document.createElement('div');
    toast.className = 'toast toast--success';
    toast.textContent = message;
    toast.setAttribute('role', 'status');
    toast.setAttribute('aria-live', 'polite');
    
    document.body.appendChild(toast);
    
    // Trigger animation
    requestAnimationFrame(() => {
      toast.classList.add('is-visible');
    });
    
    // Auto-dismiss after 3 seconds
    setTimeout(() => {
      toast.classList.remove('is-visible');
      setTimeout(() => toast.remove(), 300);
    }, 3000);
  }

  /**
   * Destroy page and clean up
   */
  public destroy(): void {
    this.table?.destroy();
    this.container.innerHTML = '';
  }
}

/**
 * Initialize employees page
 * Called from main.ts route handler
 */
export async function initEmployeesPage(container: HTMLElement): Promise<void> {
  const page = new EmployeesPage(container);
  await page.init();
}

