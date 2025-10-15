/**
 * Employee data model
 * Strict types for employee records across HR module
 */

export type EmployeeStatus = 'Active' | 'On Leave' | 'Terminated' | 'Pending';

export type Department = 'HR' | 'Fleet' | 'Dispatch' | 'Admin';

export type PayFrequency = 'Monthly' | 'Weekly' | 'Per Trip';

export type EmploymentType = 'Full-Time' | 'Part-Time' | 'Contractor' | 'Freelancer';

export type CompensationType = 'Salary' | 'Hourly';

export type Gender = 'Male' | 'Female' | 'Other' | 'Prefer not to say';

export type BackgroundCheckStatus = 'Pending' | 'Clear' | 'Failed' | 'Not Required';

/**
 * Employee record
 * Core entity for HR management
 */
export interface Employee extends Record<string, unknown> {
  // Core Identity & Contact
  id: string;
  firstName: string;
  lastName: string;
  dateOfBirth?: string; // ISO date
  nationality?: string;
  gender?: Gender;
  phone: string;
  email: string;
  address?: string;
  photoUrl?: string;

  // Employment & Role Info
  title: string;
  department: Department;
  employmentType?: EmploymentType;
  startDate: string; // ISO date
  endDate?: string; // ISO date - for terminated employees
  status: EmployeeStatus;
  supervisor?: string; // Manager name or ID
  workLocation?: string;

  // Fleet & Dispatch Integration
  assignedVehicleId?: string;
  vehicle?: string; // Plate number (kept for backward compatibility)
  licenseNumber?: string;
  licenseExpiry?: string; // ISO date
  permitCertificationId?: string; // Uber/taxi permits
  shiftScheduleId?: string;
  lastTripDate?: string; // ISO date

  // Payroll & Compensation
  compensationType?: CompensationType; // Salary or Hourly
  compensationAmount?: number; // Amount in CHF (monthly salary or hourly rate)
  salaryRate?: number; // Deprecated: kept for backward compatibility
  payFrequency?: PayFrequency;
  bankAccount?: string; // IBAN
  taxId?: string; // AHV number (Switzerland)
  insuranceProvider?: string;
  bonusStructure?: string;

  // Documents & Compliance
  contractFileUrl?: string;
  idPassportCopyUrl?: string;
  workPermitExpiry?: string; // ISO date
  medicalCheckDate?: string; // ISO date
  backgroundCheckStatus?: BackgroundCheckStatus;
  trainingCertificates?: string[]; // Array of certificate IDs or URLs

  // System fields
  createdAt: string; // ISO date
  updatedAt: string; // ISO date
}

/**
 * Table column definition
 * Generic column config for data tables
 */
export interface Column<T> {
  key: keyof T | string;
  label: string;
  sortable?: boolean;
  width?: string;
  ariaLabel?: string;
  render?: (row: T) => string;
  className?: string;
}

/**
 * Table sort state
 */
export type SortDirection = 'asc' | 'desc' | 'none';

export interface SortState {
  key: string;
  direction: SortDirection;
}

/**
 * Table UI state for persistence
 */
export interface TableUIState {
  sortKey: string;
  sortDirection: SortDirection;
  page: number;
  pageSize: number;
  searchQuery: string;
  filterStatus: EmployeeStatus | 'All';
  filterDepartment: Department | 'All';
}

