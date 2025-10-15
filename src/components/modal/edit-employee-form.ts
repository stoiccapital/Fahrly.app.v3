/**
 * Edit Employee Form
 * Form for editing existing employee records
 */

import type { Employee, EmployeeStatus, Department, PayFrequency, CompensationType } from '@/types/employee';
import { Modal } from './modal';

/**
 * Create edit employee form HTML with pre-filled data
 */
function createEditFormHTML(employee: Employee): string {
  return `
    <form id="edit-employee-form" class="form">
      <div class="form__row">
        <div class="form__group">
          <label for="firstName" class="form__label">First Name *</label>
          <input 
            type="text" 
            id="firstName" 
            name="firstName" 
            class="form__input" 
            required 
            autocomplete="given-name"
            value="${employee.firstName}"
          />
        </div>
        
        <div class="form__group">
          <label for="lastName" class="form__label">Last Name *</label>
          <input 
            type="text" 
            id="lastName" 
            name="lastName" 
            class="form__input" 
            required
            autocomplete="family-name"
            value="${employee.lastName}"
          />
        </div>
      </div>

      <div class="form__row">
        <div class="form__group">
          <label for="email" class="form__label">Email *</label>
          <input 
            type="email" 
            id="email" 
            name="email" 
            class="form__input" 
            required
            autocomplete="email"
            value="${employee.email}"
          />
        </div>
        
        <div class="form__group">
          <label for="phone" class="form__label">Phone *</label>
          <input 
            type="tel" 
            id="phone" 
            name="phone" 
            class="form__input" 
            required
            autocomplete="tel"
            value="${employee.phone}"
          />
        </div>
      </div>

      <div class="form__row">
        <div class="form__group">
          <label for="department" class="form__label">Department *</label>
          <select id="department" name="department" class="form__select" required>
            <option value="">Select department...</option>
            <option value="Dispatch" ${employee.department === 'Dispatch' ? 'selected' : ''}>Dispatch</option>
            <option value="HR" ${employee.department === 'HR' ? 'selected' : ''}>HR</option>
            <option value="Fleet" ${employee.department === 'Fleet' ? 'selected' : ''}>Fleet</option>
            <option value="Admin" ${employee.department === 'Admin' ? 'selected' : ''}>Admin</option>
          </select>
        </div>
        
        <div class="form__group">
          <label for="title" class="form__label">Title *</label>
          <input 
            type="text" 
            id="title" 
            name="title" 
            class="form__input" 
            required
            value="${employee.title}"
          />
        </div>
      </div>

      <div class="form__row">
        <div class="form__group">
          <label for="status" class="form__label">Status *</label>
          <select id="status" name="status" class="form__select" required>
            <option value="">Select status...</option>
            <option value="Pending" ${employee.status === 'Pending' ? 'selected' : ''}>Pending</option>
            <option value="Active" ${employee.status === 'Active' ? 'selected' : ''}>Active</option>
            <option value="On Leave" ${employee.status === 'On Leave' ? 'selected' : ''}>On Leave</option>
            <option value="Terminated" ${employee.status === 'Terminated' ? 'selected' : ''}>Terminated</option>
          </select>
        </div>
        
        <div class="form__group">
          <label for="startDate" class="form__label">Start Date *</label>
          <input 
            type="date" 
            id="startDate" 
            name="startDate" 
            class="form__input" 
            required
            value="${employee.startDate}"
          />
        </div>
      </div>

      <div class="form__row">
        <div class="form__group">
          <label for="workLocation" class="form__label">Work Location</label>
          <input 
            type="text" 
            id="workLocation" 
            name="workLocation" 
            class="form__input"
            value="${employee.workLocation || ''}"
          />
        </div>
        
        <div class="form__group">
          <label for="vehicle" class="form__label">Vehicle</label>
          <input 
            type="text" 
            id="vehicle" 
            name="vehicle" 
            class="form__input"
            value="${employee.vehicle || ''}"
          />
        </div>
      </div>

      <div class="form__row">
        <div class="form__group">
          <label for="licenseNumber" class="form__label">License Number</label>
          <input 
            type="text" 
            id="licenseNumber" 
            name="licenseNumber" 
            class="form__input"
            value="${employee.licenseNumber || ''}"
          />
        </div>
        
        <div class="form__group">
          <label for="licenseExpiry" class="form__label">License Expiry</label>
          <input 
            type="date" 
            id="licenseExpiry" 
            name="licenseExpiry" 
            class="form__input"
            value="${employee.licenseExpiry || ''}"
          />
        </div>
      </div>

      <div class="form__row">
        <div class="form__group">
          <label for="compensationType" class="form__label">Compensation Type</label>
          <select id="compensationType" name="compensationType" class="form__select">
            <option value="">Select type...</option>
            <option value="Salary" ${employee.compensationType === 'Salary' ? 'selected' : ''}>Salary Rate (Monthly)</option>
            <option value="Hourly" ${employee.compensationType === 'Hourly' ? 'selected' : ''}>Hourly Rate</option>
          </select>
        </div>
        
        <div class="form__group">
          <label for="compensationAmount" class="form__label">
            <span id="compensationLabel">${employee.compensationType === 'Hourly' ? 'Hourly Rate (CHF)' : employee.compensationType === 'Salary' ? 'Monthly Salary (CHF)' : 'Amount (CHF)'}</span>
          </label>
          <input 
            type="number" 
            id="compensationAmount" 
            name="compensationAmount" 
            class="form__input" 
            min="0" 
            step="${employee.compensationType === 'Hourly' ? '0.50' : '100'}" 
            value="${employee.compensationAmount || employee.salaryRate || ''}"
            placeholder="${employee.compensationType === 'Hourly' ? 'e.g., 35.50' : 'e.g., 4500'}"
          />
        </div>
      </div>

      <div class="form__row">
        <div class="form__group">
          <label for="payFrequency" class="form__label">Pay Frequency</label>
          <select id="payFrequency" name="payFrequency" class="form__select">
            <option value="">Select frequency...</option>
            <option value="Monthly" ${employee.payFrequency === 'Monthly' ? 'selected' : ''}>Monthly</option>
            <option value="Weekly" ${employee.payFrequency === 'Weekly' ? 'selected' : ''}>Weekly</option>
            <option value="Per Trip" ${employee.payFrequency === 'Per Trip' ? 'selected' : ''}>Per Trip</option>
          </select>
        </div>
      </div>

      <p class="form__note">* Required fields</p>
    </form>
  `;
}

/**
 * Create form footer HTML
 */
function createFooterHTML(): string {
  return `
    <button type="button" class="btn btn--secondary" id="cancel-btn">
      Cancel
    </button>
    <button type="submit" form="edit-employee-form" class="btn btn--primary" id="submit-btn">
      <span>Save Changes</span>
      <span class="btn__icon">💾</span>
    </button>
  `;
}

/**
 * Open edit employee modal
 */
export function openEditEmployeeModal(
  employee: Employee,
  onSubmit: (updatedEmployee: Employee) => void
): void {
  const formHTML = createEditFormHTML(employee);
  const footerHTML = createFooterHTML();

  const modal = new Modal({
    title: `Edit Employee: ${employee.firstName} ${employee.lastName}`,
    content: formHTML,
    footer: footerHTML,
    size: 'lg',
  });

  modal.open();

  // Wait for modal to be in DOM
  setTimeout(() => {
    const form = document.getElementById('edit-employee-form') as HTMLFormElement;
    const cancelBtn = document.getElementById('cancel-btn');
    const submitBtn = document.getElementById('submit-btn');

    if (!form) return;

    // Update compensation label based on type selection
    const compensationTypeSelect = form.querySelector('#compensationType') as HTMLSelectElement;
    const compensationLabel = form.querySelector('#compensationLabel');
    const compensationInput = form.querySelector('#compensationAmount') as HTMLInputElement;
    
    if (compensationTypeSelect && compensationLabel && compensationInput) {
      compensationTypeSelect.addEventListener('change', () => {
        const type = compensationTypeSelect.value;
        if (type === 'Salary') {
          compensationLabel.textContent = 'Monthly Salary (CHF)';
          compensationInput.placeholder = 'e.g., 4500';
          compensationInput.step = '100';
        } else if (type === 'Hourly') {
          compensationLabel.textContent = 'Hourly Rate (CHF)';
          compensationInput.placeholder = 'e.g., 35.50';
          compensationInput.step = '0.50';
        } else {
          compensationLabel.textContent = 'Amount (CHF)';
          compensationInput.placeholder = 'Enter amount';
          compensationInput.step = '0.01';
        }
      });
    }

    // Cancel button
    if (cancelBtn) {
      cancelBtn.addEventListener('click', () => modal.close());
    }

    // Form submission
    form.addEventListener('submit', (e) => {
      e.preventDefault();

      if (!form.checkValidity()) {
        form.reportValidity();
        return;
      }

      const formData = new FormData(form);
      const now = new Date().toISOString();

      const workLocationValue = formData.get('workLocation') as string;
      const vehicleValue = formData.get('vehicle') as string;
      const licenseNumberValue = formData.get('licenseNumber') as string;
      const licenseExpiryValue = formData.get('licenseExpiry') as string;
      const payFrequencyValue = formData.get('payFrequency') as string;
      const compensationTypeValue = formData.get('compensationType') as string;
      const compensationAmountValue = formData.get('compensationAmount') as string;

      const updatedEmployee: Employee = {
        ...employee, // Keep original ID, createdAt, etc.
        firstName: formData.get('firstName') as string,
        lastName: formData.get('lastName') as string,
        email: formData.get('email') as string,
        phone: formData.get('phone') as string,
        department: formData.get('department') as Department,
        title: formData.get('title') as string,
        status: formData.get('status') as EmployeeStatus,
        startDate: formData.get('startDate') as string,
        workLocation: workLocationValue || undefined,
        vehicle: vehicleValue || undefined,
        licenseNumber: licenseNumberValue || undefined,
        licenseExpiry: licenseExpiryValue || undefined,
        compensationType: compensationTypeValue ? (compensationTypeValue as CompensationType) : undefined,
        compensationAmount: compensationAmountValue ? parseFloat(compensationAmountValue) : undefined,
        payFrequency: payFrequencyValue ? (payFrequencyValue as PayFrequency) : undefined,
        updatedAt: now,
      };

      // Disable submit button
      if (submitBtn) {
        submitBtn.setAttribute('disabled', 'true');
        submitBtn.textContent = 'Saving...';
      }

      // Call callback
      onSubmit(updatedEmployee);

      // Close modal
      setTimeout(() => {
        modal.close();
      }, 300);
    });
  }, 150);
}

