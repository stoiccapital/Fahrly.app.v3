/**
 * View Employee Details
 * Displays all employee information in organized, read-only format
 */

import type { Employee } from '@/types/employee';
import { Modal } from './modal';
import { formatDateISOToLocale } from '@/utils/format';

/**
 * Create employee details view HTML
 */
function createDetailsHTML(employee: Employee): string {
  // Helper function to display value or dash
  const display = (value: unknown): string => {
    if (value === undefined || value === null || value === '') {
      return '<span class="detail__empty">—</span>';
    }
    if (Array.isArray(value)) {
      return value.length > 0 ? value.join(', ') : '<span class="detail__empty">—</span>';
    }
    return String(value);
  };

  // Format date helper
  const displayDate = (dateString: string | undefined): string => {
    if (!dateString) return '<span class="detail__empty">—</span>';
    return formatDateISOToLocale(dateString);
  };

  // Status badge
  const statusClass = employee.status.toLowerCase().replace(/\s+/g, '-');
  const statusBadge = `<span class="detail__badge detail__badge--${statusClass}">${employee.status}</span>`;

  return `
    <div class="employee-details">
      <!-- Header with Photo -->
      <div class="employee-details__header">
        <div class="employee-details__avatar">
          ${employee.photoUrl 
            ? `<img src="${employee.photoUrl}" alt="${employee.firstName} ${employee.lastName}" />`
            : `<div class="employee-details__initials">${employee.firstName.charAt(0)}${employee.lastName.charAt(0)}</div>`
          }
        </div>
        <div class="employee-details__header-info">
          <h2 class="employee-details__name">${employee.firstName} ${employee.lastName}</h2>
          <p class="employee-details__title">${employee.title} · ${employee.department}</p>
          <div class="employee-details__status">${statusBadge}</div>
        </div>
      </div>

      <!-- Section: Personal Information -->
      <div class="detail-section">
        <h3 class="detail-section__title">Personal Information</h3>
        <div class="detail-grid">
          <div class="detail-item">
            <span class="detail-item__label">Employee ID</span>
            <span class="detail-item__value">${employee.id}</span>
          </div>
          <div class="detail-item">
            <span class="detail-item__label">Date of Birth</span>
            <span class="detail-item__value">${displayDate(employee.dateOfBirth)}</span>
          </div>
          <div class="detail-item">
            <span class="detail-item__label">Gender</span>
            <span class="detail-item__value">${display(employee.gender)}</span>
          </div>
          <div class="detail-item">
            <span class="detail-item__label">Nationality</span>
            <span class="detail-item__value">${display(employee.nationality)}</span>
          </div>
        </div>
      </div>

      <!-- Section: Contact Information -->
      <div class="detail-section">
        <h3 class="detail-section__title">Contact Information</h3>
        <div class="detail-grid">
          <div class="detail-item">
            <span class="detail-item__label">Email</span>
            <span class="detail-item__value"><a href="mailto:${employee.email}">${employee.email}</a></span>
          </div>
          <div class="detail-item">
            <span class="detail-item__label">Phone</span>
            <span class="detail-item__value"><a href="tel:${employee.phone}">${employee.phone}</a></span>
          </div>
          <div class="detail-item detail-item--full">
            <span class="detail-item__label">Address</span>
            <span class="detail-item__value">${display(employee.address)}</span>
          </div>
        </div>
      </div>

      <!-- Section: Employment Details -->
      <div class="detail-section">
        <h3 class="detail-section__title">Employment Details</h3>
        <div class="detail-grid">
          <div class="detail-item">
            <span class="detail-item__label">Department</span>
            <span class="detail-item__value">${employee.department}</span>
          </div>
          <div class="detail-item">
            <span class="detail-item__label">Job Title</span>
            <span class="detail-item__value">${employee.title}</span>
          </div>
          <div class="detail-item">
            <span class="detail-item__label">Employment Type</span>
            <span class="detail-item__value">${display(employee.employmentType)}</span>
          </div>
          <div class="detail-item">
            <span class="detail-item__label">Status</span>
            <span class="detail-item__value">${statusBadge}</span>
          </div>
          <div class="detail-item">
            <span class="detail-item__label">Start Date</span>
            <span class="detail-item__value">${displayDate(employee.startDate)}</span>
          </div>
          <div class="detail-item">
            <span class="detail-item__label">End Date</span>
            <span class="detail-item__value">${displayDate(employee.endDate)}</span>
          </div>
          <div class="detail-item">
            <span class="detail-item__label">Supervisor</span>
            <span class="detail-item__value">${display(employee.supervisor)}</span>
          </div>
          <div class="detail-item">
            <span class="detail-item__label">Work Location</span>
            <span class="detail-item__value">${display(employee.workLocation)}</span>
          </div>
        </div>
      </div>

      <!-- Section: Fleet & Dispatch -->
      <div class="detail-section">
        <h3 class="detail-section__title">Fleet & Dispatch Information</h3>
        <div class="detail-grid">
          <div class="detail-item">
            <span class="detail-item__label">Vehicle Plate</span>
            <span class="detail-item__value">${display(employee.vehicle)}</span>
          </div>
          <div class="detail-item">
            <span class="detail-item__label">Vehicle ID</span>
            <span class="detail-item__value">${display(employee.assignedVehicleId)}</span>
          </div>
          <div class="detail-item">
            <span class="detail-item__label">License Number</span>
            <span class="detail-item__value">${display(employee.licenseNumber)}</span>
          </div>
          <div class="detail-item">
            <span class="detail-item__label">License Expiry</span>
            <span class="detail-item__value">${displayDate(employee.licenseExpiry)}</span>
          </div>
          <div class="detail-item">
            <span class="detail-item__label">Permit/Certification</span>
            <span class="detail-item__value">${display(employee.permitCertificationId)}</span>
          </div>
          <div class="detail-item">
            <span class="detail-item__label">Shift Schedule ID</span>
            <span class="detail-item__value">${display(employee.shiftScheduleId)}</span>
          </div>
          <div class="detail-item">
            <span class="detail-item__label">Last Trip Date</span>
            <span class="detail-item__value">${displayDate(employee.lastTripDate)}</span>
          </div>
        </div>
      </div>

      <!-- Section: Compensation -->
      <div class="detail-section">
        <h3 class="detail-section__title">Compensation & Payroll</h3>
        <div class="detail-grid">
          <div class="detail-item">
            <span class="detail-item__label">Compensation Type</span>
            <span class="detail-item__value">${display(employee.compensationType)}</span>
          </div>
          <div class="detail-item">
            <span class="detail-item__label">${employee.compensationType === 'Hourly' ? 'Hourly Rate' : employee.compensationType === 'Salary' ? 'Monthly Salary' : 'Amount'}</span>
            <span class="detail-item__value">${employee.compensationAmount ? `CHF ${employee.compensationAmount.toLocaleString('de-CH', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}${employee.compensationType === 'Hourly' ? '/hr' : ''}` : employee.salaryRate ? `CHF ${employee.salaryRate.toLocaleString()}` : '<span class="detail__empty">—</span>'}</span>
          </div>
          <div class="detail-item">
            <span class="detail-item__label">Pay Frequency</span>
            <span class="detail-item__value">${display(employee.payFrequency)}</span>
          </div>
          <div class="detail-item">
            <span class="detail-item__label">Bank Account (IBAN)</span>
            <span class="detail-item__value">${display(employee.bankAccount)}</span>
          </div>
          <div class="detail-item">
            <span class="detail-item__label">Tax ID (AHV)</span>
            <span class="detail-item__value">${display(employee.taxId)}</span>
          </div>
          <div class="detail-item">
            <span class="detail-item__label">Insurance Provider</span>
            <span class="detail-item__value">${display(employee.insuranceProvider)}</span>
          </div>
          <div class="detail-item">
            <span class="detail-item__label">Bonus Structure</span>
            <span class="detail-item__value">${display(employee.bonusStructure)}</span>
          </div>
        </div>
      </div>

      <!-- Section: Compliance & Documents -->
      <div class="detail-section">
        <h3 class="detail-section__title">Compliance & Documents</h3>
        <div class="detail-grid">
          <div class="detail-item">
            <span class="detail-item__label">Background Check</span>
            <span class="detail-item__value">${display(employee.backgroundCheckStatus)}</span>
          </div>
          <div class="detail-item">
            <span class="detail-item__label">Work Permit Expiry</span>
            <span class="detail-item__value">${displayDate(employee.workPermitExpiry)}</span>
          </div>
          <div class="detail-item">
            <span class="detail-item__label">Medical Check Date</span>
            <span class="detail-item__value">${displayDate(employee.medicalCheckDate)}</span>
          </div>
          <div class="detail-item">
            <span class="detail-item__label">Contract File</span>
            <span class="detail-item__value">${employee.contractFileUrl ? `<a href="${employee.contractFileUrl}" target="_blank">View Contract</a>` : '<span class="detail__empty">—</span>'}</span>
          </div>
          <div class="detail-item">
            <span class="detail-item__label">ID/Passport Copy</span>
            <span class="detail-item__value">${employee.idPassportCopyUrl ? `<a href="${employee.idPassportCopyUrl}" target="_blank">View Document</a>` : '<span class="detail__empty">—</span>'}</span>
          </div>
          <div class="detail-item">
            <span class="detail-item__label">Training Certificates</span>
            <span class="detail-item__value">${display(employee.trainingCertificates)}</span>
          </div>
        </div>
      </div>

      <!-- Section: System Information -->
      <div class="detail-section">
        <h3 class="detail-section__title">System Information</h3>
        <div class="detail-grid">
          <div class="detail-item">
            <span class="detail-item__label">Created</span>
            <span class="detail-item__value">${displayDate(employee.createdAt)}</span>
          </div>
          <div class="detail-item">
            <span class="detail-item__label">Last Updated</span>
            <span class="detail-item__value">${displayDate(employee.updatedAt)}</span>
          </div>
        </div>
      </div>
    </div>
  `;
}

/**
 * Create footer with Edit button
 */
function createFooterHTML(): string {
  return `
    <button type="button" class="btn btn--secondary" id="close-btn">
      Close
    </button>
    <button type="button" class="btn btn--primary" id="edit-btn">
      <span>Edit Employee</span>
      <span class="btn__icon">✏️</span>
    </button>
  `;
}

/**
 * Open employee details view modal
 */
export function openEmployeeDetailsModal(
  employee: Employee,
  onEdit: (employee: Employee) => void
): void {
  const detailsHTML = createDetailsHTML(employee);
  const footerHTML = createFooterHTML();

  const modal = new Modal({
    title: 'Employee Details',
    content: detailsHTML,
    footer: footerHTML,
    size: 'lg',
  });

  modal.open();

  // Wait for modal to be in DOM
  setTimeout(() => {
    const closeBtn = document.getElementById('close-btn');
    const editBtn = document.getElementById('edit-btn');

    // Close button
    if (closeBtn) {
      closeBtn.addEventListener('click', () => modal.close());
    }

    // Edit button - close this modal and open edit modal
    if (editBtn) {
      editBtn.addEventListener('click', () => {
        modal.close();
        // Small delay to allow current modal to close
        setTimeout(() => {
          onEdit(employee);
        }, 200);
      });
    }
  }, 150);
}

