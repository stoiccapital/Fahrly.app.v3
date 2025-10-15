/**
 * Extended Add Employee Form
 * Comprehensive form with all employee fields organized in sections
 */

import type { Employee, EmployeeStatus, Department, PayFrequency, EmploymentType, Gender, BackgroundCheckStatus, CompensationType } from '@/types/employee';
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
 * Create comprehensive add employee form HTML with organized sections
 */
function createFormHTML(): string {
  return `
    <form id="add-employee-form" class="form form--extended">
      <!-- Section: Personal Information -->
      <div class="form__section">
        <h3 class="form__section-title">Personal Information</h3>
        
        <div class="form__row">
          <div class="form__group">
            <label for="firstName" class="form__label">First Name *</label>
            <input type="text" id="firstName" name="firstName" class="form__input" required autocomplete="given-name" />
          </div>
          
          <div class="form__group">
            <label for="lastName" class="form__label">Last Name *</label>
            <input type="text" id="lastName" name="lastName" class="form__input" required autocomplete="family-name" />
          </div>
        </div>

        <div class="form__row">
          <div class="form__group">
            <label for="dateOfBirth" class="form__label">Date of Birth</label>
            <input type="date" id="dateOfBirth" name="dateOfBirth" class="form__input" />
          </div>
          
          <div class="form__group">
            <label for="gender" class="form__label">Gender</label>
            <select id="gender" name="gender" class="form__select">
              <option value="">Select...</option>
              <option value="Male">Male</option>
              <option value="Female">Female</option>
              <option value="Other">Other</option>
              <option value="Prefer not to say">Prefer not to say</option>
            </select>
          </div>
        </div>

        <div class="form__row">
          <div class="form__group">
            <label for="nationality" class="form__label">Nationality</label>
            <input type="text" id="nationality" name="nationality" class="form__input" placeholder="e.g., Swiss, German" />
          </div>
          
          <div class="form__group">
            <label for="phone" class="form__label">Phone *</label>
            <input type="tel" id="phone" name="phone" class="form__input" required autocomplete="tel" placeholder="+41 79 123 45 67" />
          </div>
        </div>

        <div class="form__row">
          <div class="form__group">
            <label for="email" class="form__label">Email *</label>
            <input type="email" id="email" name="email" class="form__input" required autocomplete="email" placeholder="name@fahrly.ch" />
          </div>
          
          <div class="form__group">
            <label for="address" class="form__label">Address</label>
            <input type="text" id="address" name="address" class="form__input" placeholder="Street, City, ZIP" />
          </div>
        </div>
      </div>

      <!-- Section: Employment Details -->
      <div class="form__section">
        <h3 class="form__section-title">Employment Details</h3>
        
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
            <label for="title" class="form__label">Job Title *</label>
            <input type="text" id="title" name="title" class="form__input" required placeholder="e.g., Driver, Manager" />
          </div>
        </div>

        <div class="form__row">
          <div class="form__group">
            <label for="employmentType" class="form__label">Employment Type</label>
            <select id="employmentType" name="employmentType" class="form__select">
              <option value="">Select type...</option>
              <option value="Full-Time">Full-Time</option>
              <option value="Part-Time">Part-Time</option>
              <option value="Contractor">Contractor</option>
              <option value="Freelancer">Freelancer</option>
            </select>
          </div>
          
          <div class="form__group">
            <label for="status" class="form__label">Status *</label>
            <select id="status" name="status" class="form__select" required>
              <option value="Pending" selected>Pending</option>
              <option value="Active">Active</option>
              <option value="On Leave">On Leave</option>
              <option value="Terminated">Terminated</option>
            </select>
          </div>
        </div>

        <div class="form__row">
          <div class="form__group">
            <label for="startDate" class="form__label">Start Date *</label>
            <input type="date" id="startDate" name="startDate" class="form__input" required />
          </div>
          
          <div class="form__group">
            <label for="supervisor" class="form__label">Supervisor/Manager</label>
            <input type="text" id="supervisor" name="supervisor" class="form__input" placeholder="Manager name" />
          </div>
        </div>

        <div class="form__row">
          <div class="form__group">
            <label for="workLocation" class="form__label">Work Location</label>
            <input type="text" id="workLocation" name="workLocation" class="form__input" placeholder="e.g., Zurich Depot" />
          </div>
        </div>
      </div>

      <!-- Section: Fleet & Dispatch (conditional) -->
      <div class="form__section">
        <h3 class="form__section-title">Fleet & Dispatch Info</h3>
        
        <div class="form__row">
          <div class="form__group">
            <label for="vehicle" class="form__label">Vehicle Plate</label>
            <input type="text" id="vehicle" name="vehicle" class="form__input" placeholder="e.g., ZH-12345" />
          </div>
          
          <div class="form__group">
            <label for="assignedVehicleId" class="form__label">Vehicle ID</label>
            <input type="text" id="assignedVehicleId" name="assignedVehicleId" class="form__input" placeholder="Internal vehicle ID" />
          </div>
        </div>

        <div class="form__row">
          <div class="form__group">
            <label for="licenseNumber" class="form__label">License Number</label>
            <input type="text" id="licenseNumber" name="licenseNumber" class="form__input" placeholder="e.g., CH-1234567" />
          </div>
          
          <div class="form__group">
            <label for="licenseExpiry" class="form__label">License Expiry</label>
            <input type="date" id="licenseExpiry" name="licenseExpiry" class="form__input" />
          </div>
        </div>

        <div class="form__row">
          <div class="form__group">
            <label for="permitCertificationId" class="form__label">Permit/Certification ID</label>
            <input type="text" id="permitCertificationId" name="permitCertificationId" class="form__input" placeholder="Uber/taxi permit" />
          </div>
          
          <div class="form__group">
            <label for="shiftScheduleId" class="form__label">Shift Schedule ID</label>
            <input type="text" id="shiftScheduleId" name="shiftScheduleId" class="form__input" />
          </div>
        </div>
      </div>

      <!-- Section: Compensation -->
      <div class="form__section">
        <h3 class="form__section-title">Compensation & Payroll</h3>
        
        <div class="form__row">
          <div class="form__group">
            <label for="compensationType" class="form__label">Compensation Type</label>
            <select id="compensationType" name="compensationType" class="form__select">
              <option value="">Select type...</option>
              <option value="Salary">Salary Rate (Monthly)</option>
              <option value="Hourly">Hourly Rate</option>
            </select>
          </div>
          
          <div class="form__group">
            <label for="compensationAmount" class="form__label">
              <span id="compensationLabel">Amount (CHF)</span>
            </label>
            <input 
              type="number" 
              id="compensationAmount" 
              name="compensationAmount" 
              class="form__input" 
              min="0" 
              step="0.01" 
              placeholder="Enter amount" 
            />
          </div>
        </div>

        <div class="form__row">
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

        <div class="form__row">
          <div class="form__group">
            <label for="bankAccount" class="form__label">Bank Account (IBAN)</label>
            <input type="text" id="bankAccount" name="bankAccount" class="form__input" placeholder="CH93 0076 2011 6238 5295 7" />
          </div>
          
          <div class="form__group">
            <label for="taxId" class="form__label">Tax ID (AHV)</label>
            <input type="text" id="taxId" name="taxId" class="form__input" placeholder="756.XXXX.XXXX.XX" />
          </div>
        </div>

        <div class="form__row">
          <div class="form__group">
            <label for="insuranceProvider" class="form__label">Insurance Provider</label>
            <input type="text" id="insuranceProvider" name="insuranceProvider" class="form__input" />
          </div>
          
          <div class="form__group">
            <label for="bonusStructure" class="form__label">Bonus/Incentive Structure</label>
            <input type="text" id="bonusStructure" name="bonusStructure" class="form__input" />
          </div>
        </div>
      </div>

      <!-- Section: Compliance & Documents -->
      <div class="form__section">
        <h3 class="form__section-title">Compliance & Documents</h3>
        
        <div class="form__row">
          <div class="form__group">
            <label for="backgroundCheckStatus" class="form__label">Background Check</label>
            <select id="backgroundCheckStatus" name="backgroundCheckStatus" class="form__select">
              <option value="">Select status...</option>
              <option value="Pending">Pending</option>
              <option value="Clear">Clear</option>
              <option value="Failed">Failed</option>
              <option value="Not Required">Not Required</option>
            </select>
          </div>
          
          <div class="form__group">
            <label for="workPermitExpiry" class="form__label">Work Permit Expiry</label>
            <input type="date" id="workPermitExpiry" name="workPermitExpiry" class="form__input" />
          </div>
        </div>

        <div class="form__row">
          <div class="form__group">
            <label for="medicalCheckDate" class="form__label">Medical Check Date</label>
            <input type="date" id="medicalCheckDate" name="medicalCheckDate" class="form__input" />
          </div>
          
          <div class="form__group">
            <label for="contractFileUrl" class="form__label">Contract File URL</label>
            <input type="url" id="contractFileUrl" name="contractFileUrl" class="form__input" placeholder="https://..." />
          </div>
        </div>

        <div class="form__row">
          <div class="form__group">
            <label for="idPassportCopyUrl" class="form__label">ID/Passport Copy URL</label>
            <input type="url" id="idPassportCopyUrl" name="idPassportCopyUrl" class="form__input" placeholder="https://..." />
          </div>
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
 * Open add employee modal with extended form
 */
export function openAddEmployeeModalExtended(onSubmit: (employee: Employee) => void): void {
  const formHTML = createFormHTML();
  const footerHTML = createFooterHTML();

  const modal = new Modal({
    title: 'Add New Employee',
    content: formHTML,
    footer: footerHTML,
    size: 'xl', // Extra large for comprehensive form
  });

  modal.open();

  // Wait for modal to be in DOM
  setTimeout(() => {
    const form = document.getElementById('add-employee-form') as HTMLFormElement;
    const cancelBtn = document.getElementById('cancel-btn');

    if (!form) return;

    // Set default start date to today
    const startDateInput = form.querySelector('#startDate') as HTMLInputElement;
    if (startDateInput) {
      const today = new Date().toISOString().split('T')[0] || '';
      startDateInput.value = today;
    }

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

      // Helper to get optional string value
      const getOptionalString = (key: string): string | undefined => {
        const value = formData.get(key) as string;
        return value?.trim() || undefined;
      };

      const employee: Employee = {
        // Core Identity
        id: generateEmployeeId(),
        firstName: formData.get('firstName') as string,
        lastName: formData.get('lastName') as string,
        dateOfBirth: getOptionalString('dateOfBirth'),
        nationality: getOptionalString('nationality'),
        gender: getOptionalString('gender') as Gender | undefined,
        phone: formData.get('phone') as string,
        email: formData.get('email') as string,
        address: getOptionalString('address'),
        
        // Employment
        title: formData.get('title') as string,
        department: formData.get('department') as Department,
        employmentType: getOptionalString('employmentType') as EmploymentType | undefined,
        startDate: formData.get('startDate') as string,
        status: formData.get('status') as EmployeeStatus,
        supervisor: getOptionalString('supervisor'),
        workLocation: getOptionalString('workLocation'),
        
        // Fleet & Dispatch
        vehicle: getOptionalString('vehicle'),
        assignedVehicleId: getOptionalString('assignedVehicleId'),
        licenseNumber: getOptionalString('licenseNumber'),
        licenseExpiry: getOptionalString('licenseExpiry'),
        permitCertificationId: getOptionalString('permitCertificationId'),
        shiftScheduleId: getOptionalString('shiftScheduleId'),
        
        // Compensation
        compensationType: getOptionalString('compensationType') as CompensationType | undefined,
        compensationAmount: formData.get('compensationAmount') ? parseFloat(formData.get('compensationAmount') as string) : undefined,
        payFrequency: getOptionalString('payFrequency') as PayFrequency | undefined,
        bankAccount: getOptionalString('bankAccount'),
        taxId: getOptionalString('taxId'),
        insuranceProvider: getOptionalString('insuranceProvider'),
        bonusStructure: getOptionalString('bonusStructure'),
        
        // Compliance
        backgroundCheckStatus: getOptionalString('backgroundCheckStatus') as BackgroundCheckStatus | undefined,
        workPermitExpiry: getOptionalString('workPermitExpiry'),
        medicalCheckDate: getOptionalString('medicalCheckDate'),
        contractFileUrl: getOptionalString('contractFileUrl'),
        idPassportCopyUrl: getOptionalString('idPassportCopyUrl'),
        
        // System
        createdAt: now,
        updatedAt: now,
      };

      // Call callback
      onSubmit(employee);

      // Close modal
      setTimeout(() => {
        modal.close();
      }, 300);
    });
  }, 150);
}

