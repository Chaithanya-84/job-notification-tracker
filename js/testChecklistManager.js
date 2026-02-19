/**
 * Job Notification Tracker - Test Checklist Manager
 * 
 * Handles test checklist status and persistence.
 */

class TestChecklistManager {
  constructor() {
    this.testItems = [
      { id: 'preferences-persist', label: 'Preferences persist after refresh', tooltip: 'Set preferences, refresh page, verify they remain' },
      { id: 'match-score-calc', label: 'Match score calculates correctly', tooltip: 'Set preferences, check job cards show match scores' },
      { id: 'show-matches-toggle', label: '"Show only matches" toggle works', tooltip: 'Toggle checkbox, verify only matching jobs show' },
      { id: 'save-job-persist', label: 'Save job persists after refresh', tooltip: 'Save a job, refresh page, check /saved page' },
      { id: 'apply-opens-tab', label: 'Apply opens in new tab', tooltip: 'Click Apply button, verify new tab opens' },
      { id: 'status-update-persist', label: 'Status update persists after refresh', tooltip: 'Change job status, refresh, verify status remains' },
      { id: 'status-filter-works', label: 'Status filter works correctly', tooltip: 'Filter by status, verify correct jobs show' },
      { id: 'digest-generates', label: 'Digest generates top 10 by score', tooltip: 'Generate digest, verify top 10 jobs by match score' },
      { id: 'digest-persists', label: 'Digest persists for the day', tooltip: 'Generate digest, refresh page, verify it still shows' },
      { id: 'no-console-errors', label: 'No console errors on main pages', tooltip: 'Open browser console (F12), navigate pages, check for errors' }
    ];
  }

  getTestStatus() {
    try {
      const saved = localStorage.getItem('jobTrackerTestStatus');
      return saved ? JSON.parse(saved) : {};
    } catch (e) {
      console.error('Error loading test status:', e);
      return {};
    }
  }

  setTestStatus(testId, passed) {
    try {
      const status = this.getTestStatus();
      status[testId] = passed === true;
      localStorage.setItem('jobTrackerTestStatus', JSON.stringify(status));
      return true;
    } catch (e) {
      console.error('Error saving test status:', e);
      return false;
    }
  }

  isTestPassed(testId) {
    const status = this.getTestStatus();
    return status[testId] === true;
  }

  getPassedCount() {
    let count = 0;
    this.testItems.forEach(item => {
      if (this.isTestPassed(item.id)) {
        count++;
      }
    });
    return count;
  }

  getAllTestsPassed() {
    return this.getPassedCount() === this.testItems.length;
  }

  resetTestStatus() {
    try {
      localStorage.removeItem('jobTrackerTestStatus');
      return true;
    } catch (e) {
      console.error('Error resetting test status:', e);
      return false;
    }
  }

  getTestItems() {
    return this.testItems.map(item => ({
      ...item,
      passed: this.isTestPassed(item.id)
    }));
  }
}

// Global instance
const testChecklistManager = new TestChecklistManager();
