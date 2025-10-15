/**
 * Add Employee Form
 * Form for creating new employee records
 */

import type { Employee, EmployeeStatus, Department, PayFrequency } from '@/types/employee';
import { Modal } from './modal';

/**
 * Generate unique employee ID
 */
function generateEmployeeId(): string {
  const timestamp = Date.now();
  const random = Math.floor(Math.random() * 1000);
  return `emp-${timestamp}-${random}`;
}

/**
 * Create add employee form HTML
 */
function createFormHTML(): string {
  return `
    <form id="add-employee-form" class="form">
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
            placeholder="name@fahrly.ch"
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
            placeholder="+41 79 123 45 67"
          />
        </div>
      </div>

      <div class="form__row">
        <div class="form__group">
          <label for="department" class="form__label">Department *</label>
          <select id="department" name="department" class="form__select" required>
            <option value="">Select department...</option>
            <option value="Dispatch">Dispatch</option>
            <option value="HR">HR</option>
            <option value="Fleet">Fleet</option>
            <option value="Admin">Admin</option>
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
            placeholder="e.g., Driver, Manager"
          />
        </div>
      </div>

      <div class="form__row">
        <div class="form__group">
          <label for="status" class="form__label">Status *</label>
          <select id="status" name="status" class="form__select" required>
            <option value="">Select status...</option>
            <option value="Pending" selected>Pending</option>
            <option value="Active">Active</option>
            <option value="On Leave">On Leave</option>
            <option value="Terminated">Terminated</option>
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
            placeholder="e.g., Zurich Depot"
          />
        </div>
        
        <div class="form__group">
          <label for="vehicle" class="form__label">Vehicle</label>
          <input 
            type="text" 
            id="vehicle" 
            name="vehicle" 
            class="form__input"
            placeholder="e.g., ZH-12345"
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
            placeholder="e.g., CH-1234567"
          />
        </div>
        
        <div class="form__group">
          <label for="licenseExpiry" class="form__label">License Expiry</label>
          <input 
            type="date" 
            id="licenseExpiry" 
            name="licenseExpiry" 
            class="form__input"
          />
        </div>
      </div>

      <div class="form__row">
        <div class="form__group">
          <label for="salaryRate" class="form__label">Salary Rate (CHF)</label>
          <input 
            type="number" 
            id="salaryRate" 
            name="salaryRate" 
            class="form__input"
            min="0"
            step="100"
            placeholder="e.g., 4500"
          />
        </div>
        
        <div class="form__group">
          <label for="payFrequency" class="form__label">Pay Frequency</label>
          <select id="payFrequency" name="payFrequency" class="form__select">
            <option value="">Select frequency...</option>
            <option value="Monthly">Monthly</option>
            <option value="Weekly">Weekly</option>
            <option value="Per Trip">Per Trip</option>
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
    <button type="submit" form="add-employee-form" class="btn btn--primary" id="submit-btn">
      <span>Add Employee</span>
      <span class="btn__icon">➕</span>
    </button>
  `;
}

/**
 * Open add employee modal
 */
export function openAddEmployeeModal(onSubmit: (employee: Employee) => void): void {
  const formHTML = createFormHTML();
  const footerHTML = createFooterHTML();

  const modal = new Modal({
    title: 'Add New Employee',
    content: formHTML,
    footer: footerHTML,
    size: 'lg',
  });

  modal.open();

  // Wait for modal to be in DOM
  setTimeout(() => {
    const form = document.getElementById('add-employee-form') as HTMLFormElement;
    const cancelBtn = document.getElementById('cancel-btn');
    const submitBtn = document.getElementById('submit-btn');

    if (!form) return;

    // Set default start date to today
    const startDateInput = form.querySelector('#startDate') as HTMLInputElement;
    if (startDateInput) {
      const today = new Date().toISOString().split('T')[0] || '';
      startDateInput.value = today;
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
      const salaryRateValue = formData.get('salaryRate') as string;
      const payFrequencyValue = formData.get('payFrequency') as string;

      const employee: Employee = {
        id: generateEmployeeId(),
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
        salaryRate: salaryRateValue ? parseFloat(salaryRateValue) : undefined,
        payFrequency: payFrequencyValue ? (payFrequencyValue as PayFrequency) : undefined,
        createdAt: now,
        updatedAt: now,
      };

      // Disable submit button
      if (submitBtn) {
        submitBtn.setAttribute('disabled', 'true');
        submitBtn.textContent = 'Adding...';
      }

      // Call callback
      onSubmit(employee);

      // Close modal
      setTimeout(() => {
        modal.close();
      }, 300);
    });
  }, 150);
}

