/**
 * Main application entry point
 * Initialize router and navigation components
 */

import { router, type ExtendedRouteChangeDetail } from '@/utils/router';
import { initNav } from '@/components/nav/nav';
import { qs } from '@/utils/dom';
import { initEmployeesPage } from '@/pages/hr/employees';

/**
 * Load navigation HTML into the DOM
 * Fetches nav.html and injects it into #app container
 */
async function loadNavigation(): Promise<void> {
  try {
    const response = await fetch('/src/components/nav/nav.html');
    if (!response.ok) {
      throw new Error(`Failed to load navigation: ${response.statusText}`);
    }

    const html = await response.text();
    const appContainer = qs('#app');

    if (appContainer) {
      appContainer.innerHTML = html;
    } else {
      console.error('[Main] #app container not found');
    }
  } catch (error) {
    console.error('[Main] Error loading navigation:', error);
  }
}

/**
 * Initialize application
 * 1. Load navigation HTML
 * 2. Initialize router
 * 3. Initialize navigation component
 */
async function init(): Promise<void> {
  try {
    // Load navigation markup
    await loadNavigation();

    // Initialize router (sets up hash navigation and persistence)
    router.init();

    // Initialize navigation component (interactive behaviors)
    initNav();

    console.log('[Main] Application initialized successfully');
  } catch (error) {
    console.error('[Main] Failed to initialize application:', error);
  }
}

// Start the app when DOM is ready
if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', init);
} else {
  init();
}

/**
 * Route change handler - renders content based on active route and sub-route
 */
window.addEventListener('routechange', (e: Event) => {
  const customEvent = e as CustomEvent<ExtendedRouteChangeDetail>;
  const { route, subRoute, fullPath } = customEvent.detail;
  const mainContent = qs('#main-content');
  
  if (!mainContent) return;

  // Handle sub-routes first
  if (route === 'hr' && subRoute === 'employees') {
    initEmployeesPage(mainContent as HTMLElement);
    return;
  }

  // Handle top-level routes
  switch (route) {
    case 'dispatch':
      renderDispatch(mainContent);
      break;
    case 'hr':
      renderHR(mainContent);
      break;
    case 'fleet':
      renderFleet(mainContent);
      break;
    default:
      console.warn(`[Main] Unknown route: ${fullPath}`);
      renderDispatch(mainContent);
  }
});

/**
 * Render Dispatch section
 */
function renderDispatch(container: Element): void {
  container.innerHTML = `
    <div class="container">
      <h1>Dispatch</h1>
      <p class="text-muted">Dispatch management system coming soon.</p>
    </div>
  `;
}

/**
 * Render HR section with Time Sheet, Employees, and Salary Calculator
 */
function renderHR(container: Element): void {
  container.innerHTML = `
    <div class="container">
      <h1>Human Resources</h1>
      <p class="text-muted">Manage your workforce and payroll</p>
      
      <div class="hr-grid">
        <div class="hr-card" data-feature="timesheet">
          <div class="hr-card__content">
            <h3 class="hr-card__title">Time Sheet</h3>
            <p class="hr-card__description">Track employee hours and attendance</p>
            <button class="hr-card__action">Open Time Sheet</button>
          </div>
          <div class="hr-card__icon">⏰</div>
        </div>
        
        <div class="hr-card" data-feature="employees">
          <div class="hr-card__content">
            <h3 class="hr-card__title">Employees</h3>
            <p class="hr-card__description">Manage employee records and profiles</p>
            <button class="hr-card__action">View Employees</button>
          </div>
          <div class="hr-card__icon">👥</div>
        </div>
        
        <div class="hr-card" data-feature="salary">
          <div class="hr-card__content">
            <h3 class="hr-card__title">Salary Calculator</h3>
            <p class="hr-card__description">Calculate payroll and compensation</p>
            <button class="hr-card__action">Open Calculator</button>
          </div>
          <div class="hr-card__icon">💰</div>
        </div>
      </div>
    </div>
  `;
  
  // Add click handlers for HR feature cards
  const cards = container.querySelectorAll('.hr-card__action');
  cards.forEach((button) => {
    button.addEventListener('click', (e) => {
      const card = (e.target as HTMLElement).closest('.hr-card');
      const feature = card?.getAttribute('data-feature');
      
      if (feature === 'employees') {
        // Navigate to employees table
        window.location.hash = '#/hr/employees';
      } else {
        console.log(`Opening HR feature: ${feature}`);
        alert(`${feature} feature coming soon!`);
      }
    });
  });
}

/**
 * Render Fleet section with Maintenance and Vehicles cards
 */
function renderFleet(container: Element): void {
  container.innerHTML = `
    <div class="container">
      <h1>Fleet Management</h1>
      <p class="text-muted">Manage vehicles and maintenance schedules</p>
      
      <div class="hr-grid">
        <div class="hr-card" data-feature="maintenance">
          <div class="hr-card__content">
            <h3 class="hr-card__title">Maintenance</h3>
            <p class="hr-card__description">Track service schedules and repairs</p>
            <button class="hr-card__action">View Maintenance</button>
          </div>
          <div class="hr-card__icon">🔧</div>
        </div>
        
        <div class="hr-card" data-feature="vehicles">
          <div class="hr-card__content">
            <h3 class="hr-card__title">Vehicles</h3>
            <p class="hr-card__description">Manage fleet vehicles and assignments</p>
            <button class="hr-card__action">View Vehicles</button>
          </div>
          <div class="hr-card__icon">🚗</div>
        </div>
      </div>
    </div>
  `;
  
  // Add click handlers for Fleet feature cards
  const cards = container.querySelectorAll('.hr-card__action');
  cards.forEach((button) => {
    button.addEventListener('click', (e) => {
      const card = (e.target as HTMLElement).closest('.hr-card');
      const feature = card?.getAttribute('data-feature');
      
      console.log(`Opening Fleet feature: ${feature}`);
      alert(`${feature} feature coming soon!`);
    });
  });
}

