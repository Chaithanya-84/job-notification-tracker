/**
 * KodNest Premium Build System - Simple Client-Side Router
 * 
 * Handles navigation and route rendering.
 */

// Detect base path when app is served from subdirectory (e.g. /kodnest_job/)
function getBasePath() {
  const script = document.currentScript || document.querySelector('script[src*="router.js"]');
  if (script && script.src) {
    try {
      const url = new URL(script.src);
      const path = url.pathname;
      const base = path.replace(/\/js\/router\.js.*$/, '') || '/';
      return base === '/' ? '' : base;
    } catch (e) {}
  }
  return '';
}
const BASE_PATH = getBasePath();

// Route configuration
const routes = {
  '/': {
    title: 'Job Notification Tracker',
    template: `
      <div class="landing-page">
        <div class="landing-page__content">
          <h1 class="landing-page__headline">Stop Missing The Right Jobs.</h1>
          <p class="landing-page__subtext">Precision-matched job discovery delivered daily at 9AM.</p>
          <div class="landing-page__cta">
            <button class="btn btn--primary landing-page__button" data-route="/settings">Start Tracking</button>
          </div>
        </div>
      </div>
    `
  },
  '/dashboard': {
    title: 'Dashboard',
    template: null, // Will be rendered dynamically
    render: () => {
      const locations = jobManager.getUniqueLocations();
      const sources = jobManager.getUniqueSources();
      const filteredJobs = jobManager.getFilteredJobs();
      const showMatchesOnly = jobManager.filters.showMatchesOnly;
      
      // Recalculate match scores if preferences changed
      jobManager.calculateMatchScores();
      
      if (filteredJobs.length === 0 && jobManager.filters.showMatchesOnly) {
        return `
          <div class="page">
            <div class="page__header">
              <h1 class="page__title">Dashboard</h1>
            </div>
            ${JobRenderer.renderFilterBar(locations, sources, showMatchesOnly, jobManager.filters.status)}
            <div class="empty-state">
              <p class="empty-state__message">No roles match your criteria. Adjust filters or lower threshold.</p>
            </div>
          </div>
        `;
      }
      
      return `
        <div class="page">
          <div class="page__header">
            <h1 class="page__title">Dashboard</h1>
          </div>
          ${JobRenderer.renderFilterBar(locations, sources, showMatchesOnly)}
          ${JobRenderer.renderJobsGrid(filteredJobs, jobManager.savedJobIds, jobManager.matchScores)}
        </div>
      `;
    }
  },
  '/saved': {
    title: 'Saved',
    template: null, // Will be rendered dynamically
    render: () => {
      const savedJobs = jobManager.getSavedJobs();
      
      // Recalculate match scores
      jobManager.calculateMatchScores();
      
      if (savedJobs.length === 0) {
        return `
          <div class="page">
            <div class="page__header">
              <h1 class="page__title">Saved</h1>
            </div>
            <div class="empty-state">
              <p class="empty-state__message">No saved jobs yet.</p>
            </div>
          </div>
        `;
      }
      
      return `
        <div class="page">
          <div class="page__header">
            <h1 class="page__title">Saved</h1>
          </div>
          ${JobRenderer.renderJobsGrid(savedJobs, jobManager.savedJobIds, jobManager.matchScores)}
        </div>
      `;
    }
  },
  '/digest': {
    title: 'Digest',
    template: null,
    render: () => {
      try {
        const hasPreferences = preferencesManager.hasPreferences();
        let digest = null;

        // Check if digest exists for today
        if (digestManager.hasDigestForToday()) {
          digest = digestManager.loadDigest();
          // Validate digest structure
          if (digest && (!digest.jobs || !Array.isArray(digest.jobs))) {
            // Invalid digest structure, treat as no digest
            digest = null;
          }
        }
        // Don't auto-generate - let user click button

        return DigestRenderer.renderDigestPage(digest, hasPreferences);
      } catch (e) {
        console.error('Error rendering digest page:', e);
        return `
          <div class="page">
            <div class="page__header">
              <h1 class="page__title">Digest</h1>
            </div>
            <div class="empty-state">
              <p class="empty-state__message">Error loading digest. Please try generating a new one.</p>
            </div>
            <div class="digest-actions">
              <button class="btn btn--primary" id="generate-digest">Generate Today's 9AM Digest (Simulated)</button>
            </div>
          </div>
        `;
      }
    }
  },
  '/settings': {
    title: 'Settings',
    template: null,
    render: () => {
      const prefs = preferencesManager.loadPreferences();
      const locations = jobManager.getUniqueLocations();
      
      return `
        <div class="page">
          <div class="page__header">
            <h1 class="page__title">Settings</h1>
            <p class="page__subtext">Configure your job preferences to receive personalized matches.</p>
          </div>
          <div class="settings-form">
            <form id="preferences-form">
              <div class="form-group">
                <label for="role-keywords" class="form-label">Role Keywords</label>
                <input type="text" id="role-keywords" class="input" placeholder="e.g., Software Engineer, Product Manager" value="${prefs.roleKeywords || ''}">
                <small class="form-hint">Comma-separated keywords that appear in job titles</small>
              </div>
              
              <div class="form-group">
                <label for="preferred-locations" class="form-label">Preferred Locations</label>
                <select id="preferred-locations" class="input" multiple size="5">
                  ${locations.map(loc => `<option value="${loc}" ${prefs.preferredLocations.includes(loc) ? 'selected' : ''}>${loc}</option>`).join('')}
                </select>
                <small class="form-hint">Hold Ctrl/Cmd to select multiple locations</small>
              </div>
              
              <div class="form-group">
                <label class="form-label">Preferred Mode</label>
                <div class="checkbox-group">
                  <label class="checkbox-label">
                    <input type="checkbox" name="preferred-mode" value="Remote" ${prefs.preferredMode.includes('Remote') ? 'checked' : ''}>
                    Remote
                  </label>
                  <label class="checkbox-label">
                    <input type="checkbox" name="preferred-mode" value="Hybrid" ${prefs.preferredMode.includes('Hybrid') ? 'checked' : ''}>
                    Hybrid
                  </label>
                  <label class="checkbox-label">
                    <input type="checkbox" name="preferred-mode" value="Onsite" ${prefs.preferredMode.includes('Onsite') ? 'checked' : ''}>
                    Onsite
                  </label>
                </div>
              </div>
              
              <div class="form-group">
                <label for="experience-level" class="form-label">Experience Level</label>
                <select id="experience-level" class="input">
                  <option value="">Select experience level</option>
                  <option value="Fresher" ${prefs.experienceLevel === 'Fresher' ? 'selected' : ''}>Fresher</option>
                  <option value="0-1" ${prefs.experienceLevel === '0-1' ? 'selected' : ''}>0-1 years</option>
                  <option value="1-3" ${prefs.experienceLevel === '1-3' ? 'selected' : ''}>1-3 years</option>
                  <option value="3-5" ${prefs.experienceLevel === '3-5' ? 'selected' : ''}>3-5 years</option>
                </select>
              </div>
              
              <div class="form-group">
                <label for="skills" class="form-label">Skills</label>
                <input type="text" id="skills" class="input" placeholder="e.g., React, Python, AWS" value="${prefs.skills || ''}">
                <small class="form-hint">Comma-separated skills you want to match</small>
              </div>
              
              <div class="form-group">
                <label for="min-match-score" class="form-label">Minimum Match Score: <span id="min-match-score-value">${prefs.minMatchScore || 40}</span></label>
                <input type="range" id="min-match-score" class="slider" min="0" max="100" value="${prefs.minMatchScore || 40}">
                <small class="form-hint">Only show jobs above this match score</small>
              </div>
              
              <div class="form-actions">
                <button type="submit" class="btn btn--primary">Save Preferences</button>
              </div>
            </form>
          </div>
        </div>
      `;
    }
  },
  '/proof': {
    title: 'Proof',
    template: `
      <div class="page">
        <div class="page__header">
          <h1 class="page__title">Proof</h1>
        </div>
        <div class="empty-state">
          <p class="empty-state__message">Artifact collection placeholder.</p>
        </div>
      </div>
    `
  },
  '/jt/07-test': {
    title: 'Test Checklist',
    template: null,
    render: () => {
      const testItems = testChecklistManager.getTestItems();
      const passedCount = testChecklistManager.getPassedCount();
      const totalTests = testChecklistManager.testItems.length;
      const allPassed = testChecklistManager.getAllTestsPassed();
      
      return `
        <div class="page">
          <div class="page__header">
            <h1 class="page__title">Test Checklist</h1>
          </div>
          
          <div class="test-summary">
            <div class="test-summary__stats">
              <span class="test-summary__label">Tests Passed:</span>
              <span class="test-summary__count ${allPassed ? 'test-summary__count--all-passed' : ''}">${passedCount} / ${totalTests}</span>
            </div>
            ${!allPassed ? `
              <div class="test-summary__warning">
                <span class="test-summary__warning-icon">⚠</span>
                <span class="test-summary__warning-text">Resolve all issues before shipping.</span>
              </div>
            ` : `
              <div class="test-summary__success">
                <span class="test-summary__success-icon">✓</span>
                <span class="test-summary__success-text">All tests passed. Ready to ship!</span>
              </div>
            `}
          </div>
          
          <div class="test-checklist">
            ${testItems.map((item, index) => `
              <div class="test-item">
                <label class="test-item__label">
                  <input 
                    type="checkbox" 
                    class="test-item__checkbox" 
                    data-test-id="${item.id}"
                    ${item.passed ? 'checked' : ''}
                  >
                  <span class="test-item__text">${item.label}</span>
                </label>
                <div class="test-item__tooltip" title="${item.tooltip}">
                  <span class="test-item__tooltip-icon">ℹ</span>
                </div>
              </div>
            `).join('')}
          </div>
          
          <div class="test-actions">
            <button class="btn btn--secondary" id="reset-test-status">Reset Test Status</button>
            ${allPassed ? `
              <a href="#/jt/08-ship" class="btn btn--primary" data-route="/jt/08-ship">Proceed to Ship</a>
            ` : `
              <button class="btn btn--primary btn--disabled" disabled>Complete all tests to ship</button>
            `}
          </div>
        </div>
      `;
    }
  },
  '/jt/proof': {
    title: 'Final Proof',
    template: null,
    render: () => {
      const stepStatus = proofManager.getStepStatus();
      const links = proofManager.getLinks();
      const shipStatus = proofManager.getShipStatus();
      const lovableValid = !links.lovable || proofManager.isValidUrl(links.lovable);
      const githubValid = !links.github || proofManager.isValidUrl(links.github);
      const deployedValid = !links.deployed || proofManager.isValidUrl(links.deployed);

      return `
        <div class="page">
          <div class="page__header">
            <h1 class="page__title">Project 1 — Job Notification Tracker</h1>
            <p class="proof-status-badge proof-status-badge--${shipStatus.toLowerCase().replace(' ', '-')}">${shipStatus}</p>
          </div>
          
          <section class="proof-section">
            <h2 class="proof-section__title">A) Step Completion Summary</h2>
            <div class="proof-steps">
              ${stepStatus.map((step, i) => `
                <div class="proof-step">
                  <span class="proof-step__status">${step.completed ? '✓' : '○'}</span>
                  <span class="proof-step__label">${i + 1}. ${step.label}</span>
                  <span class="proof-step__badge ${step.completed ? 'proof-step__badge--completed' : 'proof-step__badge--pending'}">
                    ${step.completed ? 'Completed' : 'Pending'}
                  </span>
                </div>
              `).join('')}
            </div>
          </section>
          
          <section class="proof-section">
            <h2 class="proof-section__title">B) Artifact Collection Inputs</h2>
            <div class="proof-inputs">
              <div class="proof-input-group">
                <label for="proof-lovable" class="proof-input__label">Lovable Project Link</label>
                <input type="url" id="proof-lovable" class="proof-input ${!lovableValid ? 'proof-input--error' : ''}" 
                       placeholder="https://..." value="${links.lovable || ''}">
                ${!lovableValid ? '<span class="proof-input__error">Enter a valid URL</span>' : ''}
              </div>
              <div class="proof-input-group">
                <label for="proof-github" class="proof-input__label">GitHub Repository Link</label>
                <input type="url" id="proof-github" class="proof-input ${!githubValid ? 'proof-input--error' : ''}" 
                       placeholder="https://github.com/..." value="${links.github || ''}">
                ${!githubValid ? '<span class="proof-input__error">Enter a valid URL</span>' : ''}
              </div>
              <div class="proof-input-group">
                <label for="proof-deployed" class="proof-input__label">Deployed URL (Vercel or equivalent)</label>
                <input type="url" id="proof-deployed" class="proof-input ${!deployedValid ? 'proof-input--error' : ''}" 
                       placeholder="https://..." value="${links.deployed || ''}">
                ${!deployedValid ? '<span class="proof-input__error">Enter a valid URL</span>' : ''}
              </div>
            </div>
          </section>
          
          <div class="proof-actions">
            <button class="btn btn--primary" id="copy-final-submission">Copy Final Submission</button>
            <a href="#/jt/08-ship" class="btn btn--secondary" data-route="/jt/08-ship">Go to Ship</a>
          </div>
        </div>
      `;
    }
  },
  '/jt/08-ship': {
    title: 'Ship',
    template: null,
    render: () => {
      const allTestsPassed = testChecklistManager.getAllTestsPassed();
      const allLinksProvided = proofManager.getAllLinksProvided();
      const canShip = proofManager.canShip();
      const shipStatus = proofManager.getShipStatus();

      if (!canShip) {
        const missing = [];
        if (!allTestsPassed) missing.push('All 10 test checklist items');
        if (!allLinksProvided) missing.push('All 3 artifact links (Lovable, GitHub, Deployed)');
        return `
          <div class="page">
            <div class="page__header">
              <h1 class="page__title">Ship Locked</h1>
              <p class="proof-status-badge proof-status-badge--${shipStatus.toLowerCase().replace(' ', '-')}">${shipStatus}</p>
            </div>
            <div class="empty-state">
              <p class="empty-state__message">Complete all requirements before shipping:</p>
              <ul class="proof-missing-list">
                ${missing.map(m => `<li>${m}</li>`).join('')}
              </ul>
              <div class="empty-state__action">
                <a href="#/jt/07-test" class="btn btn--secondary" data-route="/jt/07-test">Test Checklist</a>
                <a href="#/jt/proof" class="btn btn--primary" data-route="/jt/proof">Final Proof</a>
              </div>
            </div>
          </div>
        `;
      }
      
      return `
        <div class="page">
          <div class="page__header">
            <h1 class="page__title">Ship</h1>
            <p class="proof-status-badge proof-status-badge--shipped">Shipped</p>
          </div>
          <div class="ship-content">
            <div class="ship-success">
              <div class="ship-success__icon">✓</div>
              <h2 class="ship-success__title">Project 1 Shipped Successfully.</h2>
              <p class="ship-success__message">Your application is ready to ship.</p>
            </div>
          </div>
        </div>
      `;
    }
  }
};

// Router class
class Router {
  constructor() {
    this.currentRoute = '/';
    this.init();
  }

  init() {
    // Load jobs data
    if (typeof jobsData !== 'undefined') {
      jobManager.loadJobs(jobsData);
    }
    
    // Set preferences for match scorer
    matchScorer.setPreferences(preferencesManager.loadPreferences());
    
    // Handle initial route
    this.handleRoute();
    
    // Handle browser back/forward and hash changes
    window.addEventListener('popstate', () => this.handleRoute());
    window.addEventListener('hashchange', () => this.handleRoute());

    // Handle link clicks
    document.addEventListener('click', (e) => {
      const link = e.target.closest('.main-nav__link');
      if (link) {
        e.preventDefault();
        const route = (link.getAttribute('data-route') || link.getAttribute('href') || '/').replace(/^#+/, '') || '/';
        this.navigate(route);
        return;
      }
      
      // Handle CTA button clicks
      const ctaButton = e.target.closest('[data-route]');
      if (ctaButton && ctaButton.classList.contains('btn')) {
        e.preventDefault();
        let route = ctaButton.getAttribute('data-route') || '/';
        route = String(route).replace(/^#/, '') || '/';
        this.navigate(route);
      }
      
      // Handle job card actions
      const actionBtn = e.target.closest('[data-action]');
      if (actionBtn) {
        this.handleJobAction(actionBtn);
      }
      
      // Handle digest actions
      if (e.target.id === 'generate-digest' || e.target.id === 'regenerate-digest') {
        this.handleGenerateDigest();
      }
      if (e.target.id === 'copy-digest') {
        this.handleCopyDigest();
      }
      
      // Handle test checklist actions
      if (e.target.id === 'reset-test-status') {
        if (confirm('Reset all test status? This will uncheck all tests.')) {
          testChecklistManager.resetTestStatus();
          this.handleRoute(); // Re-render to update UI
        }
      }
      
      // Handle test checkbox changes
      if (e.target.classList.contains('test-item__checkbox')) {
        const testId = e.target.getAttribute('data-test-id');
        const passed = e.target.checked;
        testChecklistManager.setTestStatus(testId, passed);
        this.handleRoute(); // Re-render to update summary
      }
      
      // Handle copy final submission
      if (e.target.id === 'copy-final-submission') {
        this.handleCopyFinalSubmission();
      }
      
      // Handle modal close
      if (e.target.id === 'modal-close' || e.target.classList.contains('modal-overlay')) {
        this.closeModal();
        return;
      }
      
      // Handle status changes
      if (e.target.hasAttribute('data-action') && e.target.getAttribute('data-action') === 'set-status') {
        const jobId = e.target.getAttribute('data-job-id');
        const status = e.target.getAttribute('data-status');
        if (jobId && status) {
          this.handleStatusChange(parseInt(jobId), status);
        }
        return;
      }
      
      // Handle modal actions (save/unsave/apply from modal)
      if (e.target.closest('.modal') && e.target.hasAttribute('data-action')) {
        const action = e.target.getAttribute('data-action');
        this.handleJobAction(e.target);
        
        // Update modal button text if save/unsave
        if (action === 'save' || action === 'unsave') {
          const jobId = e.target.getAttribute('data-job-id');
          if (jobId) {
            const isSaved = jobManager.isSaved(parseInt(jobId));
            e.target.textContent = isSaved ? 'Unsave' : 'Save';
            e.target.setAttribute('data-action', isSaved ? 'unsave' : 'save');
          }
        }
      }
    });

    // Handle filter changes
    document.addEventListener('input', (e) => {
      if (e.target.id && e.target.id.startsWith('filter-')) {
        this.handleFilterChange();
      }
      if (e.target.id === 'min-match-score') {
        const value = e.target.value;
        const display = document.getElementById('min-match-score-value');
        if (display) display.textContent = value;
      }
    });

    document.addEventListener('change', (e) => {
      if (e.target.id && e.target.id.startsWith('filter-')) {
        this.handleFilterChange();
      }
      if (e.target.id === 'show-matches-only') {
        this.handleFilterChange();
      }
    });

    document.addEventListener('blur', (e) => {
      const onProof = (window.location.hash || '').replace(/^#/, '') === '/jt/proof' || window.location.pathname === '/jt/proof';
      if (e.target.id === 'proof-lovable') {
        proofManager.setLink('lovable', e.target.value.trim());
        if (onProof) this.handleRoute();
      }
      if (e.target.id === 'proof-github') {
        proofManager.setLink('github', e.target.value.trim());
        if (onProof) this.handleRoute();
      }
      if (e.target.id === 'proof-deployed') {
        proofManager.setLink('deployed', e.target.value.trim());
        if (onProof) this.handleRoute();
      }
    }, true);

    // Handle settings form submission
    document.addEventListener('submit', (e) => {
      if (e.target.id === 'preferences-form') {
        e.preventDefault();
        this.handlePreferencesSave();
      }
    });

    // Handle mobile menu toggle
    const navToggle = document.getElementById('navToggle');
    const navMenu = document.getElementById('navMenu');
    
    if (navToggle && navMenu) {
      navToggle.addEventListener('click', () => {
        const isExpanded = navToggle.getAttribute('aria-expanded') === 'true';
        navToggle.setAttribute('aria-expanded', !isExpanded);
        navMenu.setAttribute('aria-expanded', !isExpanded);
      });
    }
  }

  handleJobAction(button) {
    const action = button.getAttribute('data-action');
    const jobId = button.getAttribute('data-job-id');
    const jobUrl = button.getAttribute('data-job-url');

    if (action === 'view' && jobId) {
      const job = jobManager.getJobById(jobId);
      if (job) {
        this.showJobModal(job);
      }
    } else if (action === 'save' && jobId) {
      jobManager.saveJob(parseInt(jobId));
      this.handleRoute(); // Re-render to update save status
    } else if (action === 'unsave' && jobId) {
      jobManager.unsaveJob(parseInt(jobId));
      this.handleRoute(); // Re-render to update save status
    } else if (action === 'apply' && jobUrl) {
      window.open(jobUrl, '_blank');
    }
  }

  showJobModal(job) {
    const isSaved = jobManager.isSaved(job.id);
    const modalHtml = JobRenderer.renderJobModal(job, isSaved);
    document.body.insertAdjacentHTML('beforeend', modalHtml);
  }

  closeModal() {
    const modal = document.getElementById('job-modal-overlay');
    if (modal) {
      modal.remove();
    }
  }

  handleFilterChange() {
    const filters = {
      keyword: document.getElementById('filter-keyword')?.value || '',
      location: document.getElementById('filter-location')?.value || '',
      mode: document.getElementById('filter-mode')?.value || '',
      experience: document.getElementById('filter-experience')?.value || '',
      source: document.getElementById('filter-source')?.value || '',
      status: document.getElementById('filter-status')?.value || 'All',
      sort: document.getElementById('filter-sort')?.value || 'latest',
      showMatchesOnly: document.getElementById('show-matches-only')?.checked || false
    };
    
    jobManager.setFilters(filters);
    
    // Re-render dashboard if we're on it
    if (window.location.pathname === '/dashboard') {
      this.handleRoute();
    }
  }

  handleStatusChange(jobId, status) {
    if (statusManager.setStatus(jobId, status)) {
      // Show toast notification
      this.showToast(`Status updated: ${status}`);
      
      // Re-render current page to update status badges
      this.handleRoute();
      
      // If modal is open, update it
      const modal = document.getElementById('job-modal-overlay');
      if (modal) {
        const job = jobManager.getJobById(jobId);
        if (job) {
          const isSaved = jobManager.isSaved(jobId);
          const newModalHtml = JobRenderer.renderJobModal(job, isSaved);
          modal.outerHTML = newModalHtml;
        }
      }
    } else {
      alert('Error updating status. Please try again.');
    }
  }

  showToast(message) {
    // Remove existing toast if any
    const existingToast = document.getElementById('toast-notification');
    if (existingToast) {
      existingToast.remove();
    }
    
    // Create toast element
    const toast = document.createElement('div');
    toast.id = 'toast-notification';
    toast.className = 'toast';
    toast.textContent = message;
    document.body.appendChild(toast);
    
    // Trigger animation
    setTimeout(() => {
      toast.classList.add('toast--show');
    }, 10);
    
    // Remove after 3 seconds
    setTimeout(() => {
      toast.classList.remove('toast--show');
      setTimeout(() => {
        toast.remove();
      }, 300);
    }, 3000);
  }

  handlePreferencesSave() {
    const roleKeywords = document.getElementById('role-keywords')?.value || '';
    const preferredLocationsEl = document.getElementById('preferred-locations');
    const preferredLocations = Array.from(preferredLocationsEl?.selectedOptions || [])
      .map(option => option.value);
    const preferredModeCheckboxes = document.querySelectorAll('input[name="preferred-mode"]:checked');
    const preferredMode = Array.from(preferredModeCheckboxes).map(cb => cb.value);
    const experienceLevel = document.getElementById('experience-level')?.value || '';
    const skills = document.getElementById('skills')?.value || '';
    const minMatchScore = parseInt(document.getElementById('min-match-score')?.value || 40);

    const preferences = {
      roleKeywords,
      preferredLocations,
      preferredMode,
      experienceLevel,
      skills,
      minMatchScore
    };

    if (preferencesManager.savePreferences(preferences)) {
      // Recalculate match scores
      jobManager.calculateMatchScores();
      
      // Show success message
      alert('Preferences saved successfully!');
      
      // Navigate to dashboard to see matches
      this.navigate('/dashboard');
    } else {
      alert('Error saving preferences. Please try again.');
    }
  }

  navigate(path) {
    path = String(path || '/').replace(/^#+/, '').trim() || '/';
    
    // Check if route is locked (ship route)
    if (path === '/jt/08-ship' && !proofManager.canShip()) {
      if (!testChecklistManager.getAllTestsPassed()) path = '/jt/07-test';
      else path = '/jt/proof';
    }
    
    // Normalize path
    if (path === '') path = '/';
    if (path === '/') {
      this.currentRoute = '/';
    } else {
      this.currentRoute = path.startsWith('/') ? path : '/' + path;
    }

    // Update URL - use hash-based routing for reliability (works with file:// and any server config)
    window.location.hash = this.currentRoute;
    
    // Close mobile menu if open
    this.closeMobileMenu();
    
    // Render route
    this.handleRoute();
  }

  closeMobileMenu() {
    const navToggle = document.getElementById('navToggle');
    const navMenu = document.getElementById('navMenu');
    
    if (navToggle && navMenu) {
      navToggle.setAttribute('aria-expanded', 'false');
      navMenu.setAttribute('aria-expanded', 'false');
    }
  }

  handleRoute() {
    // Get path: prefer hash (#/jt/proof) for reliability, then pathname
    let path = (window.location.hash && window.location.hash.length > 1) 
      ? window.location.hash.slice(1) 
      : (window.location.pathname || '/');
    path = path.replace(/^#+/, '').trim();
    if (BASE_PATH && path.startsWith(BASE_PATH)) path = path.slice(BASE_PATH.length) || '/';
    path = (path.replace(/\/+$/, '') || '/');
    if (path && !path.startsWith('/')) path = '/' + path;
    // Match route
    let route = routes[path];
    if (!route) {
      for (const rp of Object.keys(routes).filter(k => k !== '/').sort((a, b) => b.length - a.length)) {
        if (path === rp || path.endsWith(rp)) { path = rp; route = routes[rp]; break; }
      }
    }
    if (!route) route = routes['/'];

    // Update page title
    document.title = `${route.title} - Job Notification Tracker`;

    // Render content
    const appContent = document.getElementById('appContent');
    if (appContent) {
      try {
        // Use render function if available, otherwise use template
        if (route.render) {
          appContent.innerHTML = route.render();
        } else {
          appContent.innerHTML = route.template;
        }
      } catch (err) {
        console.error('Route render error:', path, err);
      }
      
      // Restore filter values if on dashboard
      if (path === '/dashboard') {
        this.restoreFilters();
      }
    }

    // Update active navigation link
    this.updateActiveLink(path);
  }

  restoreFilters() {
    const filters = jobManager.filters;
    const keywordEl = document.getElementById('filter-keyword');
    const locationEl = document.getElementById('filter-location');
    const modeEl = document.getElementById('filter-mode');
    const experienceEl = document.getElementById('filter-experience');
    const sourceEl = document.getElementById('filter-source');
    const statusEl = document.getElementById('filter-status');
    const sortEl = document.getElementById('filter-sort');
    const showMatchesOnlyEl = document.getElementById('show-matches-only');
    
    if (keywordEl) keywordEl.value = filters.keyword || '';
    if (statusEl) statusEl.value = filters.status || 'All';
    if (locationEl) locationEl.value = filters.location || '';
    if (modeEl) modeEl.value = filters.mode || '';
    if (experienceEl) experienceEl.value = filters.experience || '';
    if (sourceEl) sourceEl.value = filters.source || '';
    if (sortEl) sortEl.value = filters.sort || 'latest';
    if (showMatchesOnlyEl) showMatchesOnlyEl.checked = filters.showMatchesOnly || false;
  }

  handleGenerateDigest() {
    if (!preferencesManager.hasPreferences()) {
      alert('Please set your preferences first.');
      this.navigate('/settings');
      return;
    }

    // Ensure jobs are loaded
    if (!jobManager.jobs || jobManager.jobs.length === 0) {
      if (typeof jobsData !== 'undefined') {
        jobManager.loadJobs(jobsData);
      } else {
        alert('Jobs data not loaded. Please refresh the page.');
        return;
      }
    }

    // Recalculate match scores
    jobManager.calculateMatchScores();
    
    // Generate digest
    const digest = digestManager.generateDigest(jobManager.jobs, jobManager.matchScores);
    
    if (!digest || !digest.jobs || digest.jobs.length === 0) {
      alert('No matching jobs found. Adjust your preferences or filters.');
      return;
    }

    // Save digest
    if (digestManager.saveDigest(digest)) {
      // Re-render digest page
      this.handleRoute();
    } else {
      alert('Error saving digest. Please try again.');
    }
  }

  handleCopyFinalSubmission() {
    const text = proofManager.getFormattedSubmission();
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(() => {
        this.showToast('Final submission copied to clipboard');
      }).catch(() => {
        this.fallbackCopyToClipboard(text, 'Final submission copied to clipboard!');
      });
    } else {
      this.fallbackCopyToClipboard(text, 'Final submission copied to clipboard!');
    }
  }

  handleCopyDigest() {
    const digest = digestManager.loadDigest();
    if (!digest || !digest.jobs || !Array.isArray(digest.jobs)) {
      alert('No digest available. Generate one first.');
      return;
    }

    try {
      const text = digestManager.formatDigestAsText(digest);
      
      // Copy to clipboard
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(text).then(() => {
          alert('Digest copied to clipboard!');
        }).catch(err => {
          // Fallback for older browsers
          this.fallbackCopyToClipboard(text);
        });
      } else {
        // Fallback for older browsers
        this.fallbackCopyToClipboard(text);
      }
    } catch (e) {
      console.error('Error copying digest:', e);
      alert('Failed to copy digest. Please try again.');
    }
  }

  fallbackCopyToClipboard(text, successMsg = 'Copied to clipboard!') {
    const textArea = document.createElement('textarea');
    textArea.value = text;
    textArea.style.position = 'fixed';
    textArea.style.left = '-999999px';
    document.body.appendChild(textArea);
    textArea.select();
    try {
      document.execCommand('copy');
      alert(successMsg);
    } catch (e) {
      alert('Failed to copy. Please try again.');
    }
    document.body.removeChild(textArea);
  }

  updateActiveLink(path) {
    // Remove active class from all links
    const links = document.querySelectorAll('.main-nav__link');
    links.forEach(link => {
      link.classList.remove('active');
    });

    // Add active class to current route
    const currentLink = document.querySelector(`.main-nav__link[data-route="${path}"]`);
    if (currentLink) {
      currentLink.classList.add('active');
    }

    // Handle root route - no active nav link on landing page
    // Dashboard route is separate from landing page
  }
}

// Initialize router when DOM is ready
if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', () => {
    new Router();
  });
} else {
  new Router();
}
